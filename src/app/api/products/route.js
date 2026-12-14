// مسیر: src/app/api/products/route.js

import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getProductsData } from '@/lib/data'; // <-- [FIX] استفاده از تابع مشترک
import { getDb, getWritableDb } from '@/lib/db';
import { requireAdmin, logAdminAction } from '@/lib/adminAuth';

// Rebuild every statically-cached page that shows product data so admin edits
// appear on the public site immediately. Farsi is served without a locale
// prefix (/products/<slug>) while en/ar are prefixed, so we revalidate the
// concrete served path per locale + slug and keep route patterns as a catch-all.
function revalidateProductPages(slugs = []) {
  const uniqueSlugs = [...new Set((Array.isArray(slugs) ? slugs : [slugs]).filter(Boolean))];
  try {
    for (const slug of uniqueSlugs) {
      revalidatePath(`/products/${slug}`);
      revalidatePath(`/fa/products/${slug}`);
      revalidatePath(`/en/products/${slug}`);
      revalidatePath(`/ar/products/${slug}`);
    }
    for (const prefix of ['', '/fa', '/en', '/ar']) {
      revalidatePath(`${prefix}/products`);
      revalidatePath(`${prefix}/home2`);
      revalidatePath(prefix || '/');
    }
    revalidatePath('/[locale]/products/[slug]', 'page');
    revalidatePath('/[locale]/products', 'page');
    revalidatePath('/[locale]/home2', 'page');
    revalidatePath('/[locale]', 'page');
  } catch (e) {
    // never block the write on a revalidation failure
  }
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get('locale') || 'fa';

  try {
    const products = await getProductsData({ locale });
    return NextResponse.json(products);
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error("API Error GET /products:", error);
    }
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(request) {
  const auth = await requireAdmin(request, 'products:write');
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const db = await getWritableDb();
  let transactionStarted = false;
  
  try {
    const { translations, ...productData } = await request.json();
    
    // Validate required fields
    if (!productData.slug || !translations) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    
    await db.run('BEGIN');
    transactionStarted = true;
    
    const result = await db.run(
      'INSERT INTO products (slug, images, background_video, custom_page_path) VALUES ($1, $2, $3, $4) RETURNING id',
      [
        productData.slug,
        Array.isArray(productData.images) ? productData.images.join(',') : '',
        productData.background_video || null,
        productData.custom_page_path || null
      ]
    );
    
    const productId = result.lastID || result[0]?.id;
    
    if (!productId) {
      throw new Error('Failed to create product');
    }
    
    const stmt = await db.prepare('INSERT INTO product_translations (product_id, locale, name, short_description, full_description, features, specifications) VALUES ($1, $2, $3, $4, $5, $6, $7)');
    
    for (const [locale, trans] of Object.entries(translations)) {
      if (trans.name) {
        await stmt.run(
          productId,
          locale,
          trans.name,
          trans.short_description || '',
          trans.full_description || '',
          Array.isArray(trans.features) ? trans.features.join(',') : '',
          Array.isArray(trans.specifications) ? trans.specifications.join(',') : ''
        );
      }
    }
    
    await stmt.finalize();
    await db.run('COMMIT');
    transactionStarted = false;
    
    await logAdminAction(db, {
      userId: auth.user.id,
      action: 'product.create',
      entityType: 'product',
      entityId: String(productId),
      request
    });

    revalidateProductPages([productData.slug, String(productId)]);

    return NextResponse.json({ id: productId }, { status: 201 });
  } catch (error) {
    if (transactionStarted) {
      try {
        await db.run('ROLLBACK');
      } catch (rollbackError) {
        if (process.env.NODE_ENV === 'development') {
          console.error('Rollback error:', rollbackError);
        }
      }
    }
    if (process.env.NODE_ENV === 'development') {
      console.error("API Error POST /products:", error);
    }
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}

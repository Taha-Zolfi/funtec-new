// مسیر: src/app/api/products/[id]/route.js

import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getDb, getWritableDb } from '@/lib/db';
import { requireAdmin, logAdminAction } from '@/lib/adminAuth';

// Rebuild every statically-cached page that shows product data so admin edits
// appear on the public site immediately instead of serving a stale build.
//
// Farsi is served without a locale prefix (/products/<slug>) while en/ar are
// prefixed (/en/products/<slug>), so the bracketed route-pattern form of
// revalidatePath does not reliably match every served cache key. We therefore
// revalidate the concrete served path for each locale + slug, and keep the
// route-pattern calls as a catch-all.
function revalidateProductPages(slugs = []) {
  const uniqueSlugs = [...new Set((Array.isArray(slugs) ? slugs : [slugs]).filter(Boolean))];
  try {
    for (const slug of uniqueSlugs) {
      // Farsi (default locale, no prefix) + explicit /fa, /en, /ar variants.
      revalidatePath(`/products/${slug}`);
      revalidatePath(`/fa/products/${slug}`);
      revalidatePath(`/en/products/${slug}`);
      revalidatePath(`/ar/products/${slug}`);
    }
    // Listing / home / landing pages that also surface product data.
    for (const prefix of ['', '/fa', '/en', '/ar']) {
      revalidatePath(`${prefix}/products`);
      revalidatePath(`${prefix}/home2`);
      revalidatePath(prefix || '/');
    }
    // Route-pattern catch-alls (cover any slug we didn't pass explicitly).
    revalidatePath('/[locale]/products/[slug]', 'page');
    revalidatePath('/[locale]/products', 'page');
    revalidatePath('/[locale]/home2', 'page');
    revalidatePath('/[locale]', 'page');
  } catch (e) {
    // revalidatePath can throw outside a request scope; never block the write.
  }
}

// امضای تابع GET صحیح است. { params } ورودی دوم است.
export async function GET(request, { params }) {
  const db = await getDb();
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);

  try {
    // Check if slug is a numeric ID or a string slug
    const isNumericId = /^\d+$/.test(slug);
    const query = isNumericId
      ? 'SELECT * FROM products WHERE id = ?'
      : 'SELECT * FROM products WHERE slug = ?';

    const product = await db.get(query, slug);

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const translations = await db.all('SELECT * FROM product_translations WHERE product_id = ?', product.id);
    const comments = await db.all('SELECT * FROM comments WHERE product_id = ? ORDER BY created_at DESC', product.id);

    const translationsByLocale = translations.reduce((acc, t) => {
      acc[t.locale] = {
        name: t.name,
        short_description: t.short_description,
        full_description: t.full_description,
        features: t.features ? t.features.split(',').filter(Boolean) : [],
        specifications: t.specifications ? t.specifications.split(',').filter(Boolean) : [],
      };
      return acc;
    }, {});

    const response = {
      id: product.id,
      slug: product.slug,
      images: product.images ? product.images.split(',').filter(Boolean) : [],
      background_video: product.background_video,
      custom_page_path: product.custom_page_path || null,
      translations: translationsByLocale,
      comments: comments || [],
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error(`API Error GET /products/${slug}:`, error);
    return NextResponse.json({ error: "Failed to fetch product", details: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  const auth = await requireAdmin(request, 'products:write');
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const db = await getWritableDb();
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);

  // Find the product ID from slug or ID
  const isNumericId = /^\d+$/.test(slug);
  const productToUpdate = await db.get(isNumericId ? 'SELECT id, slug FROM products WHERE id = ?' : 'SELECT id, slug FROM products WHERE slug = ?', slug);

  if (!productToUpdate) {
    return NextResponse.json({ error: 'Product not found for update' }, { status: 404 });
  }
  const { id } = productToUpdate;
  const previousSlug = productToUpdate.slug;

  let transactionStarted = false;
  
  try {
    const { translations, ...productData } = await request.json();
    
    // Validate required fields
    if (!translations) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    
    await db.run('BEGIN');
    transactionStarted = true;
    
    await db.run(
      'UPDATE products SET slug = $1, images = $2, background_video = $3, custom_page_path = $4 WHERE id = $5',
      [
        productData.slug,
        Array.isArray(productData.images) ? productData.images.join(',') : '',
        productData.background_video || null,
        productData.custom_page_path || null,
        id
      ]
    );
    
    const stmt = await db.prepare(`
      INSERT INTO product_translations (product_id, locale, name, short_description, full_description, features, specifications) 
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      ON CONFLICT(product_id, locale) DO UPDATE SET
        name = excluded.name, short_description = excluded.short_description, full_description = excluded.full_description,
        features = excluded.features, specifications = excluded.specifications
    `);
    
    for (const [locale, trans] of Object.entries(translations)) {
      if (trans.name) {
        await stmt.run(
          id, locale, trans.name,
          trans.short_description || '', trans.full_description || '',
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
      action: 'product.update',
      entityType: 'product',
      entityId: String(id),
      request
    });

    revalidateProductPages([previousSlug, productData.slug, String(id)]);

    return NextResponse.json({ success: true, id });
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
      console.error(`API Error PUT /products/${slug}:`, error);
    }
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const auth = await requireAdmin(request, 'products:write');
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const db = await getWritableDb();
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);

  const isNumericId = /^\d+$/.test(slug);

  try {
    if (isNumericId) {
      await db.run('DELETE FROM products WHERE id = $1', [slug]);
    } else {
      await db.run('DELETE FROM products WHERE slug = $1', [slug]);
    }
    await logAdminAction(db, {
      userId: auth.user.id,
      action: 'product.delete',
      entityType: 'product',
      entityId: String(slug),
      request
    });
    revalidateProductPages([slug]);
    return NextResponse.json({ success: true });
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error(`API Error DELETE /products/${slug}:`, error);
    }
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}

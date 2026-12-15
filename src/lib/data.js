// مسیر: src/lib/data.js

import { getDb } from './db';
import { getMergedHardcodedNews, getMergedHardcodedNewsDB } from './pageContent';

// ====================================================================
// Services Data Functions
// ====================================================================

export async function getServicesData({ locale = 'fa' } = {}) {
  const db = await getDb();
  const services = await db.all(`
    SELECT s.id, t.name, t.description, s.images
    FROM services s
    JOIN service_translations t ON s.id = t.service_id
    WHERE t.locale = ?
  `, [locale]);

  return services.map(s => ({
    ...s,
    images: s.images ? s.images.split(',').filter(Boolean)[0] : null
  }));
}

// ====================================================================
// Products Data Functions
// ====================================================================

export async function getProductsData({ locale = 'fa' } = {}) {
  const db = await getDb();
  const products = await db.all(`
    SELECT 
      p.id, p.slug, p.background_video, p.images,
      t.name, t.short_description
    FROM products p
    JOIN product_translations t ON p.id = t.product_id
    WHERE t.locale = ?
  `, [locale]);

  return products.map(p => ({
    ...p,
    background_video: p.background_video || null,
    images: p.images ? p.images.split(',').filter(Boolean) : []
  }));
}

export async function getProductData(identifier) {
  const db = await getDb();
  const isNumericId = /^\d+$/.test(identifier);

  const product = await db.get(`
    SELECT 
      p.id, p.slug, p.background_video, p.images, p.custom_page_path,
      json_object_agg(
        pt.locale,
        json_build_object(
          'name', pt.name,
          'short_description', pt.short_description,
          'full_description', pt.full_description,
          'features', pt.features,
          'specifications', pt.specifications
        )
      ) FILTER (WHERE pt.locale IS NOT NULL) as translations_json
    FROM products p
    LEFT JOIN product_translations pt ON p.id = pt.product_id
    WHERE ${isNumericId ? 'p.id = $1' : 'p.slug = $1'}
    GROUP BY p.id, p.slug, p.background_video, p.images, p.custom_page_path
  `, [identifier]);

  if (!product) return null;

  // Parse translations JSON
  let translationsByLocale = {};
  const normalizeTranslation = (translation) => {
    if (!translation) return { features: [], specifications: [] };
    return {
      ...translation,
      features: Array.isArray(translation.features)
        ? translation.features
        : translation.features
          ? translation.features.split(',').map(item => item.trim()).filter(Boolean)
          : [],
      specifications: Array.isArray(translation.specifications)
        ? translation.specifications
        : translation.specifications
          ? translation.specifications.split(',').map(item => item.trim()).filter(Boolean)
          : []
    };
  };

  if (product.translations_json) {
    try {
      translationsByLocale = typeof product.translations_json === 'string'
        ? JSON.parse(product.translations_json)
        : product.translations_json;

      translationsByLocale = Object.fromEntries(
        Object.entries(translationsByLocale).map(([locale, translation]) => [locale, normalizeTranslation(translation)])
      );
    } catch (e) {
      const translations = await db.all('SELECT locale, name, short_description, full_description, features, specifications FROM product_translations WHERE product_id = $1', [product.id]);
      translationsByLocale = translations.reduce((acc, t) => {
        acc[t.locale] = normalizeTranslation(t);
        return acc;
      }, {});
    }
  }

  return {
    ...product,
    images: product.images ? product.images.split(',').filter(Boolean) : [],
    translations: translationsByLocale
  };
}

export async function addFireFightingGame() {
  const db = await getDb();
  let transactionStarted = false;

  try {
    // Use Prisma transaction for better error handling
    await db.run('BEGIN');
    transactionStarted = true;

    const productResult = await db.run(`
      INSERT INTO products (slug, images, background_video, custom_page_path) 
      VALUES ($1, $2, $3, $4)
      RETURNING id
    `, [
      'fire-fighting-game',
      '/images/fire-fighting-game.jpg',
      null,
      null
    ]);

    const productId = productResult.lastID || productResult[0]?.id;

    if (!productId) {
      throw new Error('Failed to create product');
    }

    const translations = [
      {
        locale: 'fa',
        name: 'گیم آتش نشانی',
        short_description: 'سیستم شبیه‌سازی آتش نشانی حرفه‌ای برای مراکز تفریحی و آموزشی',
        full_description: 'گیم آتش نشانی یک سیستم تعاملی و آموزشی است که به شرکت‌کنندگان امکان می‌دهد مهارت‌های اطفاء حریق را در محیطی امن و کنترل شده یاد بگیرند.'
      },
      {
        locale: 'en',
        name: 'Fire Fighting Game',
        short_description: 'Professional fire fighting simulation system for entertainment and educational centers',
        full_description: 'Fire Fighting Game is an interactive and educational system.'
      }
    ];

    for (const trans of translations) {
      await db.run(`
        INSERT INTO product_translations (product_id, locale, name, short_description, full_description) 
        VALUES ($1, $2, $3, $4, $5)
      `, [productId, trans.locale, trans.name, trans.short_description, trans.full_description]);
    }

    await db.run('COMMIT');
    transactionStarted = false;
    return productId;
  } catch (error) {
    if (transactionStarted) {
      try {
        await db.run('ROLLBACK');
      } catch (rollbackError) {
        if (process.env.NODE_ENV === 'development') {
          console.error('Error during rollback:', rollbackError);
        }
      }
    }
    if (process.env.NODE_ENV === 'development') {
      console.error('Error adding Fire Fighting Game:', error);
    }
    throw error;
  }
}

// ====================================================================
// News Data Functions
// ====================================================================

export async function getNewsData({ locale = 'fa', limit = 10 } = {}) {
  const db = await getDb();
  const customNews = await getMergedHardcodedNews(locale);
  if (!process.env.DATABASE_URL) return customNews;

  const news = await db.all(`
    SELECT n.id, n.slug, n.is_featured, n.views, n.created_at, n.image, n.video,
           t.title, t.excerpt
    FROM news n
    JOIN news_translations t ON n.id = t.news_id
    WHERE t.locale = ?
    ORDER BY n.is_featured DESC, n.created_at DESC
    LIMIT ?
  `, [locale, limit]);

  const dbNews = news.map(item => ({
    ...item,
    image: item.image || '/placeholder-news.webp',
    video: item.video || null
  }));

  return [...customNews, ...dbNews];
}

export async function getProductsWithSlugs() {
  const db = await getDb();
  return db.all('SELECT id, slug, created_at FROM products');
}

export async function getNewsWithSlugs() {
  const db = await getDb();
  const dbNews = process.env.DATABASE_URL ? await db.all('SELECT id, slug, created_at FROM news') : [];
  const customNews = await getMergedHardcodedNews('fa'); // Use any locale to get slugs
  const customNewsSlugs = customNews.map(n => ({ id: n.id, slug: n.slug, created_at: n.created_at }));
  return [...customNewsSlugs, ...dbNews];
}

export async function getNewsItemData(identifier) {
  const db = await getDb();
  const customNewsDB = await getMergedHardcodedNewsDB();

  if (customNewsDB[identifier]) {
    return customNewsDB[identifier];
  }

  const isNumericId = /^\d+$/.test(identifier);

  // Performance: Use single query with JOIN to avoid N+1 problem
  const newsItem = await db.get(`
    SELECT
      n.id, n.slug, n.is_featured, n.views, n.created_at, n.image, n.video,
      json_object_agg(
        nt.locale,
        json_build_object(
          'title', nt.title,
          'excerpt', nt.excerpt,
          'content', nt.content
        )
      ) FILTER (WHERE nt.locale IS NOT NULL) as translations_json
    FROM news n
    LEFT JOIN news_translations nt ON n.id = nt.news_id
    WHERE ${isNumericId ? 'n.id = $1' : 'n.slug = $1'}
    GROUP BY n.id, n.slug, n.is_featured, n.views, n.created_at, n.image, n.video
  `, [identifier]);

  if (!newsItem) return null;

  // Update views in separate query (can be optimized with RETURNING in future)
  await db.run('UPDATE news SET views = views + 1 WHERE id = $1', [newsItem.id]);

  // Parse translations JSON (PostgreSQL json_object_agg returns JSON)
  let translationsByLocale = {};
  if (newsItem.translations_json) {
    try {
      translationsByLocale = typeof newsItem.translations_json === 'string'
        ? JSON.parse(newsItem.translations_json)
        : newsItem.translations_json;
    } catch (e) {
      // Fallback: if JSON parsing fails, fetch translations separately
      const translations = await db.all('SELECT locale, title, excerpt, content FROM news_translations WHERE news_id = $1', [newsItem.id]);
      translationsByLocale = translations.reduce((acc, t) => {
        acc[t.locale] = {
          title: t.title,
          excerpt: t.excerpt,
          content: t.content,
        };
        return acc;
      }, {});
    }
  }

  return {
    id: newsItem.id,
    slug: newsItem.slug,
    image: newsItem.image,
    video: newsItem.video || null,
    is_featured: Boolean(newsItem.is_featured),
    views: newsItem.views + 1,
    created_at: newsItem.created_at,
    translations: translationsByLocale,
  };
}

export async function getRelatedNews(currentNewsId, locale = 'fa', limit = 3) {
  const db = await getDb();
  const relatedNews = await db.all(`
    SELECT n.id, n.slug, n.is_featured, n.views, n.created_at, n.image,
           t.title, t.excerpt
    FROM news n
    JOIN news_translations t ON n.id = t.news_id
    WHERE t.locale = ? AND n.id != ?
    ORDER BY n.is_featured DESC, n.created_at DESC
    LIMIT ?
  `, [locale, currentNewsId, limit]);
  return relatedNews;
}

export async function getCustomerData(identifier) {
  const db = await getDb();
  const decodedSlug = decodeURIComponent(identifier);
  let customer = await db.get('SELECT * FROM customers WHERE slug = ?', [decodedSlug]);
  if (!customer && decodedSlug !== identifier) {
    customer = await db.get('SELECT * FROM customers WHERE slug = ?', [identifier]);
  }
  return customer;
}

export async function getProductsByIds(ids, locale = 'fa') {
  if (!ids || ids.length === 0) return [];
  const db = await getDb();

  // PostgreSQL: Use $1, $2, ... placeholders
  const placeholders = ids.map((_, i) => `$${i + 2}`).join(',');
  const products = await db.all(`
    SELECT p.id, p.slug, p.images, t.name, t.short_description
    FROM products p
    JOIN product_translations t ON p.id = t.product_id
    WHERE t.locale = $1 AND p.id IN (${placeholders})
  `, [locale, ...ids]);

  return products.map(p => ({
    ...p,
    images: p.images ? p.images.split(',').filter(Boolean) : []
  }));
}
// مسیر: src/app/api/news/[id]/route.js

import { NextResponse } from 'next/server';
import { getDb, getWritableDb } from '@/lib/db';
import { requireAdmin, logAdminAction } from '@/lib/adminAuth';

// GET: یک خبر خاص با تمام ترجمه‌هایش را برمی‌گرداند
export async function GET(request, { params }) {
  const db = await getDb();
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);

  try {
    const isNumericId = /^\d+$/.test(slug);
    const query = isNumericId
      ? 'SELECT * FROM news WHERE id = ?'
      : 'SELECT * FROM news WHERE slug = ?';
    
    const newsItem = await db.get(query, slug);

    if (!newsItem) {
      return NextResponse.json({ error: 'News item not found' }, { status: 404 });
    }

    await db.run('UPDATE news SET views = views + 1 WHERE id = ?', newsItem.id);

    const translations = await db.all('SELECT * FROM news_translations WHERE news_id = ?', newsItem.id);
    const translationsByLocale = translations.reduce((acc, t) => {
      acc[t.locale] = {
        title: t.title,
        content: t.content,
        excerpt: t.excerpt
      };
      return acc;
    }, {});

    const response = {
      id: newsItem.id,
      slug: newsItem.slug,
      is_featured: newsItem.is_featured,
      views: newsItem.views + 1,
      image: newsItem.image,
      video: newsItem.video || null,
      created_at: newsItem.created_at,
      translations: translationsByLocale
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error(`API Error GET /news/${slug}:`, error);
    return NextResponse.json({ error: "Failed to fetch news item", details: error.message }, { status: 500 });
  }
}

// PUT: یک خبر و تمام ترجمه‌هایش را به‌روزرسانی می‌کند
export async function PUT(request, { params }) {
    const auth = await requireAdmin(request, 'news:write');
    if (auth.error) {
        return NextResponse.json({ error: auth.error }, { status: auth.status });
    }
    const db = await getWritableDb();
    const { slug: rawSlug } = await params;
    const slug = decodeURIComponent(rawSlug);

    const isNumericId = /^\d+$/.test(slug);
    const newsToUpdate = await db.get(isNumericId ? 'SELECT id FROM news WHERE id = ?' : 'SELECT id FROM news WHERE slug = ?', slug);

    if (!newsToUpdate) {
        return NextResponse.json({ error: 'News item not found for update' }, { status: 404 });
    }
    const { id } = newsToUpdate;

    try {
        const { translations, ...newsData } = await request.json();

        let transactionStarted = false;
        await db.run('BEGIN');
        transactionStarted = true;

        await db.run(
            'UPDATE news SET slug = $1, is_featured = $2, image = $3, video = $4 WHERE id = $5',
            [newsData.slug, newsData.is_featured, newsData.image, newsData.video || null, id]
        );

        const stmt = await db.prepare(`
            INSERT INTO news_translations (news_id, locale, title, content, excerpt)
            VALUES ($1, $2, $3, $4, $5)
            ON CONFLICT(news_id, locale) DO UPDATE SET
            title = excluded.title, content = excluded.content, excerpt = excluded.excerpt
        `);

        for (const [locale, trans] of Object.entries(translations)) {
            if (trans.title) {
                await stmt.run(id, locale, trans.title, trans.content || '', trans.excerpt || '');
            }
        }

        await stmt.finalize();
        await db.run('COMMIT');
        transactionStarted = false;

        await logAdminAction(db, {
            userId: auth.user.id,
            action: 'news.update',
            entityType: 'news',
            entityId: String(id),
            request
        });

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
            console.error(`API Error PUT /news/${slug}:`, error);
        }
        return NextResponse.json({ error: "Failed to update news item" }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {
    const auth = await requireAdmin(request, 'news:write');
    if (auth.error) {
        return NextResponse.json({ error: auth.error }, { status: auth.status });
    }
    const db = await getWritableDb();
    const { slug: rawSlug } = await params;
    const slug = decodeURIComponent(rawSlug);

    const isNumericId = /^\d+$/.test(slug);

    try {
        if (isNumericId) {
            await db.run('DELETE FROM news WHERE id = $1', [slug]);
        } else {
            await db.run('DELETE FROM news WHERE slug = $1', [slug]);
        }
        await logAdminAction(db, {
            userId: auth.user.id,
            action: 'news.delete',
            entityType: 'news',
            entityId: String(slug),
            request
        });
        return NextResponse.json({ success: true });
    } catch (error) {
        if (process.env.NODE_ENV === 'development') {
            console.error(`API Error DELETE /news/${slug}:`, error);
        }
        return NextResponse.json({ error: "Failed to delete news item" }, { status: 500 });
    }
}
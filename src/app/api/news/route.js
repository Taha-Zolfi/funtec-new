// مسیر: src/app/api/news/route.js

import { NextResponse } from 'next/server';
import { getNewsData } from '@/lib/data';
import { getWritableDb } from '@/lib/db';
import { requireAdmin, logAdminAction } from '@/lib/adminAuth';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const locale = searchParams.get('locale') || 'fa'; 

  try {
    const newsItems = await getNewsData({ locale });
    return NextResponse.json(newsItems);
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error("API Error GET /news:", error);
    }
    return NextResponse.json({ error: "Failed to fetch news" }, { status: 500 });
  }
}

export async function POST(request) {
  const auth = await requireAdmin(request, 'news:write');
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const db = await getWritableDb();
  let transactionStarted = false;
  
  try {
    const { translations, ...newsData } = await request.json();
    
    // Validate required fields
    if (!newsData.slug || !translations) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    
    await db.run('BEGIN');
    transactionStarted = true;
    
    const result = await db.run(
      'INSERT INTO news (slug, is_featured, image, video) VALUES ($1, $2, $3, $4) RETURNING id',
      [newsData.slug, newsData.is_featured || false, newsData.image || null, newsData.video || null]
    );
    
    const newsId = result.lastID || result[0]?.id;
    
    if (!newsId) {
      throw new Error('Failed to create news');
    }
    
    const stmt = await db.prepare('INSERT INTO news_translations (news_id, locale, title, excerpt, content) VALUES ($1, $2, $3, $4, $5)');
    
    for (const [locale, trans] of Object.entries(translations)) {
      if (trans.title) {
        await stmt.run(newsId, locale, trans.title, trans.excerpt || '', trans.content || '');
      }
    }
    
    await stmt.finalize();
    await db.run('COMMIT');
    transactionStarted = false;
    
    await logAdminAction(db, {
      userId: auth.user.id,
      action: 'news.create',
      entityType: 'news',
      entityId: String(newsId),
      request
    });
    
    return NextResponse.json({ id: newsId }, { status: 201 });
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
      console.error("API Error POST /news:", error);
    }
    return NextResponse.json({ error: "Failed to create news" }, { status: 500 });
  }
}
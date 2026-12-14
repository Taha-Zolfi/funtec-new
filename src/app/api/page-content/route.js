import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const entityType = searchParams.get('entityType');
  const entitySlug = searchParams.get('entitySlug');
  const locale = searchParams.get('locale');

  if (!entityType || !entitySlug) {
    return NextResponse.json({ error: 'entityType and entitySlug are required' }, { status: 400 });
  }

  try {
    const where = { entityType, entitySlug };
    if (locale) where.locale = locale;

    const rows = await prisma.pageContent.findMany({ where });

    const items = rows.map((r) => {
      let parsed = null;
      try { parsed = JSON.parse(r.data); } catch { parsed = r.data; }
      return {
        id: r.id,
        entityType: r.entityType,
        entitySlug: r.entitySlug,
        locale: r.locale,
        data: parsed,
      };
    });

    return NextResponse.json({ items });
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('API Error GET /page-content:', error);
    }
    return NextResponse.json({ error: 'Failed to fetch page content' }, { status: 500 });
  }
}

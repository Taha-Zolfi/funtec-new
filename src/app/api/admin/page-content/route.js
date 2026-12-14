import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin, logAdminAction } from '@/lib/adminAuth';

export async function GET(request) {
  const auth = await requireAdmin(request);
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(request.url);
  const entityType = searchParams.get('entityType');
  const entitySlug = searchParams.get('entitySlug');
  const locale = searchParams.get('locale');

  try {
    const where = {};
    if (entityType) where.entityType = entityType;
    if (entitySlug) where.entitySlug = entitySlug;
    if (locale) where.locale = locale;

    const rows = await prisma.pageContent.findMany({
      where,
      orderBy: [{ entityType: 'asc' }, { entitySlug: 'asc' }, { locale: 'asc' }],
    });

    const items = rows.map((r) => {
      let parsed = null;
      try { parsed = JSON.parse(r.data); } catch { parsed = r.data; }
      return {
        id: r.id,
        entityType: r.entityType,
        entitySlug: r.entitySlug,
        locale: r.locale,
        data: parsed,
        updatedAt: r.updatedAt,
        createdAt: r.createdAt,
      };
    });

    return NextResponse.json({ items });
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('API Error GET /admin/page-content:', error);
    }
    return NextResponse.json({ error: 'Failed to fetch page content' }, { status: 500 });
  }
}

export async function POST(request) {
  const auth = await requireAdmin(request);
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const body = await request.json();
    const { entityType, entitySlug, locale, data } = body || {};

    if (!entityType || !entitySlug || !locale) {
      return NextResponse.json({ error: 'entityType, entitySlug and locale are required' }, { status: 400 });
    }

    const dataString = typeof data === 'string' ? data : JSON.stringify(data ?? {});

    const row = await prisma.pageContent.upsert({
      where: {
        entityType_entitySlug_locale: { entityType, entitySlug, locale },
      },
      create: { entityType, entitySlug, locale, data: dataString },
      update: { data: dataString },
    });

    return NextResponse.json({ id: row.id, success: true });
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('API Error POST /admin/page-content:', error);
    }
    return NextResponse.json({ error: 'Failed to save page content' }, { status: 500 });
  }
}

export async function DELETE(request) {
  const auth = await requireAdmin(request);
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const entityType = searchParams.get('entityType');
    const entitySlug = searchParams.get('entitySlug');
    const locale = searchParams.get('locale');

    if (id) {
      await prisma.pageContent.delete({ where: { id: Number(id) } });
      return NextResponse.json({ success: true });
    }

    if (!entityType || !entitySlug || !locale) {
      return NextResponse.json({ error: 'id or entityType/entitySlug/locale is required' }, { status: 400 });
    }
    await prisma.pageContent.delete({
      where: {
        entityType_entitySlug_locale: { entityType, entitySlug, locale },
      },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('API Error DELETE /admin/page-content:', error);
    }
    return NextResponse.json({ error: 'Failed to delete page content' }, { status: 500 });
  }
}

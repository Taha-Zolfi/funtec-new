import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/adminAuth';

// Whitelisted tables (Prisma model names) that we are allowed to export/import.
// This is a safety measure so an attacker cannot include arbitrary models in a
// backup payload.
const ALLOWED_MODELS = [
  'product',
  'productTranslation',
  'news',
  'newsTranslation',
  'service',
  'serviceTranslation',
  'allowedLogin',
  'loginCode',
  'allowedPhoneService',
  'comment',
  'cabin',
  'timelineItem',
  'heroSlide',
  'heroSlideTranslation',
  'navbarCategory',
  'navbarCategoryTranslation',
  'session',
  'adminUser',
  'adminRole',
  'adminPermission',
  'adminRolePermission',
  'adminUserRole',
  'adminSession',
  'adminAuditLog',
  'customer',
  'serviceRequest',
  'pageContent',
];

function serializeBigInt(value) {
  return JSON.parse(JSON.stringify(value, (_, v) => (typeof v === 'bigint' ? v.toString() : v)));
}

export async function GET(request) {
  const auth = await requireAdmin(request);
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const data = {};
    for (const model of ALLOWED_MODELS) {
      if (!prisma[model]) continue;
      const rows = await prisma[model].findMany();
      data[model] = serializeBigInt(rows);
    }

    const payload = {
      meta: {
        app: 'funtec-admin',
        version: 1,
        createdAt: new Date().toISOString(),
        createdBy: auth.user?.username || 'admin',
        models: ALLOWED_MODELS,
        counts: Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v.length])),
      },
      data,
    };

    const json = JSON.stringify(payload, null, 2);
    const filename = `funtec-backup-${new Date().toISOString().replace(/[:.]/g, '-')}.json`;

    return new NextResponse(json, {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('API Error GET /admin/backup:', error);
    }
    return NextResponse.json({ error: 'Failed to create backup' }, { status: 500 });
  }
}

export async function POST(request) {
  const auth = await requireAdmin(request);
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  let payload;
  try {
    payload = await request.json();
  } catch (e) {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  if (!payload || !payload.data || typeof payload.data !== 'object') {
    return NextResponse.json({ error: 'Invalid backup payload' }, { status: 400 });
  }

  const url = new URL(request.url);
  const mode = url.searchParams.get('mode') || 'merge'; // merge | replace

  const summary = { imported: {}, skipped: {}, errors: [] };

  try {
    for (const model of ALLOWED_MODELS) {
      const rows = payload.data?.[model];
      if (!Array.isArray(rows)) continue;
      if (!prisma[model]) continue;

      try {
        if (mode === 'replace') {
          // We do not delete data for tables we don't own (e.g. sessions/audit logs) unless
          // the user explicitly opted in via the payload.
          const shouldClear = !['session', 'adminSession', 'adminAuditLog', 'loginCode'].includes(model);
          if (shouldClear) {
            try {
              await prisma[model].deleteMany({});
            } catch (e) {
              summary.errors.push({ model, error: `deleteMany failed: ${e?.message}` });
            }
          }
        }

        let imported = 0;
        for (const row of rows) {
          try {
            await prisma[model].upsert({
              where: { id: row.id },
              create: row,
              update: row,
            });
            imported += 1;
          } catch (e) {
            // Skip conflicts / constraint errors
            summary.errors.push({ model, id: row.id, error: e?.message });
          }
        }
        summary.imported[model] = imported;
      } catch (e) {
        summary.skipped[model] = e?.message;
      }
    }

    return NextResponse.json({ success: true, mode, summary });
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('API Error POST /admin/backup:', error);
    }
    return NextResponse.json({ error: 'Failed to restore backup' }, { status: 500 });
  }
}

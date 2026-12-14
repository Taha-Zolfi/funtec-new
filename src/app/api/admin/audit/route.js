import { NextResponse } from 'next/server';
import { getWritableDb } from '@/lib/db';
import { requireAdmin } from '@/lib/adminAuth';

export async function GET(request) {
  const auth = await requireAdmin(request, 'audit:read');
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(request.url);
  const limit = Math.min(parseInt(searchParams.get('limit') || '50', 10), 200);
  const offset = Math.max(parseInt(searchParams.get('offset') || '0', 10), 0);
  const userId = searchParams.get('user_id');
  const action = searchParams.get('action');

  const where = [];
  const params = [];
  if (userId) {
    where.push('l.user_id = ?');
    params.push(userId);
  }
  if (action) {
    where.push('l.action = ?');
    params.push(action);
  }

  const db = await getWritableDb();
  const rows = await db.all(
    `
      SELECT l.id, l.user_id, u.username, u.display_name, l.action, l.entity_type, l.entity_id,
             l.meta_json, l.ip, l.user_agent, l.created_at
      FROM admin_audit_log l
      LEFT JOIN admin_users u ON u.id = l.user_id
      ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
      ORDER BY l.id DESC
      LIMIT ? OFFSET ?
    `,
    [...params, limit, offset]
  );

  const logs = rows.map(row => ({
    id: row.id,
    user_id: row.user_id,
    username: row.username,
    display_name: row.display_name,
    action: row.action,
    entity_type: row.entity_type,
    entity_id: row.entity_id,
    meta: row.meta_json ? JSON.parse(row.meta_json) : null,
    ip: row.ip,
    user_agent: row.user_agent,
    created_at: row.created_at
  }));

  return NextResponse.json({ logs });
}

import { NextResponse } from 'next/server';
import { getWritableDb } from '@/lib/db';
import {
  requireAdmin,
  ensureAdminSeed,
  hashPassword,
  logAdminAction
} from '@/lib/adminAuth';

export async function GET(request) {
  const auth = await requireAdmin(request, 'admins:manage');
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const db = await getWritableDb();
  await ensureAdminSeed(db);

  const rows = await db.all(`
    SELECT u.id, u.username, u.display_name, u.is_active, u.created_at,
           STRING_AGG(r.id::text, ',') AS role_ids,
           STRING_AGG(r.name, ',') AS role_names
    FROM admin_users u
    LEFT JOIN admin_user_roles ur ON ur.user_id = u.id
    LEFT JOIN admin_roles r ON r.id = ur.role_id
    GROUP BY u.id
    ORDER BY u.id DESC
  `);

  const users = rows.map(row => ({
    id: row.id,
    username: row.username,
    display_name: row.display_name,
    is_active: !!row.is_active,
    created_at: row.created_at,
    role_ids: row.role_ids ? row.role_ids.split(',').map(Number) : [],
    role_names: row.role_names ? row.role_names.split(',') : []
  }));

  return NextResponse.json(users);
}

export async function POST(request) {
  const auth = await requireAdmin(request, 'admins:manage');
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { username, display_name, password, role_ids } = await request.json();
  if (!username || !password) {
    return NextResponse.json({ error: 'username-password-required' }, { status: 400 });
  }

  const db = await getWritableDb();
  await ensureAdminSeed(db);

  const passwordHash = hashPassword(password);
  const result = await db.run(
    'INSERT INTO admin_users (username, display_name, password_hash, is_active) VALUES ($1, $2, $3, true) ON CONFLICT (username) DO NOTHING RETURNING id',
    [username, display_name || null, passwordHash]
  );
  const userId = result.lastID || result[0]?.id;

  if (userId && Array.isArray(role_ids) && role_ids.length > 0) {
    for (const roleId of role_ids) {
      await db.run(
        'INSERT INTO admin_user_roles (user_id, role_id) VALUES ($1, $2) ON CONFLICT (user_id, role_id) DO NOTHING',
        [userId, roleId]
      );
    }
  }

  await logAdminAction(db, {
    userId: auth.user.id,
    action: 'admin_user.create',
    entityType: 'admin_user',
    entityId: String(userId),
    meta: { username },
    request
  });

  return NextResponse.json({ id: userId });
}

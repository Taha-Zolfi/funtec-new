import { NextResponse } from 'next/server';
import { getWritableDb } from '@/lib/db';
import { requireAdmin, ensureAdminSeed, logAdminAction } from '@/lib/adminAuth';

export async function GET(request) {
  const auth = await requireAdmin(request, 'admins:manage');
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const db = await getWritableDb();
  await ensureAdminSeed(db);

  const roles = await db.all('SELECT id, name, description FROM admin_roles ORDER BY id ASC');
  const rolePerms = await db.all(`
    SELECT rp.role_id, p.key
    FROM admin_role_permissions rp
    JOIN admin_permissions p ON p.id = rp.permission_id
  `);
  const perms = await db.all('SELECT id, key, description FROM admin_permissions ORDER BY id ASC');

  const grouped = roles.map(role => ({
    ...role,
    permissions: rolePerms.filter(rp => rp.role_id === role.id).map(rp => rp.key)
  }));

  return NextResponse.json({ roles: grouped, permissions: perms });
}

export async function POST(request) {
  const auth = await requireAdmin(request, 'admins:manage');
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { name, description, permission_keys } = await request.json();
  if (!name) {
    return NextResponse.json({ error: 'name-required' }, { status: 400 });
  }

  const db = await getWritableDb();
  await ensureAdminSeed(db);

  const result = await db.run(
    'INSERT INTO admin_roles (name, description) VALUES ($1, $2) ON CONFLICT (name) DO NOTHING RETURNING id',
    [name, description || null]
  );
  const roleId = result.lastID || result[0]?.id;

  if (roleId && Array.isArray(permission_keys) && permission_keys.length > 0) {
    const placeholders = permission_keys.map((_, i) => `$${i + 1}`).join(',');
    const permRows = await db.all(
      `SELECT id, key FROM admin_permissions WHERE key IN (${placeholders})`,
      permission_keys
    );
    for (const perm of permRows) {
      await db.run(
        'INSERT INTO admin_role_permissions (role_id, permission_id) VALUES ($1, $2) ON CONFLICT (role_id, permission_id) DO NOTHING',
        [roleId, perm.id]
      );
    }
  }

  await logAdminAction(db, {
    userId: auth.user.id,
    action: 'admin_role.create',
    entityType: 'admin_role',
    entityId: String(roleId),
    meta: { name },
    request
  });

  return NextResponse.json({ id: roleId });
}

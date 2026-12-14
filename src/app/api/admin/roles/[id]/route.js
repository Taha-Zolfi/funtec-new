import { NextResponse } from 'next/server';
import { getWritableDb } from '@/lib/db';
import { requireAdmin, logAdminAction } from '@/lib/adminAuth';

export async function PUT(request, { params }) {
  const auth = await requireAdmin(request, 'admins:manage');
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = params;
  const { name, description, permission_keys } = await request.json();
  const db = await getWritableDb();

  if (name || typeof description !== 'undefined') {
    const fields = [];
    const values = [];
    let paramIndex = 1;
    
    if (name) {
      fields.push(`name = $${paramIndex++}`);
      values.push(name);
    }
    if (typeof description !== 'undefined') {
      fields.push(`description = $${paramIndex++}`);
      values.push(description || null);
    }
    values.push(id);
    await db.run(`UPDATE admin_roles SET ${fields.join(', ')} WHERE id = $${paramIndex}`, values);
  }

  if (Array.isArray(permission_keys)) {
    await db.run('DELETE FROM admin_role_permissions WHERE role_id = $1', [id]);
    if (permission_keys.length > 0) {
      const placeholders = permission_keys.map((_, i) => `$${i + 1}`).join(',');
      const permRows = await db.all(
        `SELECT id, key FROM admin_permissions WHERE key IN (${placeholders})`,
        permission_keys
      );
      const stmt = await db.prepare('INSERT INTO admin_role_permissions (role_id, permission_id) VALUES ($1, $2) ON CONFLICT (role_id, permission_id) DO NOTHING');

      for (const perm of permRows) {
        await stmt.run(id, perm.id);
      }
      await stmt.finalize();
    }
  }

  await logAdminAction(db, {
    userId: auth.user.id,
    action: 'admin_role.update',
    entityType: 'admin_role',
    entityId: String(id),
    meta: { name },
    request
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE(request, { params }) {
  const auth = await requireAdmin(request, 'admins:manage');
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = params;
  const db = await getWritableDb();
  await db.run('DELETE FROM admin_roles WHERE id = $1', [id]);

  await logAdminAction(db, {
    userId: auth.user.id,
    action: 'admin_role.delete',
    entityType: 'admin_role',
    entityId: String(id),
    request
  });

  return NextResponse.json({ ok: true });
}

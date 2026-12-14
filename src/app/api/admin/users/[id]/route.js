import { NextResponse } from 'next/server';
import { getWritableDb } from '@/lib/db';
import { requireAdmin, hashPassword, logAdminAction } from '@/lib/adminAuth';

export async function PUT(request, { params }) {
  const auth = await requireAdmin(request, 'admins:manage');
  if (auth.error) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = params;
  const { username, display_name, password, is_active, role_ids } = await request.json();
  const db = await getWritableDb();

  const fields = [];
  const values = [];
  let paramIndex = 1;
  
  if (typeof username !== 'undefined') {
    fields.push(`username = $${paramIndex++}`);
    values.push(username);
  }
  if (typeof display_name !== 'undefined') {
    fields.push(`display_name = $${paramIndex++}`);
    values.push(display_name || null);
  }
  if (typeof is_active !== 'undefined') {
    fields.push(`is_active = $${paramIndex++}`);
    values.push(is_active ? 1 : 0);
  }
  if (password) {
    fields.push(`password_hash = $${paramIndex++}`);
    values.push(hashPassword(password));
  }

  if (fields.length > 0) {
    values.push(id);
    await db.run(`UPDATE admin_users SET ${fields.join(', ')} WHERE id = $${paramIndex}`, values);
  }

  if (Array.isArray(role_ids)) {
    await db.run('DELETE FROM admin_user_roles WHERE user_id = $1', [id]);
    const stmt = await db.prepare('INSERT INTO admin_user_roles (user_id, role_id) VALUES ($1, $2) ON CONFLICT (user_id, role_id) DO NOTHING');
    for (const roleId of role_ids) {
      await stmt.run(id, roleId);
    }
    await stmt.finalize();
  }

  await logAdminAction(db, {
    userId: auth.user.id,
    action: 'admin_user.update',
    entityType: 'admin_user',
    entityId: String(id),
    meta: { username, display_name, is_active: typeof is_active === 'undefined' ? undefined : !!is_active },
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
  if (String(auth.user.id) === String(id)) {
    return NextResponse.json({ error: 'cannot-delete-self' }, { status: 400 });
  }

  const db = await getWritableDb();
  await db.run('DELETE FROM admin_users WHERE id = $1', [id]);

  await logAdminAction(db, {
    userId: auth.user.id,
    action: 'admin_user.delete',
    entityType: 'admin_user',
    entityId: String(id),
    request
  });

  return NextResponse.json({ ok: true });
}

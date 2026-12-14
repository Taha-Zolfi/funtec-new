import { NextResponse } from 'next/server';
import {
  verifyPassword,
  createAdminSession,
  setAdminSessionCookie,
  PERMISSIONS,
  logAdminAction
} from '@/lib/adminAuth';

export async function POST(request) {
  const { username, password } = await request.json();
  if (!username || !password) {
    return NextResponse.json({ error: 'missing-credentials' }, { status: 400 });
  }

  if (!verifyPassword(password)) {
    return NextResponse.json({ error: 'invalid-credentials' }, { status: 401 });
  }

  const session = await createAdminSession(request);
  const response = NextResponse.json({
    user: { id: 1, username, display_name: username || 'Admin' },
    permissions: PERMISSIONS.map(p => p.key)
  });

  setAdminSessionCookie(response, session.token);
  await logAdminAction(null, {
    userId: 1,
    action: 'admin.login',
    entityType: 'admin_user',
    entityId: '1',
    request,
  });

  return response;
}

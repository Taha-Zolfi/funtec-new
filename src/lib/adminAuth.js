import crypto from 'crypto';

const ADMIN_SESSION_COOKIE = 'admin_session';
const ADMIN_SESSION_DAYS = 7;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123';
const ADMIN_SESSION_TOKEN = process.env.ADMIN_SESSION_TOKEN || 'funtec-simple-admin-token';

const PERMISSIONS = [
  { key: 'products:write', description: 'Create/update/delete products' },
  { key: 'news:write', description: 'Create/update/delete news' },
  { key: 'services:write', description: 'Create/update/delete services' },
  { key: 'requests:manage', description: 'Manage service requests' },
  { key: 'phones:manage', description: 'Manage allowed phones' },
  { key: 'customers:manage', description: 'Manage customers' },
  { key: 'hero:write', description: 'Manage hero slides' },
  { key: 'cabins:write', description: 'Manage cabins' },
  { key: 'navbar:write', description: 'Manage navbar items' },
  { key: 'timeline:write', description: 'Manage timeline items' },
  { key: 'uploads:write', description: 'Upload files' },
  { key: 'sms:send', description: 'Send SMS' },
  { key: 'admins:manage', description: 'Manage admin users and roles' },
  { key: 'audit:read', description: 'View audit log' }
];

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt$${salt}$${hash}`;
}

function verifyPassword(password) {
  return password === ADMIN_PASSWORD;
}

function getRequestMeta(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  const ip = forwarded ? forwarded.split(',')[0].trim() : (request.headers.get('x-real-ip') || '');
  const userAgent = request.headers.get('user-agent') || '';
  return { ip, userAgent };
}

async function ensureAdminSeed(db) {
  for (const perm of PERMISSIONS) {
    await db.run(
      'INSERT INTO admin_permissions (key, description) VALUES (?, ?) ON CONFLICT (key) DO NOTHING',
      [perm.key, perm.description]
    );
  }

  await db.run(
    'INSERT INTO admin_roles (name, description) VALUES (?, ?) ON CONFLICT (name) DO NOTHING',
    ['superadmin', 'Full access']
  );

  const role = await db.get('SELECT id FROM admin_roles WHERE name = ?', ['superadmin']);
  const perms = await db.all('SELECT id FROM admin_permissions');
  if (role) {
    for (const perm of perms) {
      await db.run(
        'INSERT INTO admin_role_permissions (role_id, permission_id) VALUES (?, ?) ON CONFLICT (role_id, permission_id) DO NOTHING',
        [role.id, perm.id]
      );
    }
  }
}

async function bootstrapAdminIfNeeded(db) {
  const existing = await db.get('SELECT id FROM admin_users LIMIT 1');
  if (existing) return;

  const username = process.env.ADMIN_BOOTSTRAP_USERNAME;
  const password = process.env.ADMIN_BOOTSTRAP_PASSWORD;
  if (!username || !password) return;

  const passwordHash = hashPassword(password);
  const result = await db.run(
    'INSERT INTO admin_users (username, display_name, password_hash, is_active) VALUES (?, ?, ?, 1) ON CONFLICT (username) DO NOTHING',
    [username, 'Bootstrap Admin', passwordHash]
  );
  const role = await db.get('SELECT id FROM admin_roles WHERE name = ?', ['superadmin']);
  if (role && result?.lastID) {
    await db.run('INSERT INTO admin_user_roles (user_id, role_id) VALUES (?, ?) ON CONFLICT (user_id, role_id) DO NOTHING', [
      result.lastID,
      role.id
    ]);
  }
}

async function getPermissionsForUser(db, userId) {
  const rows = await db.all(
    `SELECT p.key
     FROM admin_permissions p
     JOIN admin_role_permissions rp ON rp.permission_id = p.id
     JOIN admin_user_roles ur ON ur.role_id = rp.role_id
     WHERE ur.user_id = ?`,
    [userId]
  );
  return rows.map(r => r.key);
}

async function getAdminFromRequest(request) {
  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  if (!token || token !== ADMIN_SESSION_TOKEN) return null;

  const user = {
    id: 1,
    username: process.env.ADMIN_USERNAME || 'admin',
    display_name: 'Admin',
    is_active: true
  };
  const permissions = PERMISSIONS.map(p => p.key);
  return { user, permissions };
}

async function requireAdmin(request, permissionKey) {
  const auth = await getAdminFromRequest(request);
  if (!auth) {
    return { error: 'unauthorized', status: 401 };
  }
  if (permissionKey && !auth.permissions.includes(permissionKey)) {
    return { error: 'forbidden', status: 403 };
  }
  return { user: auth.user, permissions: auth.permissions };
}

async function createAdminSession(request) {
  const token = ADMIN_SESSION_TOKEN;
  const expiresAt = new Date(Date.now() + ADMIN_SESSION_DAYS * 24 * 60 * 60 * 1000).toISOString();
  return { token, expiresAt };
}

function setAdminSessionCookie(response, token) {
  response.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: ADMIN_SESSION_DAYS * 24 * 60 * 60
  });
}

function clearAdminSessionCookie(response) {
  response.cookies.set(ADMIN_SESSION_COOKIE, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 0
  });
}

async function logAdminAction(db, { userId, action, entityType, entityId, meta, request }) {
  if (process.env.NODE_ENV === 'development') {
    console.log('Admin action:', { userId, action, entityType, entityId, meta });
  }
}

export {
  PERMISSIONS,
  hashPassword,
  verifyPassword,
  ensureAdminSeed,
  bootstrapAdminIfNeeded,
  getPermissionsForUser,
  requireAdmin,
  createAdminSession,
  setAdminSessionCookie,
  clearAdminSessionCookie,
  logAdminAction
};

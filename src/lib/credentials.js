import { randomBytes, scryptSync, timingSafeEqual, createHash, createHmac } from 'node:crypto';

export function hashPassword(password) {
  if (typeof password !== 'string' || password.length > 1024) throw new Error('Invalid password');
  const salt = randomBytes(16).toString('hex');
  return `scrypt$${salt}$${scryptSync(password, salt, 64).toString('hex')}`;
}
export function safeEqual(a, b) {
  return timingSafeEqual(createHash('sha256').update(String(a)).digest(), createHash('sha256').update(String(b)).digest());
}
export function verifyPassword(password, storedHash) {
  if (typeof password !== 'string' || password.length > 1024 || !storedHash) return false;
  const [algorithm, salt, hash, extra] = storedHash.split('$');
  if (algorithm !== 'scrypt' || extra || !/^[a-f0-9]{32}$/.test(salt) || !/^[a-f0-9]{128}$/.test(hash)) return false;
  return timingSafeEqual(scryptSync(password, salt, 64), Buffer.from(hash, 'hex'));
}
export function normalizeDigits(value) {
  return String(value ?? '').replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).trim();
}
export function normalizePhone(value) {
  if (typeof value !== 'string') return null;
  const phone = normalizeDigits(value).replace(/[\s()-]/g, '').replace(/^(?:\+98|0098)/, '0');
  return /^09\d{9}$/.test(phone) ? phone : null;
}
export function hashCode(phone, code, secret) {
  if (!secret || secret.length < 32) throw new Error('JWT_SECRET must be at least 32 characters');
  return createHmac('sha256', secret).update(`${phone}:${code}`).digest('hex');
}

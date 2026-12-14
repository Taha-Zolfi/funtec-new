import { NextResponse } from 'next/server';
import { getWritableDb } from '../../../../lib/db';
import * as jose from 'jose'; // <-- کتابخانه جدید و سازگار

export async function POST(request) {
  let db;
  try {
    const { phone, code } = await request.json();
    
    if (!phone || !code) {
      return NextResponse.json({ error: 'شماره تلفن و کد تایید الزامی است.' }, { status: 400 });
    }
    
    db = await getWritableDb();

    // اعتبارسنجی کد - PostgreSQL placeholders
    const storedEntry = await db.get('SELECT * FROM login_codes WHERE phone = $1 AND code = $2', [phone, code]);
    if (!storedEntry || new Date() > new Date(storedEntry.expires_at)) {
      return NextResponse.json({ error: 'کد نامعتبر یا منقضی شده است.' }, { status: 400 });
    }
    
    const user = await db.get('SELECT id FROM allowed_logins WHERE phone = $1', [phone]);
    if (!user) {
      return NextResponse.json({ error: 'کاربر مجاز یافت نشد.' }, { status: 403 });
    }
    
    // حذف کد استفاده شده
    await db.run('DELETE FROM login_codes WHERE phone = $1', [phone]);
    
    // ساخت توکن JWT
    const payload = { userId: user.id };
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error('JWT_SECRET تعریف نشده است.');
    }
    
    const secretKey = new TextEncoder().encode(secret);

    const token = await new jose.SignJWT(payload)
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('7d')
      .sign(secretKey);

    // ارسال توکن در کوکی
    const response = NextResponse.json({ success: true, message: 'ورود با موفقیت انجام شد' });
    response.cookies.set('session_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });
    return response;

  } catch (err) {
    if (process.env.NODE_ENV === 'development') {
      console.error("Error in /verify-code:", err);
    }
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 });
  } finally {
    if (db) await db.close();
  }
}
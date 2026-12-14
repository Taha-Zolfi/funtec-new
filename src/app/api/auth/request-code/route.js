import { NextResponse } from 'next/server';
import { getWritableDb } from '../../../../lib/db';
import { checkRateLimit, getClientIdentifier } from '../../../../lib/rateLimit';

export async function POST(request) {
  let db;
  try {
    const { phone } = await request.json();

    if (!phone || !/09\d{9}/.test(phone)) {
      return NextResponse.json({ error: 'شماره تلفن وارد شده معتبر نیست.' }, { status: 400 });
    }

    // Rate limiting: 1 request per 200 seconds per phone number
    const rateLimitResult = checkRateLimit(phone, 200000, 1);
    if (!rateLimitResult.allowed) {
      const resetSeconds = Math.ceil((rateLimitResult.resetAt.getTime() - Date.now()) / 1000);
      return NextResponse.json({ 
        error: `تعداد درخواست‌های شما بیش از حد مجاز است. لطفاً ${resetSeconds} ثانیه دیگر تلاش کنید.` 
      }, { 
        status: 429,
        headers: {
          'Retry-After': resetSeconds.toString(),
          'X-RateLimit-Limit': '1',
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': rateLimitResult.resetAt.toISOString()
        }
      });
    }

    db = await getWritableDb();

    // بررسی اینکه آیا شماره تلفن اجازه ورود دارد
    const allowedUser = await db.get('SELECT * FROM allowed_logins WHERE phone = $1', [phone]);
    if (!allowedUser) {
      return NextResponse.json({ error: 'شما مجاز به ورود با این شماره نیستید.' }, { status: 403 });
    }

    // تولید کد و ذخیره در دیتابیس
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    await db.run('DELETE FROM login_codes WHERE phone = $1', [phone]);
    await db.run('INSERT INTO login_codes (phone, code, expires_at) VALUES ($1, $2, $3)', [phone, code, expiresAt.toISOString()]);
    
    // ارسال پیامک - Security: Never log sensitive data
    const apiKey = process.env.MELIPAYAMAK_API_KEY;
    const from = process.env.MELIPAYAMAK_FROM_NUMBER;
    
    if (!apiKey || !from) {
      throw new Error('SMS service configuration is missing');
    }
    
    const text = `کد تایید شما: ${code}`;
    
    const meliPayamakResponse = await fetch(`https://console.melipayamak.com/api/send/simple/${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: phone, text }),
    });

    if (!meliPayamakResponse.ok) {
      const errorData = await meliPayamakResponse.json().catch(() => ({}));
      // Don't log sensitive data
      if (process.env.NODE_ENV === 'development') {
        console.error('خطای API ملی پیامک:', errorData);
      }
      throw new Error(errorData.status || 'ارسال پیامک با خطا مواجه شد');
    }

    return NextResponse.json({ success: true, message: 'کد تایید با موفقیت ارسال شد.' });

  } catch (err) {
    if (process.env.NODE_ENV === 'development') {
      console.error("Error in /request-code:", err);
    }
    return NextResponse.json({ error: err.message || 'خطای سرور' }, { status: 500 });
  } finally {
    if (db) await db.close();
  }
}
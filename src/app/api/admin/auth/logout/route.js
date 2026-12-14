import { NextResponse } from 'next/server';
import { clearAdminSessionCookie } from '@/lib/adminAuth';

export async function POST(request) {
  const response = NextResponse.json({ ok: true });
  clearAdminSessionCookie(response);
  return response;
}

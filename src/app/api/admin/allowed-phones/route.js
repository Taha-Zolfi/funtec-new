import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin, logAdminAction } from '@/lib/adminAuth';
import { getWritableDb } from '@/lib/db';

export async function GET(request) {
  try {
    const auth = await requireAdmin(request, 'phones:manage');
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }

    const logins = await prisma.allowedLogin.findMany({
      include: {
        phoneServices: {
          select: { serviceId: true }
        }
      },
      orderBy: { id: 'desc' }
    });

    const normalized = logins.map(r => ({
      id: r.id,
      phone: r.phone,
      created_at: r.createdAt,
      accessible_services: r.phoneServices.map(s => s.serviceId)
    }));

    return NextResponse.json(normalized);
  } catch (error) {
    console.error('Error GET allowed-phones:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const auth = await requireAdmin(request, 'phones:manage');
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }
    const { phone, accessible_services } = await request.json();
    if (!phone) return NextResponse.json({ error: 'phone-required' }, { status: 400 });

    // Upsert the phone (create if not exists)
    const login = await prisma.allowedLogin.upsert({
      where: { phone },
      update: {},
      create: { phone }
    });

    const allowedId = login.id;

    // Replace service mappings
    await prisma.allowedPhoneService.deleteMany({
      where: { allowedLoginId: allowedId }
    });

    if (Array.isArray(accessible_services) && accessible_services.length > 0) {
      await prisma.allowedPhoneService.createMany({
        data: accessible_services.map(sid => ({
          allowedLoginId: allowedId,
          serviceId: sid
        })),
        skipDuplicates: true
      });
    }

    const db = await getWritableDb();
    await logAdminAction(db, {
      userId: auth.user.id,
      action: 'allowed_phone.upsert',
      entityType: 'allowed_login',
      entityId: String(allowedId),
      meta: { phone, accessible_services },
      request
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Error POST allowed-phones:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const auth = await requireAdmin(request, 'phones:manage');
    if (auth.error) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }
    const { id } = await request.json();
    if (!id) return NextResponse.json({ error: 'id-required' }, { status: 400 });

    // Delete cascades via Prisma schema (onDelete: Cascade)
    await prisma.allowedLogin.delete({
      where: { id: parseInt(id) }
    });

    const db = await getWritableDb();
    await logAdminAction(db, {
      userId: auth.user.id,
      action: 'allowed_phone.delete',
      entityType: 'allowed_login',
      entityId: String(id),
      request
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Error DELETE allowed-phones:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

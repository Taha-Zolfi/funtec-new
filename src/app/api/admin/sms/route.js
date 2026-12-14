import { NextResponse } from 'next/server';
import { sendSms } from '@/lib/melipayamak';
import { requireAdmin, logAdminAction } from '@/lib/adminAuth';
import { getWritableDb } from '@/lib/db';

export async function POST(request) {
    try {
        const auth = await requireAdmin(request, 'sms:send');
        if (auth.error) {
            return NextResponse.json({ error: auth.error }, { status: auth.status });
        }
        const { phones, text } = await request.json();

        if (!phones || !phones.length || !text) {
            return NextResponse.json({ error: "Phones and text are required" }, { status: 400 });
        }

        // sendSms handles array of numbers automatically if the lib supports it, 
        // but based on review of melipayamak.js it joins them with comma which is correct.
        const result = await sendSms({ to: phones, text });

        if (!result.ok) {
            return NextResponse.json({ error: result.error || "Failed to send SMS" }, { status: 500 });
        }

        const db = await getWritableDb();
        await logAdminAction(db, {
            userId: auth.user.id,
            action: 'sms.send',
            entityType: 'sms',
            entityId: null,
            meta: { count: phones.length },
            request
        });

        return NextResponse.json({ success: true, result });
    } catch (error) {
        console.error("API Error POST /admin/sms:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

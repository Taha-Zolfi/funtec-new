import { NextResponse } from 'next/server';
import { getDb, getWritableDb } from '@/lib/db';
import { requireAdmin, logAdminAction } from '@/lib/adminAuth';

export async function GET(request) {
    try {
        const auth = await requireAdmin(request, 'customers:manage');
        if (auth.error) {
            return NextResponse.json({ error: auth.error }, { status: auth.status });
        }
        const db = await getDb();
        const customers = await db.all('SELECT * FROM customers ORDER BY created_at DESC');
        return NextResponse.json(customers);
    } catch (error) {
        console.error("API Error GET /admin/customers:", error);
        return NextResponse.json({ error: "Failed to fetch customers" }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const auth = await requireAdmin(request, 'customers:manage');
        if (auth.error) {
            return NextResponse.json({ error: auth.error }, { status: auth.status });
        }
        const body = await request.json();
        const { name, phone, comment, park_name, park_location, image_url, recommended_products } = body;

        console.log("Attempting to create customer:", { name, phone });

        if (!phone) {
            return NextResponse.json({ error: "شماره تماس اجباری است" }, { status: 400 });
        }

        // Generate a more robust slug
        const baseSlug = name ? name.trim().replace(/\s+/g, '-') : `customer`;
        const slug = `${baseSlug}-${Date.now()}`;

        const db = await getWritableDb();
        const result = await db.run(
            'INSERT INTO customers (name, phone, comment, park_name, park_location, image_url, recommended_products, slug) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id',
            [name, phone, comment, park_name, park_location, image_url, recommended_products, slug]
        );

        const customerId = result.lastID || result[0]?.id;
        
        if (process.env.NODE_ENV === 'development') {
          console.log("Customer created successfully, ID:", customerId);
        }

        await logAdminAction(db, {
            userId: auth.user.id,
            action: 'customer.create',
            entityType: 'customer',
            entityId: String(customerId),
            meta: { name, phone },
            request
        });

        return NextResponse.json({ id: customerId, name, phone, comment, park_name, park_location, image_url, recommended_products, slug }, { status: 201 });
    } catch (error) {
        if (process.env.NODE_ENV === 'development') {
          console.error("API Error POST /admin/customers:", error);
        }

        // PostgreSQL constraint error codes
        if (error.code === '23505' || error.code === 'SQLITE_CONSTRAINT') {
            if (error.message.includes('customers.phone') || error.message.includes('phone')) {
                return NextResponse.json({ error: "این شماره تماس قبلاً در سیستم ثبت شده است" }, { status: 409 });
            }
            return NextResponse.json({ error: "خطای محدودیت پایگاه داده" }, { status: 409 });
        }

        return NextResponse.json({ error: "خطا در سرور" }, { status: 500 });
    }
}

export async function DELETE(request) {
    try {
        const auth = await requireAdmin(request, 'customers:manage');
        if (auth.error) {
            return NextResponse.json({ error: auth.error }, { status: auth.status });
        }
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json({ error: "شناسه مورد نظر یافت نشد" }, { status: 400 });
        }

        const db = await getWritableDb();
        await db.run('DELETE FROM customers WHERE id = $1', [id]);

        await logAdminAction(db, {
            userId: auth.user.id,
            action: 'customer.delete',
            entityType: 'customer',
            entityId: String(id),
            request
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        if (process.env.NODE_ENV === 'development') {
          console.error("API Error DELETE /admin/customers:", error);
        }
        return NextResponse.json({ error: "خطا در حذف" }, { status: 500 });
    }
}

export async function PUT(request) {
    try {
        const auth = await requireAdmin(request, 'customers:manage');
        if (auth.error) {
            return NextResponse.json({ error: auth.error }, { status: auth.status });
        }
        const body = await request.json();
        const { id, name, phone, comment, park_name, park_location, image_url, recommended_products } = body;

        if (process.env.NODE_ENV === 'development') {
          console.log("Attempting to update customer:", { id, name, phone });
        }

        if (!id) {
            return NextResponse.json({ error: "شناسه مشتری فرستاده نشده است" }, { status: 400 });
        }

        const db = await getWritableDb();

        // Find existing customer to keep slug or generate new one if name changed
        const existing = await db.get('SELECT name, slug FROM customers WHERE id = $1', [id]);
        let slug = existing?.slug;

        if (name && name !== existing?.name) {
            slug = `${name.trim().replace(/\s+/g, '-')}-${id}`;
        } else if (!slug) {
            slug = `customer-${id}`;
        }

        await db.run(
            'UPDATE customers SET name = $1, phone = $2, comment = $3, park_name = $4, park_location = $5, image_url = $6, recommended_products = $7, slug = $8 WHERE id = $9',
            [name, phone, comment, park_name, park_location, image_url, recommended_products, slug, id]
        );

        if (process.env.NODE_ENV === 'development') {
          console.log("Customer updated successfully:", id);
        }

        await logAdminAction(db, {
            userId: auth.user.id,
            action: 'customer.update',
            entityType: 'customer',
            entityId: String(id),
            meta: { name, phone },
            request
        });

        return NextResponse.json({ success: true, slug });
    } catch (error) {
        console.error("API Error PUT /admin/customers:", error);

        if (error.code === 'SQLITE_CONSTRAINT') {
            if (error.message.includes('customers.phone')) {
                return NextResponse.json({ error: "این شماره تماس برای مشتری دیگری ثبت شده است" }, { status: 409 });
            }
            return NextResponse.json({ error: `خطای محدودیت پایگاه داده: ${error.message}` }, { status: 409 });
        }

        return NextResponse.json({ error: `خطا در بروزرسانی: ${error.message}` }, { status: 500 });
    }
}

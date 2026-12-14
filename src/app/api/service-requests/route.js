import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const customerId = searchParams.get('customer_id');
  const status = searchParams.get('status');
  const db = await getDb();

  try {
    let query = `
      SELECT
        sr.*,
        c.name as customer_name,
        c.phone as customer_phone,
        c.company_name,
        c.email as customer_email,
        s.id as service_id,
        st.name as service_translated_name
      FROM service_requests sr
      LEFT JOIN customers c ON sr.customer_id = c.id
      LEFT JOIN services s ON sr.service_id = s.id
      LEFT JOIN service_translations st ON s.id = st.service_id AND st.locale = 'fa'
    `;

    const conditions = [];
    const params = [];
    if (customerId) {
      conditions.push('sr.customer_id = ?');
      params.push(customerId);
    }
    if (status) {
      conditions.push('sr.status = ?');
      params.push(status);
    }
    if (conditions.length) query += ' WHERE ' + conditions.join(' AND ');
    query += ' ORDER BY sr.created_at DESC';

    return NextResponse.json(await db.all(query, params));
  } catch (error) {
    console.error('API Error GET /service-requests:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  const db = await getDb();
  try {
    const {
      customer_id,
      service_id,
      request_title,
      request_description,
      priority = 'medium',
      location,
      preferred_date,
      preferred_time,
      estimated_cost,
    } = await request.json();

    const service = await db.get('SELECT id FROM services WHERE id = ?', [service_id]);
    if (!service) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }

    const result = await db.run(
      `INSERT INTO service_requests
       (customer_id, service_id, request_title, request_description, priority, location, preferred_date, preferred_time, estimated_cost)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [customer_id, service_id, request_title, request_description, priority, location || '', preferred_date || null, preferred_time || '', estimated_cost || '']
    );

    return NextResponse.json({ id: result.lastID }, { status: 201 });
  } catch (error) {
    console.error('API Error POST /service-requests:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  const db = await getDb();
  try {
    const { id, status, admin_notes, assigned_to } = await request.json();
    await db.run(
      'UPDATE service_requests SET status = ?, admin_notes = ?, assigned_to = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [status, admin_notes || '', assigned_to || '', id]
    );
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('API Error PUT /service-requests:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

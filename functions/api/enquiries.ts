import { getDB, json, verifyAuth } from './_lib.ts';

export async function onRequestOptions() {
  return json({}, 200);
}

export async function onRequestGet(context: any) {
  try {
    const db = await getDB(context.env.DB);
    const admin = await verifyAuth(context.request, db);
    if (!admin) return json({ error: 'Unauthorized' }, 401);

    const { results } = await db.prepare(`
      SELECT e.*, p.title as property_title 
      FROM enquiries e 
      LEFT JOIN properties p ON e.property_id = p.id 
      ORDER BY e.created_at DESC
    `).all();

    return json(results || []);
  } catch (err: any) {
    return json({ error: err.message }, 500);
  }
}

export async function onRequestPost(context: any) {
  try {
    const db = await getDB(context.env.DB);
    const body = await context.request.json();
    const { property_id, name, email, phone, subject, message } = body;

    if (!name || !email || !message) {
      return json({ error: 'Name, email, and message are required' }, 400);
    }

    const id = crypto.randomUUID();
    await db.prepare(`
      INSERT INTO enquiries (id, property_id, name, email, phone, subject, message, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'New')
    `).bind(id, property_id || null, name, email, phone || '', subject || 'General Enquiry', message).run();

    return json({ success: true, id, message: 'Enquiry submitted successfully' }, 201);
  } catch (err: any) {
    return json({ error: err.message }, 500);
  }
}

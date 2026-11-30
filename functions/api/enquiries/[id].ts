import { getDB, json, verifyAuth } from '../_lib.ts';

export async function onRequestOptions() {
  return json({}, 200);
}

export async function onRequestPut(context: any) {
  try {
    const db = await getDB(context.env.DB);
    const admin = await verifyAuth(context.request, db);
    if (!admin) return json({ error: 'Unauthorized' }, 401);

    const id = context.params.id;
    const { status, notes } = await context.request.json();

    await db.prepare(`
      UPDATE enquiries SET 
        status = COALESCE(?, status),
        notes = COALESCE(?, notes)
      WHERE id = ?
    `).bind(status || null, notes || null, id).run();

    return json({ success: true, message: 'Enquiry updated successfully' });
  } catch (err: any) {
    return json({ error: err.message }, 500);
  }
}

export async function onRequestDelete(context: any) {
  try {
    const db = await getDB(context.env.DB);
    const admin = await verifyAuth(context.request, db);
    if (!admin) return json({ error: 'Unauthorized' }, 401);

    const id = context.params.id;
    await db.prepare('DELETE FROM enquiries WHERE id = ?').bind(id).run();

    return json({ success: true, message: 'Enquiry deleted successfully' });
  } catch (err: any) {
    return json({ error: err.message }, 500);
  }
}

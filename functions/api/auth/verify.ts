import { getDB, json, verifyAuth } from '../_lib.ts';

export async function onRequestOptions() {
  return json({}, 200);
}

export async function onRequestGet(context: any) {
  try {
    const db = await getDB(context.env.DB);
    const admin = await verifyAuth(context.request, db);
    if (!admin) return json({ error: 'Unauthorized' }, 401);
    return json({ valid: true, admin });
  } catch (err: any) {
    return json({ error: err.message }, 500);
  }
}

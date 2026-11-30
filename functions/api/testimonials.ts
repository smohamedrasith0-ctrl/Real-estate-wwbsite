import { getDB, json } from './_lib.ts';

export async function onRequestOptions() {
  return json({}, 200);
}

export async function onRequestGet(context: any) {
  try {
    const db = await getDB(context.env.DB);
    const { results } = await db.prepare('SELECT * FROM testimonials').all();
    return json(results || []);
  } catch (err: any) {
    return json({ error: err.message }, 500);
  }
}

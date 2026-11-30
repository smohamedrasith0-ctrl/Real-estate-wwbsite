import { getDB, json, verifyAuth } from './_lib.ts';

export async function onRequestOptions() {
  return json({}, 200);
}

export async function onRequestGet(context: any) {
  try {
    const db = await getDB(context.env.DB);
    const settings = await db.prepare('SELECT * FROM settings WHERE id = 1').first();
    return json(settings);
  } catch (err: any) {
    return json({ error: err.message }, 500);
  }
}

export async function onRequestPut(context: any) {
  try {
    const db = await getDB(context.env.DB);
    const admin = await verifyAuth(context.request, db);
    if (!admin) return json({ error: 'Unauthorized' }, 401);

    const body = await context.request.json();
    const {
      company_name, tagline, hero_headline, hero_description, hero_image,
      about_intro, about_history, mission, vision, phone, whatsapp, email,
      address, instagram, facebook, twitter, linkedin, stat_volume, stat_estates, stat_satisfaction, stat_years, footer_info
    } = body;

    await db.prepare(`
      UPDATE settings SET
        company_name = ?, tagline = ?, hero_headline = ?, hero_description = ?, hero_image = ?,
        about_intro = ?, about_history = ?, mission = ?, vision = ?, phone = ?, whatsapp = ?,
        email = ?, address = ?, instagram = ?, facebook = ?, twitter = ?, linkedin = ?,
        stat_volume = ?, stat_estates = ?, stat_satisfaction = ?, stat_years = ?, footer_info = ?
      WHERE id = 1
    `).bind(
      company_name, tagline, hero_headline, hero_description, hero_image,
      about_intro, about_history, mission, vision, phone, whatsapp, email,
      address, instagram, facebook, twitter, linkedin, stat_volume, stat_estates, stat_satisfaction, stat_years, footer_info
    ).run();

    return json({ success: true, message: 'Settings updated successfully' });
  } catch (err: any) {
    return json({ error: err.message }, 500);
  }
}

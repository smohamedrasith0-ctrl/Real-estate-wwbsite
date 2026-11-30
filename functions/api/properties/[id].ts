import { getDB, json, verifyAuth } from '../_lib.ts';

export async function onRequestOptions() {
  return json({}, 200);
}

export async function onRequestGet(context: any) {
  try {
    const db = await getDB(context.env.DB);
    const id = context.params.id;

    const p = await db.prepare('SELECT * FROM properties WHERE id = ? OR slug = ?').bind(id, id).first();
    if (!p) return json({ error: 'Property not found' }, 404);

    p.images = JSON.parse(p.images || '[]');
    p.floor_plans = JSON.parse(p.floor_plans || '[]');
    p.amenities = JSON.parse(p.amenities || '[]');
    p.is_featured = Boolean(p.is_featured);

    return json(p);
  } catch (err: any) {
    return json({ error: err.message }, 500);
  }
}

export async function onRequestPut(context: any) {
  try {
    const db = await getDB(context.env.DB);
    const admin = await verifyAuth(context.request, db);
    if (!admin) return json({ error: 'Unauthorized' }, 401);

    const id = context.params.id;
    const body = await context.request.json();
    const {
      title, description, price, property_type, category, location, address,
      bedrooms, bathrooms, built_up_area, land_area, status, is_featured,
      images, floor_plans, amenities, video_url, agent_name, agent_phone, agent_email
    } = body;

    const current = await db.prepare('SELECT * FROM properties WHERE id = ?').bind(id).first();
    if (!current) return json({ error: 'Property not found' }, 404);

    const newTitle = title !== undefined ? title : current.title;
    const slug = newTitle ? newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : current.slug;

    await db.prepare(`
      UPDATE properties SET
        title = COALESCE(?, title),
        slug = COALESCE(?, slug),
        description = COALESCE(?, description),
        price = COALESCE(?, price),
        property_type = COALESCE(?, property_type),
        category = COALESCE(?, category),
        location = COALESCE(?, location),
        address = COALESCE(?, address),
        bedrooms = COALESCE(?, bedrooms),
        bathrooms = COALESCE(?, bathrooms),
        built_up_area = COALESCE(?, built_up_area),
        land_area = COALESCE(?, land_area),
        status = COALESCE(?, status),
        is_featured = COALESCE(?, is_featured),
        images = COALESCE(?, images),
        floor_plans = COALESCE(?, floor_plans),
        amenities = COALESCE(?, amenities),
        video_url = COALESCE(?, video_url),
        agent_name = COALESCE(?, agent_name),
        agent_phone = COALESCE(?, agent_phone),
        agent_email = COALESCE(?, agent_email),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).bind(
      title !== undefined ? title : null,
      slug,
      description !== undefined ? description : null,
      price !== undefined ? price : null,
      property_type !== undefined ? property_type : null,
      category !== undefined ? category : null,
      location !== undefined ? location : null,
      address !== undefined ? address : null,
      bedrooms !== undefined ? bedrooms : null,
      bathrooms !== undefined ? bathrooms : null,
      built_up_area !== undefined ? built_up_area : null,
      land_area !== undefined ? land_area : null,
      status !== undefined ? status : null,
      is_featured !== undefined ? (is_featured ? 1 : 0) : null,
      images ? JSON.stringify(images) : null,
      floor_plans ? JSON.stringify(floor_plans) : null,
      amenities ? JSON.stringify(amenities) : null,
      video_url !== undefined ? video_url : null,
      agent_name !== undefined ? agent_name : null,
      agent_phone !== undefined ? agent_phone : null,
      agent_email !== undefined ? agent_email : null,
      id
    ).run();

    return json({ success: true, message: 'Property updated successfully' });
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
    await db.prepare('DELETE FROM properties WHERE id = ?').bind(id).run();

    return json({ success: true, message: 'Property deleted successfully' });
  } catch (err: any) {
    return json({ error: err.message }, 500);
  }
}

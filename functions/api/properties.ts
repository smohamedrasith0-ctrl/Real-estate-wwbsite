import { getDB, json, verifyAuth } from './_lib.ts';

export async function onRequestOptions() {
  return json({}, 200);
}

export async function onRequestGet(context: any) {
  try {
    const db = await getDB(context.env.DB);
    const url = new URL(context.request.url);
    const search = url.searchParams.get('search');
    const type = url.searchParams.get('type');
    const category = url.searchParams.get('category');
    const location = url.searchParams.get('location');
    const minPrice = url.searchParams.get('minPrice');
    const maxPrice = url.searchParams.get('maxPrice');
    const bedrooms = url.searchParams.get('bedrooms');
    const bathrooms = url.searchParams.get('bathrooms');
    const status = url.searchParams.get('status');
    const featured = url.searchParams.get('featured');

    let query = 'SELECT * FROM properties WHERE 1=1';
    const params: any[] = [];

    if (search) {
      query += ' AND (title LIKE ? OR location LIKE ? OR description LIKE ?)';
      const term = `%${search}%`;
      params.push(term, term, term);
    }
    if (type && type !== 'All') {
      query += ' AND property_type = ?';
      params.push(type);
    }
    if (category && category !== 'All') {
      query += ' AND category = ?';
      params.push(category);
    }
    if (location && location !== 'All') {
      query += ' AND location = ?';
      params.push(location);
    }
    if (minPrice) {
      query += ' AND price >= ?';
      params.push(Number(minPrice));
    }
    if (maxPrice) {
      query += ' AND price <= ?';
      params.push(Number(maxPrice));
    }
    if (bedrooms && bedrooms !== 'Any') {
      query += ' AND bedrooms >= ?';
      params.push(Number(bedrooms));
    }
    if (bathrooms && bathrooms !== 'Any') {
      query += ' AND bathrooms >= ?';
      params.push(Number(bathrooms));
    }
    if (status && status !== 'All') {
      query += ' AND status = ?';
      params.push(status);
    }
    if (featured === 'true') {
      query += ' AND is_featured = 1';
    }

    query += ' ORDER BY created_at DESC';

    const { results } = await db.prepare(query).bind(...params).all();
    const parsed = (results || []).map((p: any) => ({
      ...p,
      images: JSON.parse(p.images || '[]'),
      floor_plans: JSON.parse(p.floor_plans || '[]'),
      amenities: JSON.parse(p.amenities || '[]'),
      is_featured: Boolean(p.is_featured)
    }));

    return json(parsed);
  } catch (err: any) {
    return json({ error: err.message }, 500);
  }
}

export async function onRequestPost(context: any) {
  try {
    const db = await getDB(context.env.DB);
    const admin = await verifyAuth(context.request, db);
    if (!admin) return json({ error: 'Unauthorized' }, 401);

    const body = await context.request.json();
    const {
      title, description, price, property_type, category, location, address,
      bedrooms, bathrooms, built_up_area, land_area, status, is_featured,
      images, floor_plans, amenities, video_url, agent_name, agent_phone, agent_email
    } = body;

    const id = crypto.randomUUID();
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    await db.prepare(`
      INSERT INTO properties (
        id, title, slug, description, price, property_type, category, location, address,
        bedrooms, bathrooms, built_up_area, land_area, status, is_featured, images, floor_plans,
        amenities, video_url, agent_name, agent_phone, agent_email
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      id, title, slug, description, price, property_type, category, location, address,
      bedrooms, bathrooms, built_up_area, land_area, status || 'Active', is_featured ? 1 : 0,
      JSON.stringify(images || []), JSON.stringify(floor_plans || []), JSON.stringify(amenities || []),
      video_url || '', agent_name || 'Vikramaditya Rao', agent_phone || '+91 98200 11223', agent_email || 'vikram@aurelia-estates.in'
    ).run();

    return json({ success: true, id, slug }, 201);
  } catch (err: any) {
    return json({ error: err.message }, 500);
  }
}

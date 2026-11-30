import { getDB, json, verifyAuth } from '../_lib.ts';

export async function onRequestOptions() {
  return json({}, 200);
}

export async function onRequestGet(context: any) {
  try {
    const db = await getDB(context.env.DB);
    const admin = await verifyAuth(context.request, db);
    if (!admin) return json({ error: 'Unauthorized' }, 401);

    const totalProperties = (await db.prepare('SELECT COUNT(*) as c FROM properties').first())?.c || 0;
    const activeListings = (await db.prepare('SELECT COUNT(*) as c FROM properties WHERE status = \'Active\'').first())?.c || 0;
    const soldProperties = (await db.prepare('SELECT COUNT(*) as c FROM properties WHERE status = \'Sold\'').first())?.c || 0;
    const rentedProperties = (await db.prepare('SELECT COUNT(*) as c FROM properties WHERE status = \'Rented\'').first())?.c || 0;
    const draftProperties = (await db.prepare('SELECT COUNT(*) as c FROM properties WHERE status = \'Draft\'').first())?.c || 0;
    const totalEnquiries = (await db.prepare('SELECT COUNT(*) as c FROM enquiries').first())?.c || 0;
    const newEnquiries = (await db.prepare('SELECT COUNT(*) as c FROM enquiries WHERE status = \'New\'').first())?.c || 0;

    return json({
      totalProperties,
      activeListings,
      soldProperties,
      rentedProperties,
      draftProperties,
      totalEnquiries,
      newEnquiries
    });
  } catch (err: any) {
    return json({ error: err.message }, 500);
  }
}

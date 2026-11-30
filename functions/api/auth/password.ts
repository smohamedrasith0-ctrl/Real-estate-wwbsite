import { getDB, json, verifyAuth } from '../_lib.ts';

export async function onRequestOptions() {
  return json({}, 200);
}

export async function onRequestPut(context: any) {
  try {
    const db = await getDB(context.env.DB);
    const adminAuth = await verifyAuth(context.request, db);
    if (!adminAuth) return json({ error: 'Unauthorized' }, 401);

    const { currentPassword, newPassword } = await context.request.json();
    const admin = await db.prepare('SELECT * FROM admins WHERE id = ?').bind(adminAuth.id).first();
    if (!admin) return json({ error: 'Admin not found' }, 404);

    const msgBuffer = new TextEncoder().encode(currentPassword);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const currentHash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    if (currentHash !== admin.password_hash) {
      return json({ error: 'Current password is incorrect' }, 400);
    }

    const newMsgBuffer = new TextEncoder().encode(newPassword);
    const newHashBuffer = await crypto.subtle.digest('SHA-256', newMsgBuffer);
    const newHashArray = Array.from(new Uint8Array(newHashBuffer));
    const newHash = newHashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    await db.prepare('UPDATE admins SET password_hash = ? WHERE id = ?').bind(newHash, admin.id).run();

    return json({ success: true, message: 'Password updated successfully' });
  } catch (err: any) {
    return json({ error: err.message }, 500);
  }
}

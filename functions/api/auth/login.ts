import { getDB, json } from '../_lib.ts';

export async function onRequestOptions() {
  return json({}, 200);
}

export async function onRequestPost(context: any) {
  try {
    const db = await getDB(context.env.DB);
    const { email, password } = await context.request.json();

    const admin = await db.prepare('SELECT * FROM admins WHERE email = ?').bind(email).first();
    if (!admin) {
      return json({ error: 'Invalid email or password' }, 401);
    }

    const msgBuffer = new TextEncoder().encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const passwordHash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    if (passwordHash !== admin.password_hash) {
      return json({ error: 'Invalid email or password' }, 401);
    }

    const token = crypto.randomUUID();
    await db.prepare('INSERT INTO sessions (token, admin_id) VALUES (?, ?)').bind(token, admin.id).run();

    return json({
      token,
      admin: { id: admin.id, email: admin.email, name: admin.name }
    });
  } catch (err: any) {
    return json({ error: err.message }, 500);
  }
}

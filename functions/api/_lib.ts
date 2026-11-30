export async function getDB(db: any) {
  if (!db) throw new Error('D1 database binding DB is not available');

  await db.exec(`
    CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      company_name TEXT,
      tagline TEXT,
      hero_headline TEXT,
      hero_description TEXT,
      hero_image TEXT,
      about_intro TEXT,
      about_history TEXT,
      mission TEXT,
      vision TEXT,
      phone TEXT,
      whatsapp TEXT,
      email TEXT,
      address TEXT,
      instagram TEXT,
      facebook TEXT,
      twitter TEXT,
      linkedin TEXT,
      stat_volume TEXT,
      stat_estates TEXT,
      stat_satisfaction TEXT,
      stat_years TEXT,
      footer_info TEXT
    );

    CREATE TABLE IF NOT EXISTS admins (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE,
      password_hash TEXT,
      name TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS properties (
      id TEXT PRIMARY KEY,
      title TEXT,
      slug TEXT,
      description TEXT,
      price REAL,
      property_type TEXT,
      category TEXT,
      location TEXT,
      address TEXT,
      bedrooms INTEGER,
      bathrooms INTEGER,
      built_up_area REAL,
      land_area REAL,
      status TEXT,
      is_featured INTEGER,
      images TEXT,
      floor_plans TEXT,
      amenities TEXT,
      video_url TEXT,
      agent_name TEXT,
      agent_phone TEXT,
      agent_email TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id TEXT PRIMARY KEY,
      property_id TEXT,
      name TEXT,
      email TEXT,
      phone TEXT,
      subject TEXT,
      message TEXT,
      status TEXT,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      admin_id TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id TEXT PRIMARY KEY,
      client_name TEXT,
      role TEXT,
      comment TEXT,
      rating INTEGER,
      avatar_url TEXT
    );

    CREATE TABLE IF NOT EXISTS team (
      id TEXT PRIMARY KEY,
      name TEXT,
      role TEXT,
      email TEXT,
      phone TEXT,
      bio TEXT,
      photo_url TEXT
    );
  `);

  const settingsCount = await db.prepare('SELECT COUNT(*) as count FROM settings').first();
  if (!settingsCount || settingsCount.count === 0) {
    await db.prepare(`
      INSERT INTO settings (
        id, company_name, tagline, hero_headline, hero_description, hero_image,
        about_intro, about_history, mission, vision, phone, whatsapp, email, address,
        stat_volume, stat_estates, stat_satisfaction, stat_years, footer_info
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      1,
      'Aurelia Residences & Estates',
      'Exquisite Indian Luxury Properties & Estates',
      'Discover Extraordinary Luxury Living Across India',
      'Representing India’s most prestigious residential and commercial estates with unparalleled elegance, discretion, and expertise.',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000',
      'Aurelia Residences & Estates is India’s premier luxury real estate firm specializing in exceptional architectural villas, iconic penthouses, and high-yield commercial investments.',
      'Founded in 2012 by a syndicate of luxury property advisors, Aurelia has grown into an elite nationwide real estate powerhouse with transactions exceeding ₹2,500 Crores.',
      'To deliver uncompromising excellence, curated exclusivity, and elite representation to elite buyers and sellers across India.',
      'To redefine Indian luxury real estate advisory through bespoke technology, utmost discretion, and timeless integrity.',
      '+91 98765 43210',
      '+919876543210',
      'concierge@aurelia-estates.in',
      'Penthouse Suite 42, UB City, Vittal Mallya Road, Bangalore, Karnataka 560001',
      '$4.8B+',
      '1,450+',
      '99.4%',
      '15+',
      'Aurelia Residences & Estates is a registered luxury real estate brokerage in India. All rights reserved.'
    ).run();
  }

  const adminCount = await db.prepare('SELECT COUNT(*) as count FROM admins').first();
  if (!adminCount || adminCount.count === 0) {
    // admin123 sha256 hash: 240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9
    await db.prepare('INSERT INTO admins (id, email, password_hash, name) VALUES (?, ?, ?, ?)').bind(
      'admin-uuid-1',
      'admin@aurelia.com',
      '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9',
      'Aurelia Managing Director'
    ).run();
  }

  const propCount = await db.prepare('SELECT COUNT(*) as count FROM properties').first();
  if (!propCount || propCount.count === 0) {
    const defaultProps = [
      {
        id: 'prop-1',
        title: 'The Malabar Hill Sea-Facing Penthouse',
        slug: 'malabar-hill-sea-facing-penthouse',
        description: 'An ultra-luxurious duplex penthouse on Ridge Road, Malabar Hill, Mumbai. Offers breathtaking 180-degree Arabian Sea views, private infinity plunge pool, Italian marble flooring, and private elevator access.',
        price: 185000000,
        property_type: 'Buy',
        category: 'Apartment',
        location: 'Mumbai, Maharashtra',
        address: 'Ridge Road, Malabar Hill, Mumbai, MH 400006',
        bedrooms: 5,
        bathrooms: 6,
        built_up_area: 6200,
        land_area: 0,
        status: 'Active',
        is_featured: 1,
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200',
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200'
        ]),
        floor_plans: JSON.stringify(['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800']),
        amenities: JSON.stringify(['Sea View', 'Private Plunge Pool', 'Private Elevator', 'Valet Parking', 'Concierge Service', 'Smart Home Security']),
        video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        agent_name: 'Vikramaditya Rao',
        agent_phone: '+91 98200 11223',
        agent_email: 'vikram@aurelia-estates.in'
      },
      {
        id: 'prop-2',
        title: 'Lavelle Road Colonial Heritage Villa',
        slug: 'lavelle-road-colonial-heritage-villa',
        description: 'A magnificent restored heritage bungalow on prime Lavelle Road, Bangalore. Features lush tropical gardens, teakwood staircases, modern high-security smart automation, and private parking for 6 luxury vehicles.',
        price: 145000000,
        property_type: 'Buy',
        category: 'Villa',
        location: 'Bangalore, Karnataka',
        address: 'Lavelle Road, Ashok Nagar, Bangalore, KA 560001',
        bedrooms: 6,
        bathrooms: 7,
        built_up_area: 8500,
        land_area: 12000,
        status: 'Active',
        is_featured: 1,
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=1200',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200'
        ]),
        floor_plans: JSON.stringify(['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800']),
        amenities: JSON.stringify(['Private Garden', 'Heritage Architecture', '6-Car Garage', 'Wine Cellar', 'Modular Kitchen', 'Power Backup']),
        video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        agent_name: 'Ananya Sharma',
        agent_phone: '+91 98450 99887',
        agent_email: 'ananya@aurelia-estates.in'
      }
    ];

    const stmt = db.prepare(`
      INSERT INTO properties (
        id, title, slug, description, price, property_type, category, location, address,
        bedrooms, bathrooms, built_up_area, land_area, status, is_featured, images, floor_plans,
        amenities, video_url, agent_name, agent_phone, agent_email
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const p of defaultProps) {
      await stmt.bind(
        p.id, p.title, p.slug, p.description, p.price, p.property_type, p.category,
        p.location, p.address, p.bedrooms, p.bathrooms, p.built_up_area, p.land_area,
        p.status, p.is_featured, p.images, p.floor_plans, p.amenities,
        p.video_url, p.agent_name, p.agent_phone, p.agent_email
      ).run();
    }
  }

  const testCount = await db.prepare('SELECT COUNT(*) as count FROM testimonials').first();
  if (!testCount || testCount.count === 0) {
    await db.prepare('INSERT INTO testimonials (id, client_name, role, comment, rating, avatar_url) VALUES (?, ?, ?, ?, ?, ?)').bind(
      't-1', 'Rajesh Wadhwa', 'Managing Director, Mumbai', 'Aurelia handled the acquisition of our Malabar Hill penthouse with absolute discretion and world-class professionalism.', 5, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
    ).run();
  }

  const teamCount = await db.prepare('SELECT COUNT(*) as count FROM team').first();
  if (!teamCount || teamCount.count === 0) {
    await db.prepare('INSERT INTO team (id, name, role, email, phone, bio, photo_url) VALUES (?, ?, ?, ?, ?, ?, ?)').bind(
      'team-1', 'Vikramaditya Rao', 'Senior Partner & Private Client Director', 'vikram@aurelia-estates.in', '+91 98200 11223', 'Over 18 years advising ultra-high-net-worth families across Mumbai and London.', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400'
    ).run();
  }

  return db;
}

export function json(data: any, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}

export async function verifyAuth(request: Request, db: any) {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader) return null;
  const token = authHeader.replace('Bearer ', '').trim();
  if (!token) return null;

  const session = await db.prepare('SELECT * FROM sessions WHERE token = ?').bind(token).first();
  if (!session) return null;

  const admin = await db.prepare('SELECT id, email, name FROM admins WHERE id = ?').bind(session.admin_id).first();
  return admin || null;
}

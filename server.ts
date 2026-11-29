import express from 'express';
import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const JWT_SECRET = process.env.JWT_SECRET || 'aurelia-luxury-secret-key-9988';

const dbPath = path.resolve(__dirname, 'aurelia.db');
const db = new Database(dbPath);

// Initialize database schema
db.exec(`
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
    price REAL, /* in INR */
    property_type TEXT, /* Buy / Rent */
    category TEXT, /* Apartment / Villa / Independent House / Plot / Office */
    location TEXT,
    address TEXT,
    bedrooms INTEGER,
    bathrooms INTEGER,
    built_up_area REAL, /* sq ft */
    land_area REAL, /* sq ft */
    status TEXT, /* Active / Sold / Rented / Draft */
    is_featured BOOLEAN,
    images TEXT, /* JSON array of strings */
    floor_plans TEXT, /* JSON array of strings */
    amenities TEXT, /* JSON array of strings */
    video_url TEXT, /* Video upload / URL */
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
    status TEXT, /* New / Contacted / Interested / Closed */
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(property_id) REFERENCES properties(id) ON DELETE SET NULL
  );
`);

// Add video_url and social media/stats columns if missing in older DB
try {
  db.exec(`ALTER TABLE properties ADD COLUMN video_url TEXT;`);
} catch {}
try {
  db.exec(`ALTER TABLE settings ADD COLUMN instagram TEXT;`);
  db.exec(`ALTER TABLE settings ADD COLUMN facebook TEXT;`);
  db.exec(`ALTER TABLE settings ADD COLUMN twitter TEXT;`);
  db.exec(`ALTER TABLE settings ADD COLUMN linkedin TEXT;`);
  db.exec(`ALTER TABLE settings ADD COLUMN stat_volume TEXT;`);
  db.exec(`ALTER TABLE settings ADD COLUMN stat_estates TEXT;`);
  db.exec(`ALTER TABLE settings ADD COLUMN stat_satisfaction TEXT;`);
  db.exec(`ALTER TABLE settings ADD COLUMN stat_years TEXT;`);
} catch {}

// Seed default settings if empty
const settingsCount = db.prepare('SELECT COUNT(*) as count FROM settings').get() as { count: number };
if (settingsCount.count === 0) {
  db.prepare(`
    INSERT INTO settings (
      id, company_name, tagline, hero_headline, hero_description, hero_image,
      about_intro, about_history, mission, vision, phone, whatsapp, email, address,
      stat_volume, stat_estates, stat_satisfaction, stat_years, footer_info
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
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
  );
}

// Seed default admin if empty
const adminCount = db.prepare('SELECT COUNT(*) as count FROM admins').get() as { count: number };
if (adminCount.count === 0) {
  const salt = bcrypt.genSaltSync(10);
  const hash = bcrypt.hashSync('admin123', salt);
  db.prepare('INSERT INTO admins (id, email, password_hash, name) VALUES (?, ?, ?, ?)').run(
    uuidv4(),
    'admin@aurelia.com',
    hash,
    'Aurelia Managing Director'
  );
}

// Seed Indian luxury properties if empty
const propCount = db.prepare('SELECT COUNT(*) as count FROM properties').get() as { count: number };
if (propCount.count === 0) {
  const properties = [
    {
      id: uuidv4(),
      title: 'The Malabar Hill Sea-Facing Penthouse',
      slug: 'malabar-hill-sea-facing-penthouse',
      description: 'An ultra-luxurious duplex penthouse on Ridge Road, Malabar Hill, Mumbai. Offers breathtaking 180-degree Arabian Sea views, private infinity plunge pool, Italian marble flooring, and private elevator access.',
      price: 185000000, // ₹18.5 Cr
      property_type: 'Buy',
      category: 'Apartment',
      location: 'Mumbai, Maharashtra',
      address: 'Ridge Road, Malabar Hill, Mumbai, MH 400006',
      bedrooms: 5,
      bathrooms: 6,
      built_up_area: 6200,
      land_area: 0,
      status: 'Active',
      is_featured: true,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200'
      ]),
      floor_plans: JSON.stringify([
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800'
      ]),
      amenities: JSON.stringify(['Sea View', 'Private Plunge Pool', 'Private Elevator', 'Valet Parking', 'Concierge Service', 'Smart Home Security']),
      video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      agent_name: 'Vikramaditya Rao',
      agent_phone: '+91 98200 11223',
      agent_email: 'vikram@aurelia-estates.in'
    },
    {
      id: uuidv4(),
      title: 'Lavelle Road Colonial Heritage Villa',
      slug: 'lavelle-road-colonial-heritage-villa',
      description: 'A magnificent restored heritage bungalow on prime Lavelle Road, Bangalore. Features lush tropical gardens, teakwood staircases, modern high-security smart automation, and private parking for 6 luxury vehicles.',
      price: 145000000, // ₹14.5 Cr
      property_type: 'Buy',
      category: 'Villa',
      location: 'Bangalore, Karnataka',
      address: 'Lavelle Road, Ashok Nagar, Bangalore, KA 560001',
      bedrooms: 6,
      bathrooms: 7,
      built_up_area: 8500,
      land_area: 12000,
      status: 'Active',
      is_featured: true,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200'
      ]),
      floor_plans: JSON.stringify([
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800'
      ]),
      amenities: JSON.stringify(['Private Garden', 'Heritage Architecture', '6-Car Garage', 'Wine Cellar', 'Modular Kitchen', 'Power Backup']),
      video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      agent_name: 'Ananya Sharma',
      agent_phone: '+91 98450 99887',
      agent_email: 'ananya@aurelia-estates.in'
    },
    {
      id: uuidv4(),
      title: 'Golf Links Ultra-Luxury Mansion',
      slug: 'golf-links-ultra-luxury-mansion',
      description: 'An architectural masterpiece located in the elite Lutyens Delhi zone of Golf Links, New Delhi. Backing directly onto lush green parks with top-tier security, elevator, temperature-controlled indoor pool, and Italian marble finishes.',
      price: 280000000, // ₹28 Cr
      property_type: 'Buy',
      category: 'Independent House',
      location: 'New Delhi, Delhi NCR',
      address: 'Golf Links, New Delhi, DL 110003',
      bedrooms: 7,
      bathrooms: 8,
      built_up_area: 9800,
      land_area: 10880,
      status: 'Active',
      is_featured: true,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200'
      ]),
      floor_plans: JSON.stringify([
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800'
      ]),
      amenities: JSON.stringify(['Park Facing', 'Indoor Pool', 'Private Elevator', 'Bulletproof Glazing', 'Staff Quarters', 'Solar Power']),
      video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      agent_name: 'Vikramaditya Rao',
      agent_phone: '+91 98200 11223',
      agent_email: 'vikram@aurelia-estates.in'
    },
    {
      id: uuidv4(),
      title: 'Jubilee Hills Presidential Villa',
      slug: 'jubilee-hills-presidential-villa',
      description: 'A contemporary glass-and-steel architectural villa in Road No. 36, Jubilee Hills, Hyderabad. Features home theatre, rooftop infinity pool, private gym, and high-speed elevator.',
      price: 95000000, // ₹9.5 Cr
      property_type: 'Buy',
      category: 'Villa',
      location: 'Hyderabad, Telangana',
      address: 'Road No. 36, Jubilee Hills, Hyderabad, TS 500033',
      bedrooms: 5,
      bathrooms: 6,
      built_up_area: 7500,
      land_area: 8000,
      status: 'Active',
      is_featured: false,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200'
      ]),
      floor_plans: JSON.stringify([
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800'
      ]),
      amenities: JSON.stringify(['Rooftop Pool', 'Home Theatre', 'Private Gym', 'Smart Automation']),
      video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      agent_name: 'Ananya Sharma',
      agent_phone: '+91 98450 99887',
      agent_email: 'ananya@aurelia-estates.in'
    },
    {
      id: uuidv4(),
      title: 'Assagao Tropical Designer Villa',
      slug: 'assagao-tropical-designer-villa',
      description: 'A serene Balinese-inspired luxury designer villa in Assagao, North Goa. Surrounded by lush paddy fields and coconut groves with turquoise lap pool and double-height living pavilion.',
      price: 125000000, // ₹12.5 Cr
      property_type: 'Buy',
      category: 'Villa',
      location: 'Goa',
      address: 'Assagao, Bardez, North Goa, GA 403507',
      bedrooms: 4,
      bathrooms: 5,
      built_up_area: 5200,
      land_area: 14000,
      status: 'Active',
      is_featured: true,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&q=80&w=1200'
      ]),
      floor_plans: JSON.stringify([
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800'
      ]),
      amenities: JSON.stringify(['Lap Pool', 'Tropical Garden', 'Paddy Field View', 'Fully Furnished', 'Generator Backup']),
      video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      agent_name: 'Vikramaditya Rao',
      agent_phone: '+91 98200 11223',
      agent_email: 'vikram@aurelia-estates.in'
    },
    {
      id: uuidv4(),
      title: 'Bandra Kurla Complex Grade-A Office Suite',
      slug: 'bkc-grade-a-office-suite',
      description: 'A fully fitted corporate headquarters floor in the financial hub of Bandra Kurla Complex (BKC), Mumbai. Premium glass cabins, executive boardrooms, cafeteria, and 24/7 security.',
      price: 450000, // ₹4.5 Lakhs / mo
      property_type: 'Rent',
      category: 'Office',
      location: 'Mumbai, Maharashtra',
      address: 'G Block, BKC, Bandra East, Mumbai, MH 400051',
      bedrooms: 0,
      bathrooms: 4,
      built_up_area: 5500,
      land_area: 0,
      status: 'Active',
      is_featured: false,
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200'
      ]),
      floor_plans: JSON.stringify([
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800'
      ]),
      amenities: JSON.stringify(['Central AC', 'High-Speed Elevators', 'Basement Parking', 'Cafeteria', 'Fire Safety']),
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

  for (const p of properties) {
    stmt.run(
      p.id, p.title, p.slug, p.description, p.price, p.property_type, p.category,
      p.location, p.address, p.bedrooms, p.bathrooms, p.built_up_area, p.land_area,
      p.status, p.is_featured ? 1 : 0, p.images, p.floor_plans, p.amenities,
      p.video_url, p.agent_name, p.agent_phone, p.agent_email
    );
  }
}

// Express App setup
const app = express();
app.use(express.json());

// Auth Middleware
const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access token required' });

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token' });
    req.user = user;
    next();
  });
};

// --- API ROUTES ---

// Settings
app.get('/api/settings', (req, res) => {
  const settings = db.prepare('SELECT * FROM settings WHERE id = 1').get();
  res.json(settings);
});

app.put('/api/settings', authenticateToken, (req, res) => {
  const {
    company_name, tagline, hero_headline, hero_description, hero_image,
    about_intro, about_history, mission, vision, phone, whatsapp, email,
    address, instagram, facebook, twitter, linkedin, stat_volume, stat_estates, stat_satisfaction, stat_years, footer_info
  } = req.body;

  db.prepare(`
    UPDATE settings SET
      company_name = ?, tagline = ?, hero_headline = ?, hero_description = ?, hero_image = ?,
      about_intro = ?, about_history = ?, mission = ?, vision = ?, phone = ?, whatsapp = ?,
      email = ?, address = ?, instagram = ?, facebook = ?, twitter = ?, linkedin = ?,
      stat_volume = ?, stat_estates = ?, stat_satisfaction = ?, stat_years = ?, footer_info = ?
    WHERE id = 1
  `).run(
    company_name, tagline, hero_headline, hero_description, hero_image,
    about_intro, about_history, mission, vision, phone, whatsapp, email,
    address, instagram, facebook, twitter, linkedin, stat_volume, stat_estates, stat_satisfaction, stat_years, footer_info
  );

  res.json({ success: true, message: 'Settings updated successfully' });
});

// Admin Auth
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const admin = db.prepare('SELECT * FROM admins WHERE email = ?').get(email) as any;
  if (!admin || !bcrypt.compareSync(password, admin.password_hash)) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const token = jwt.sign({ id: admin.id, email: admin.email, name: admin.name }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, admin: { id: admin.id, email: admin.email, name: admin.name } });
});

app.get('/api/auth/verify', authenticateToken, (req: any, res) => {
  res.json({ valid: true, admin: req.user });
});

app.put('/api/auth/password', authenticateToken, (req: any, res) => {
  const { currentPassword, newPassword } = req.body;
  const admin = db.prepare('SELECT * FROM admins WHERE id = ?').get(req.user.id) as any;
  if (!admin || !bcrypt.compareSync(currentPassword, admin.password_hash)) {
    return res.status(400).json({ error: 'Current password is incorrect' });
  }

  const salt = bcrypt.genSaltSync(10);
  const hash = bcrypt.hashSync(newPassword, salt);
  db.prepare('UPDATE admins SET password_hash = ? WHERE id = ?').run(hash, req.user.id);
  res.json({ success: true, message: 'Password updated successfully' });
});

// Properties
app.get('/api/properties', (req, res) => {
  const { search, type, category, location, minPrice, maxPrice, bedrooms, bathrooms, status, featured } = req.query;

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

  const props = db.prepare(query).all(...params);
  const parsed = props.map((p: any) => ({
    ...p,
    images: JSON.parse(p.images || '[]'),
    floor_plans: JSON.parse(p.floor_plans || '[]'),
    amenities: JSON.parse(p.amenities || '[]'),
    is_featured: Boolean(p.is_featured)
  }));

  res.json(parsed);
});

app.get('/api/properties/:id', (req, res) => {
  const p = db.prepare('SELECT * FROM properties WHERE id = ? OR slug = ?').get(req.params.id, req.params.id) as any;
  if (!p) return res.status(404).json({ error: 'Property not found' });

  p.images = JSON.parse(p.images || '[]');
  p.floor_plans = JSON.parse(p.floor_plans || '[]');
  p.amenities = JSON.parse(p.amenities || '[]');
  p.is_featured = Boolean(p.is_featured);

  res.json(p);
});

app.post('/api/properties', authenticateToken, (req, res) => {
  const {
    title, description, price, property_type, category, location, address,
    bedrooms, bathrooms, built_up_area, land_area, status, is_featured,
    images, floor_plans, amenities, video_url, agent_name, agent_phone, agent_email
  } = req.body;

  const id = uuidv4();
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  db.prepare(`
    INSERT INTO properties (
      id, title, slug, description, price, property_type, category, location, address,
      bedrooms, bathrooms, built_up_area, land_area, status, is_featured, images, floor_plans,
      amenities, video_url, agent_name, agent_phone, agent_email
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id, title, slug, description, price, property_type, category, location, address,
    bedrooms, bathrooms, built_up_area, land_area, status || 'Active', is_featured ? 1 : 0,
    JSON.stringify(images || []), JSON.stringify(floor_plans || []), JSON.stringify(amenities || []),
    video_url || '', agent_name || 'Vikramaditya Rao', agent_phone || '+91 98200 11223', agent_email || 'vikram@aurelia-estates.in'
  );

  res.status(201).json({ success: true, id, slug });
});

app.put('/api/properties/:id', authenticateToken, (req, res) => {
  const {
    title, description, price, property_type, category, location, address,
    bedrooms, bathrooms, built_up_area, land_area, status, is_featured,
    images, floor_plans, amenities, video_url, agent_name, agent_phone, agent_email
  } = req.body;

  const slug = title ? title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : undefined;

  db.prepare(`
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
  `).run(
    title, slug, description, price, property_type, category, location, address,
    bedrooms, bathrooms, built_up_area, land_area, status, is_featured !== undefined ? (is_featured ? 1 : 0) : undefined,
    images ? JSON.stringify(images) : undefined,
    floor_plans ? JSON.stringify(floor_plans) : undefined,
    amenities ? JSON.stringify(amenities) : undefined,
    video_url, agent_name, agent_phone, agent_email,
    req.params.id
  );

  res.json({ success: true, message: 'Property updated successfully' });
});

app.delete('/api/properties/:id', authenticateToken, (req, res) => {
  db.prepare('DELETE FROM properties WHERE id = ?').run(req.params.id);
  res.json({ success: true, message: 'Property deleted successfully' });
});

// Enquiries
app.get('/api/enquiries', authenticateToken, (req, res) => {
  const enquiries = db.prepare(`
    SELECT e.*, p.title as property_title 
    FROM enquiries e 
    LEFT JOIN properties p ON e.property_id = p.id 
    ORDER BY e.created_at DESC
  `).all();
  res.json(enquiries);
});

app.post('/api/enquiries', (req, res) => {
  const { property_id, name, email, phone, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required' });
  }

  const id = uuidv4();
  db.prepare(`
    INSERT INTO enquiries (id, property_id, name, email, phone, subject, message, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, 'New')
  `).run(id, property_id || null, name, email, phone || '', subject || 'General Enquiry', message);

  res.status(201).json({ success: true, id, message: 'Enquiry submitted successfully' });
});

app.put('/api/enquiries/:id', authenticateToken, (req, res) => {
  const { status, notes } = req.body;
  db.prepare(`
    UPDATE enquiries SET 
      status = COALESCE(?, status),
      notes = COALESCE(?, notes)
    WHERE id = ?
  `).run(status, notes, req.params.id);

  res.json({ success: true, message: 'Enquiry updated successfully' });
});

app.delete('/api/enquiries/:id', authenticateToken, (req, res) => {
  db.prepare('DELETE FROM enquiries WHERE id = ?').run(req.params.id);
  res.json({ success: true, message: 'Enquiry deleted successfully' });
});

// Dashboard Stats
app.get('/api/admin/stats', authenticateToken, (req, res) => {
  const totalProperties = (db.prepare('SELECT COUNT(*) as c FROM properties').get() as any).c;
  const activeListings = (db.prepare('SELECT COUNT(*) as c FROM properties WHERE status = \'Active\'').get() as any).c;
  const soldProperties = (db.prepare('SELECT COUNT(*) as c FROM properties WHERE status = \'Sold\'').get() as any).c;
  const rentedProperties = (db.prepare('SELECT COUNT(*) as c FROM properties WHERE status = \'Rented\'').get() as any).c;
  const draftProperties = (db.prepare('SELECT COUNT(*) as c FROM properties WHERE status = \'Draft\'').get() as any).c;
  const totalEnquiries = (db.prepare('SELECT COUNT(*) as c FROM enquiries').get() as any).c;
  const newEnquiries = (db.prepare('SELECT COUNT(*) as c FROM enquiries WHERE status = \'New\'').get() as any).c;

  res.json({
    totalProperties,
    activeListings,
    soldProperties,
    rentedProperties,
    draftProperties,
    totalEnquiries,
    newEnquiries
  });
});

// Setup Vite middleware in development
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  const PORT = 3000;
  const server = app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Aurelia Real Estate Server running on port ${PORT}`);
  });

  server.on('error', (err: any) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use.`);
    } else {
      console.error('Server error:', err);
    }
  });
}

startServer();

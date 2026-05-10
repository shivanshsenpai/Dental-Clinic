import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'clinic.db');
const db = new Database(dbPath);

// Enable WAL mode for better concurrent performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

/* ── Schema ─────────────────────────────────────────────────── */

db.exec(`
  CREATE TABLE IF NOT EXISTS doctors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    title TEXT NOT NULL,
    specialization TEXT DEFAULT '',
    degree TEXT DEFAULT '',
    experience TEXT DEFAULT '',
    bio TEXT DEFAULT '',
    avatar_initials TEXT DEFAULT '',
    is_active INTEGER DEFAULT 1,
    sort_order INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    description TEXT DEFAULT '',
    icon_name TEXT DEFAULT 'Stethoscope',
    color TEXT DEFAULT 'primary',
    price TEXT DEFAULT '',
    duration_mins INTEGER DEFAULT 30,
    is_active INTEGER DEFAULT 1,
    sort_order INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_id TEXT UNIQUE NOT NULL,
    patient_name TEXT NOT NULL,
    patient_phone TEXT NOT NULL,
    patient_email TEXT NOT NULL,
    service_id INTEGER,
    service_name TEXT DEFAULT '',
    doctor_id INTEGER,
    doctor_name TEXT DEFAULT '',
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    message TEXT DEFAULT '',
    status TEXT DEFAULT 'pending' CHECK(status IN ('pending','confirmed','cancelled','completed')),
    created_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (service_id) REFERENCES services(id),
    FOREIGN KEY (doctor_id) REFERENCES doctors(id)
  );

  CREATE TABLE IF NOT EXISTS contact_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT DEFAULT '',
    subject TEXT DEFAULT '',
    message TEXT NOT NULL,
    is_read INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
  );
`);

/* ── Seed Default Data ───────────────────────────────────────── */

const doctorCount = db.prepare('SELECT COUNT(*) as count FROM doctors').get();
if (doctorCount.count === 0) {
  const insertDoctor = db.prepare(`
    INSERT INTO doctors (name, title, specialization, degree, experience, bio, avatar_initials, sort_order)
    VALUES (@name, @title, @specialization, @degree, @experience, @bio, @avatar_initials, @sort_order)
  `);

  const seedDoctors = [
    {
      name: 'Dr. Aisha Kapoor',
      title: 'Lead Dentist & Founder',
      specialization: 'Prosthodontics',
      degree: 'BDS, MDS (Prosthodontics)',
      experience: '15+ Years Experience',
      bio: 'Dr. Aisha Kapoor founded SmileCare Dental with a vision to make world-class dental care accessible and comfortable for everyone. With over 15 years of experience and 8,000+ successful procedures, she combines cutting-edge technology with a warm, patient-first approach.',
      avatar_initials: 'AK',
      sort_order: 1,
    },
    {
      name: 'Dr. Rohan Gupta',
      title: 'Orthodontist',
      specialization: 'Orthodontics',
      degree: 'BDS, MDS (Orthodontics)',
      experience: '10+ Years Experience',
      bio: 'Specialist in braces and aligners with expertise in Invisalign treatments.',
      avatar_initials: 'RG',
      sort_order: 2,
    },
    {
      name: 'Dr. Neha Desai',
      title: 'Pediatric Dentist',
      specialization: 'Pediatric Dentistry',
      degree: 'BDS, MDS (Pediatric)',
      experience: '8+ Years Experience',
      bio: 'Gentle and fun approach to children\'s dental care in a kid-friendly environment.',
      avatar_initials: 'ND',
      sort_order: 3,
    },
    {
      name: 'Dr. Kiran Joshi',
      title: 'Endodontist',
      specialization: 'Endodontics',
      degree: 'BDS, MDS (Endodontics)',
      experience: '12+ Years Experience',
      bio: 'Expert in root canal therapy with advanced pain-free techniques.',
      avatar_initials: 'KJ',
      sort_order: 4,
    },
  ];

  const insertMany = db.transaction((doctors) => {
    for (const doc of doctors) insertDoctor.run(doc);
  });
  insertMany(seedDoctors);
  console.log('✅ Seeded 4 doctors');
}

const serviceCount = db.prepare('SELECT COUNT(*) as count FROM services').get();
if (serviceCount.count === 0) {
  const insertService = db.prepare(`
    INSERT INTO services (slug, title, description, icon_name, color, price, duration_mins, sort_order)
    VALUES (@slug, @title, @description, @icon_name, @color, @price, @duration_mins, @sort_order)
  `);

  const seedServices = [
    { slug: 'teeth-cleaning', title: 'Teeth Cleaning', description: 'Professional deep cleaning to remove plaque, tartar, and stains for a brighter, healthier smile.', icon_name: 'Sparkles', color: 'primary', price: '₹1,500', duration_mins: 45, sort_order: 1 },
    { slug: 'teeth-whitening', title: 'Teeth Whitening', description: 'Advanced whitening treatments that deliver dramatic results in just one visit.', icon_name: 'Paintbrush', color: 'primary', price: '₹5,000', duration_mins: 60, sort_order: 2 },
    { slug: 'root-canal', title: 'Root Canal', description: 'Pain-free root canal therapy using the latest techniques and sedation options.', icon_name: 'Wrench', color: 'primary', price: '₹8,000', duration_mins: 90, sort_order: 3 },
    { slug: 'dental-implants', title: 'Dental Implants', description: 'Permanent tooth replacement with natural-looking implants that last a lifetime.', icon_name: 'ShieldCheck', color: 'primary', price: '₹25,000', duration_mins: 120, sort_order: 4 },
    { slug: 'braces-invisalign', title: 'Braces / Invisalign', description: 'Traditional braces and clear aligners for perfectly straightened teeth at any age.', icon_name: 'SmilePlus', color: 'primary', price: '₹40,000', duration_mins: 60, sort_order: 5 },
    { slug: 'veneers', title: 'Veneers', description: 'Custom porcelain veneers for a flawless, celebrity-worthy smile transformation.', icon_name: 'Crown', color: 'primary', price: '₹15,000', duration_mins: 60, sort_order: 6 },
    { slug: 'emergency-care', title: 'Emergency Care', description: 'Same-day emergency appointments for toothaches, fractures, and urgent dental needs.', icon_name: 'AlertTriangle', color: 'emergency', price: 'Varies', duration_mins: 30, sort_order: 7 },
    { slug: 'kids-dentistry', title: 'Kids Dentistry', description: 'Gentle, fun pediatric dental care in a kid-friendly environment your child will love.', icon_name: 'Baby', color: 'primary', price: '₹1,000', duration_mins: 30, sort_order: 8 },
  ];

  const insertMany = db.transaction((services) => {
    for (const svc of services) insertService.run(svc);
  });
  insertMany(seedServices);
  console.log('✅ Seeded 8 services');
}

export default db;

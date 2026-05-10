import { Router } from 'express';
import db from '../db.js';

const router = Router();

/* ── Public ──────────────────────────────────────────────────── */

// GET /api/doctors — list all active doctors
router.get('/api/doctors', (req, res) => {
  const doctors = db.prepare(
    'SELECT * FROM doctors WHERE is_active = 1 ORDER BY sort_order ASC'
  ).all();
  res.json(doctors);
});

// GET /api/doctors/:id — single doctor
router.get('/api/doctors/:id', (req, res) => {
  const doctor = db.prepare('SELECT * FROM doctors WHERE id = ?').get(req.params.id);
  if (!doctor) return res.status(404).json({ error: 'Doctor not found' });
  res.json(doctor);
});

/* ── Admin ───────────────────────────────────────────────────── */

// POST /api/admin/doctors — create doctor
router.post('/api/admin/doctors', (req, res) => {
  const { name, title, specialization, degree, experience, bio, avatar_initials } = req.body;

  if (!name || !title) {
    return res.status(400).json({ error: 'Name and title are required' });
  }

  const maxOrder = db.prepare('SELECT MAX(sort_order) as max FROM doctors').get();
  const sort_order = (maxOrder.max || 0) + 1;

  const result = db.prepare(`
    INSERT INTO doctors (name, title, specialization, degree, experience, bio, avatar_initials, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    name, title,
    specialization || '', degree || '', experience || '', bio || '',
    avatar_initials || name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2),
    sort_order
  );

  const doctor = db.prepare('SELECT * FROM doctors WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(doctor);
});

// PUT /api/admin/doctors/:id — update doctor
router.put('/api/admin/doctors/:id', (req, res) => {
  const existing = db.prepare('SELECT * FROM doctors WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Doctor not found' });

  const { name, title, specialization, degree, experience, bio, avatar_initials, is_active, sort_order } = req.body;

  db.prepare(`
    UPDATE doctors SET
      name = ?, title = ?, specialization = ?, degree = ?,
      experience = ?, bio = ?, avatar_initials = ?, is_active = ?, sort_order = ?
    WHERE id = ?
  `).run(
    name ?? existing.name,
    title ?? existing.title,
    specialization ?? existing.specialization,
    degree ?? existing.degree,
    experience ?? existing.experience,
    bio ?? existing.bio,
    avatar_initials ?? existing.avatar_initials,
    is_active ?? existing.is_active,
    sort_order ?? existing.sort_order,
    req.params.id
  );

  const doctor = db.prepare('SELECT * FROM doctors WHERE id = ?').get(req.params.id);
  res.json(doctor);
});

// DELETE /api/admin/doctors/:id — soft-delete (set is_active = 0)
router.delete('/api/admin/doctors/:id', (req, res) => {
  const existing = db.prepare('SELECT * FROM doctors WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Doctor not found' });

  db.prepare('UPDATE doctors SET is_active = 0 WHERE id = ?').run(req.params.id);
  res.json({ success: true, message: 'Doctor deactivated' });
});

export default router;

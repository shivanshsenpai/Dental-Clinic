import { Router } from 'express';
import db from '../db.js';

const router = Router();

/* ── Public ──────────────────────────────────────────────────── */

// GET /api/services — list all active services
router.get('/api/services', (req, res) => {
  const services = db.prepare(
    'SELECT * FROM services WHERE is_active = 1 ORDER BY sort_order ASC'
  ).all();
  res.json(services);
});

// GET /api/services/:id — single service
router.get('/api/services/:id', (req, res) => {
  const service = db.prepare('SELECT * FROM services WHERE id = ?').get(req.params.id);
  if (!service) return res.status(404).json({ error: 'Service not found' });
  res.json(service);
});

/* ── Admin ───────────────────────────────────────────────────── */

// GET /api/admin/services — list ALL services (including inactive)
router.get('/api/admin/services', (req, res) => {
  const services = db.prepare('SELECT * FROM services ORDER BY sort_order ASC').all();
  res.json(services);
});

// POST /api/admin/services — create service
router.post('/api/admin/services', (req, res) => {
  const { title, description, icon_name, color, price, duration_mins } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const maxOrder = db.prepare('SELECT MAX(sort_order) as max FROM services').get();
  const sort_order = (maxOrder.max || 0) + 1;

  const result = db.prepare(`
    INSERT INTO services (slug, title, description, icon_name, color, price, duration_mins, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    slug, title,
    description || '', icon_name || 'Stethoscope', color || 'primary',
    price || '', duration_mins || 30, sort_order
  );

  const service = db.prepare('SELECT * FROM services WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(service);
});

// PUT /api/admin/services/:id — update service
router.put('/api/admin/services/:id', (req, res) => {
  const existing = db.prepare('SELECT * FROM services WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Service not found' });

  const { title, description, icon_name, color, price, duration_mins, is_active, sort_order } = req.body;
  const slug = title ? title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : existing.slug;

  db.prepare(`
    UPDATE services SET
      slug = ?, title = ?, description = ?, icon_name = ?,
      color = ?, price = ?, duration_mins = ?, is_active = ?, sort_order = ?
    WHERE id = ?
  `).run(
    slug,
    title ?? existing.title,
    description ?? existing.description,
    icon_name ?? existing.icon_name,
    color ?? existing.color,
    price ?? existing.price,
    duration_mins ?? existing.duration_mins,
    is_active ?? existing.is_active,
    sort_order ?? existing.sort_order,
    req.params.id
  );

  const service = db.prepare('SELECT * FROM services WHERE id = ?').get(req.params.id);
  res.json(service);
});

// DELETE /api/admin/services/:id — soft-delete
router.delete('/api/admin/services/:id', (req, res) => {
  const existing = db.prepare('SELECT * FROM services WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Service not found' });

  db.prepare('UPDATE services SET is_active = 0 WHERE id = ?').run(req.params.id);
  res.json({ success: true, message: 'Service deactivated' });
});

export default router;

import { Router } from 'express';
import db from '../db.js';

const router = Router();

// POST /api/contact — submit contact form
router.post('/api/contact', (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }
  db.prepare(
    'INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)'
  ).run(name, email, phone || '', subject || '', message);
  res.status(201).json({ success: true, message: "Thank you! We'll get back to you within 24 hours." });
});

// GET /api/admin/contacts
router.get('/api/admin/contacts', (req, res) => {
  const messages = db.prepare('SELECT * FROM contact_messages ORDER BY created_at DESC').all();
  res.json({ messages });
});

// PUT /api/admin/contacts/:id/read
router.put('/api/admin/contacts/:id/read', (req, res) => {
  const existing = db.prepare('SELECT * FROM contact_messages WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Not found' });
  db.prepare('UPDATE contact_messages SET is_read = ? WHERE id = ?').run(existing.is_read ? 0 : 1, req.params.id);
  res.json(db.prepare('SELECT * FROM contact_messages WHERE id = ?').get(req.params.id));
});

export default router;

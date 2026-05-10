import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../db.js';

const router = Router();

// All available time slots the clinic offers
const ALL_SLOTS = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM',
];

/* ── Public ──────────────────────────────────────────────────── */

// POST /api/appointments — create appointment (public booking form)
router.post('/api/appointments', (req, res) => {
  const { fullName, phone, email, service, doctorId, date, time, message } = req.body;

  // Validate required fields
  if (!fullName || !phone || !email || !service || !date || !time) {
    return res.status(400).json({ error: 'Please fill in all required fields.' });
  }

  // Validate email format
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  // Check if slot is already taken for this date+time+doctor
  const conflictQuery = doctorId
    ? 'SELECT id FROM appointments WHERE date = ? AND time = ? AND doctor_id = ? AND status != \'cancelled\''
    : 'SELECT id FROM appointments WHERE date = ? AND time = ? AND status != \'cancelled\'';
  const conflictParams = doctorId ? [date, time, doctorId] : [date, time];
  const conflict = db.prepare(conflictQuery).get(...conflictParams);

  if (conflict) {
    return res.status(409).json({ error: 'This time slot is already booked. Please choose another time.' });
  }

  // Look up service ID
  const svc = db.prepare('SELECT id, title FROM services WHERE title = ? OR slug = ?').get(service, service);

  // Look up doctor name
  let doctorName = '';
  if (doctorId) {
    const doc = db.prepare('SELECT name FROM doctors WHERE id = ?').get(doctorId);
    if (doc) doctorName = doc.name;
  }

  const bookingId = `SC-${uuidv4().split('-')[0].toUpperCase()}`;

  db.prepare(`
    INSERT INTO appointments (booking_id, patient_name, patient_phone, patient_email, service_id, service_name, doctor_id, doctor_name, date, time, message)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    bookingId, fullName, phone, email,
    svc ? svc.id : null, svc ? svc.title : service,
    doctorId || null, doctorName,
    date, time, message || ''
  );

  res.status(201).json({
    success: true,
    bookingId,
    message: 'Your appointment request has been received! Our team will confirm your booking within 15 minutes.',
    data: { fullName, phone, email, service: svc ? svc.title : service, date, time },
  });
});

// GET /api/slots?date=YYYY-MM-DD&doctorId=N — get available slots
router.get('/api/slots', (req, res) => {
  const { date, doctorId } = req.query;

  if (!date) {
    return res.status(400).json({ error: 'Date is required' });
  }

  // Find booked slots for this date (and optionally a specific doctor)
  let bookedQuery = 'SELECT time FROM appointments WHERE date = ? AND status != \'cancelled\'';
  const params = [date];

  if (doctorId) {
    bookedQuery += ' AND doctor_id = ?';
    params.push(doctorId);
  }

  const bookedSlots = db.prepare(bookedQuery).all(...params).map(r => r.time);

  // Filter out booked slots
  const available = ALL_SLOTS.filter(slot => !bookedSlots.includes(slot));

  res.json({ date, available, booked: bookedSlots });
});

/* ── Admin ───────────────────────────────────────────────────── */

// GET /api/admin/appointments — list all with optional filters
router.get('/api/admin/appointments', (req, res) => {
  const { status, date, doctorId, page = 1, limit = 50 } = req.query;

  let query = 'SELECT * FROM appointments WHERE 1=1';
  const params = [];

  if (status) {
    query += ' AND status = ?';
    params.push(status);
  }
  if (date) {
    query += ' AND date = ?';
    params.push(date);
  }
  if (doctorId) {
    query += ' AND doctor_id = ?';
    params.push(doctorId);
  }

  // Total count
  const countQuery = query.replace('SELECT *', 'SELECT COUNT(*) as total');
  const { total } = db.prepare(countQuery).get(...params);

  // Paginated results
  const offset = (page - 1) * limit;
  query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
  params.push(Number(limit), offset);

  const appointments = db.prepare(query).all(...params);

  res.json({
    appointments,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
    },
  });
});

// PUT /api/admin/appointments/:id/status — update status
router.put('/api/admin/appointments/:id/status', (req, res) => {
  const { status } = req.body;
  const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: `Status must be one of: ${validStatuses.join(', ')}` });
  }

  const existing = db.prepare('SELECT * FROM appointments WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Appointment not found' });

  db.prepare('UPDATE appointments SET status = ? WHERE id = ?').run(status, req.params.id);

  const updated = db.prepare('SELECT * FROM appointments WHERE id = ?').get(req.params.id);
  res.json(updated);
});

export default router;

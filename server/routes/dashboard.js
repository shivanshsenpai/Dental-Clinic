import { Router } from 'express';
import db from '../db.js';

const router = Router();

// GET /api/admin/dashboard — stats
router.get('/api/admin/dashboard', (req, res) => {
  const today = new Date().toISOString().split('T')[0];

  const totalAppointments = db.prepare('SELECT COUNT(*) as c FROM appointments').get().c;
  const todayAppointments = db.prepare('SELECT COUNT(*) as c FROM appointments WHERE date = ?').get(today).c;
  const pendingAppointments = db.prepare("SELECT COUNT(*) as c FROM appointments WHERE status = 'pending'").get().c;
  const activeDoctors = db.prepare('SELECT COUNT(*) as c FROM doctors WHERE is_active = 1').get().c;
  const activeServices = db.prepare('SELECT COUNT(*) as c FROM services WHERE is_active = 1').get().c;
  const unreadMessages = db.prepare('SELECT COUNT(*) as c FROM contact_messages WHERE is_read = 0').get().c;

  const recentAppointments = db.prepare(
    'SELECT * FROM appointments ORDER BY created_at DESC LIMIT 10'
  ).all();

  res.json({
    stats: { totalAppointments, todayAppointments, pendingAppointments, activeDoctors, activeServices, unreadMessages },
    recentAppointments,
  });
});

export default router;

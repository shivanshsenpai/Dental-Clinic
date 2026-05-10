import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import path from 'path';

// Import DB (auto-creates tables + seeds data)
import './db.js';

// Import routes
import doctorsRouter from './routes/doctors.js';
import servicesRouter from './routes/services.js';
import appointmentsRouter from './routes/appointments.js';
import contactRouter from './routes/contact.js';
import dashboardRouter from './routes/dashboard.js';
import bookingsSheetRouter from './routes/bookingsSheet.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

/* ── Middleware ───────────────────────────────────────────────── */

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://127.0.0.1:5173'],
  credentials: true,
}));

app.use(express.json());

/* ── API Routes ──────────────────────────────────────────────── */

app.use(doctorsRouter);
app.use(servicesRouter);
app.use(appointmentsRouter);
app.use(contactRouter);
app.use(dashboardRouter);
app.use(bookingsSheetRouter);

/* ── Health Check ────────────────────────────────────────────── */

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

/* ── Start ───────────────────────────────────────────────────── */

app.listen(PORT, () => {
  console.log('');
  console.log('🦷  SmileCare Dental Backend');
  console.log(`   Server running on http://localhost:${PORT}`);
  console.log(`   API docs: /api/health`);
  console.log('');
});

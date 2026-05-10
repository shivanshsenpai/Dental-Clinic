/**
 * Admin API helper — all calls to /api/admin/*
 */
const API = '/api';

// ── Dashboard ──
export async function fetchDashboard() {
  const res = await fetch(`${API}/admin/dashboard`);
  return res.json();
}

// ── Doctors ──
export async function fetchAdminDoctors() {
  const res = await fetch(`${API}/doctors`);
  return res.json();
}

export async function createDoctor(data) {
  const res = await fetch(`${API}/admin/doctors`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error);
  return json;
}

export async function updateDoctor(id, data) {
  const res = await fetch(`${API}/admin/doctors/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error);
  return json;
}

export async function deleteDoctor(id) {
  const res = await fetch(`${API}/admin/doctors/${id}`, { method: 'DELETE' });
  return res.json();
}

// ── Services ──
export async function fetchAdminServices() {
  const res = await fetch(`${API}/admin/services`);
  return res.json();
}

export async function createService(data) {
  const res = await fetch(`${API}/admin/services`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error);
  return json;
}

export async function updateService(id, data) {
  const res = await fetch(`${API}/admin/services/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error);
  return json;
}

export async function deleteService(id) {
  const res = await fetch(`${API}/admin/services/${id}`, { method: 'DELETE' });
  return res.json();
}


// ── Contacts ──
export async function fetchAdminContacts() {
  const res = await fetch(`${API}/admin/contacts`);
  return res.json();
}

export async function toggleContactRead(id) {
  const res = await fetch(`${API}/admin/contacts/${id}/read`, { method: 'PUT' });
  return res.json();
}

// ── Sheet Bookings ──
export async function fetchSheetBookings(sheetName = 'SmileCare Leads') {
  const params = new URLSearchParams({ sheet: sheetName });
  const res = await fetch(`${API}/admin/sheet-bookings?${params}`);
  return res.json();
}

export async function updateSheetBookingStatus(bookingId, status) {
  const res = await fetch(`${API}/admin/sheet-bookings/status`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bookingId, status }),
  });
  const json = await res.json();
  if (!res.ok || json.error) throw new Error(json.error || 'Failed to update status');
  return json;
}

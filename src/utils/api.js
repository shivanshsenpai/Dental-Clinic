const API_BASE = '/api';

/**
 * Submit a booking request to the backend.
 */
export async function handleBookingSubmit(data) {
  const res = await fetch(`${API_BASE}/appointments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Booking failed');
  return json;
}

/**
 * Fetch available time slots for a given date.
 */
export async function fetchAvailableSlots(date, doctorId) {
  const params = new URLSearchParams({ date });
  if (doctorId) params.set('doctorId', doctorId);
  const res = await fetch(`${API_BASE}/slots?${params}`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Failed to fetch slots');
  return json.available;
}

/**
 * Submit a contact form message.
 */
export async function submitContactForm(data) {
  const res = await fetch(`${API_BASE}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Submission failed');
  return json;
}

/**
 * Fetch active doctors list.
 */
export async function fetchDoctors() {
  const res = await fetch(`${API_BASE}/doctors`);
  return res.json();
}

/**
 * Fetch active services list.
 */
export async function fetchServices() {
  const res = await fetch(`${API_BASE}/services`);
  return res.json();
}

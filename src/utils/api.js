/**
 * Mock API stubs for the dental clinic booking system.
 * These functions simulate backend behavior with delays.
 * Replace with real API calls when backend is ready.
 *
 * Future backend endpoints:
 * - POST /api/appointments      → handleBookingSubmit()
 * - GET  /api/slots?date=...    → fetchAvailableSlots()
 * - POST /api/leads             → createLead()
 * - POST /api/contact           → submitContactForm()
 */

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Submit a booking request.
 * @param {Object} data - Booking form data
 * @returns {Promise<Object>} Confirmation response
 */
export async function handleBookingSubmit(data) {
  await delay(1800);

  // Simulate validation
  if (!data.fullName || !data.phone || !data.email || !data.service) {
    throw new Error('Please fill in all required fields.');
  }

  return {
    success: true,
    message: 'Your appointment request has been received! Our team will confirm your booking within 15 minutes.',
    bookingId: `SC-${Date.now().toString(36).toUpperCase()}`,
    data,
  };
}

/**
 * Fetch available time slots for a given date.
 * @param {string} date - ISO date string
 * @returns {Promise<string[]>} Available time slots
 */
export async function fetchAvailableSlots(date) {
  await delay(600);

  // Mock: return random subset of slots
  const allSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
    '5:00 PM', '5:30 PM', '6:00 PM',
  ];

  // Simulate some slots being taken
  return allSlots.filter(() => Math.random() > 0.3);
}

/**
 * Capture a lead from the website.
 * @param {Object} data - Lead data (name, phone, email, source)
 * @returns {Promise<Object>} Lead confirmation
 */
export async function createLead(data) {
  await delay(500);

  return {
    success: true,
    leadId: `LEAD-${Date.now().toString(36).toUpperCase()}`,
    message: 'Lead captured successfully.',
  };
}

/**
 * Submit a contact form message.
 * @param {Object} data - Contact form data
 * @returns {Promise<Object>} Submission confirmation
 */
export async function submitContactForm(data) {
  await delay(1200);

  return {
    success: true,
    message: 'Thank you for reaching out! We\'ll get back to you within 24 hours.',
  };
}

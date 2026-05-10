import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Phone, Mail, Stethoscope, Calendar, Clock, MessageSquare,
  CalendarCheck, Loader2, CheckCircle, Sparkles, UserRound
} from 'lucide-react';
import Input from './ui/Input';
import Button from './ui/Button';
import ScrollReveal from './ui/ScrollReveal';
import { timeSlots } from '../data/mockData';
import { handleBookingSubmit, fetchAvailableSlots, fetchDoctors, fetchServices } from '../utils/api';

export default function BookingForm() {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: '',
    doctorId: '',
    date: '',
    time: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingId, setBookingId] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [services, setServices] = useState([]);
  const [availableSlots, setAvailableSlots] = useState(null);
  const [checkingSlots, setCheckingSlots] = useState(false);

  useEffect(() => {
    fetchDoctors().then(setDoctors).catch(() => {});
    fetchServices().then(setServices).catch(() => {});
  }, []);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    if (!form.phone.trim()) errs.phone = 'Phone number is required';
    else if (!/^[+]?[\d\s-]{10,}$/.test(form.phone.trim())) errs.phone = 'Enter a valid phone number';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = 'Enter a valid email';
    if (!form.service) errs.service = 'Please select a service';
    if (!form.date) errs.date = 'Please select a date';
    if (!form.time) errs.time = 'Please select a time';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const result = await handleBookingSubmit(form);
      setBookingId(result.bookingId);
      setIsSuccess(true);
    } catch (err) {
      setErrors({ submit: err.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm({ fullName: '', phone: '', email: '', service: '', doctorId: '', date: '', time: '', message: '' });
    setErrors({});
    setIsSuccess(false);
    setBookingId('');
    setAvailableSlots(null);
  };

  // Get tomorrow as minimum date
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <section id="booking" className="py-20 lg:py-28 bg-bg relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-20 left-0 w-80 h-80 bg-primary-100/50 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-50/40 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold mb-4">
              Book Your Visit
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-display)] text-text mb-4">
              Schedule Your <span className="gradient-text">Appointment</span>
            </h2>
            <p className="text-text-muted text-lg leading-relaxed">
              Book in under 60 seconds. Choose your service, pick a time, and we'll confirm within minutes.
            </p>
          </div>
        </ScrollReveal>

        {/* Form Card */}
        <ScrollReveal>
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-3xl shadow-xl border border-border-light p-6 sm:p-8 lg:p-10">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  /* Success State */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center py-10"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 15, delay: 0.2 }}
                      className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent-500 flex items-center justify-center"
                    >
                      <CheckCircle className="w-10 h-10 text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold font-[family-name:var(--font-display)] text-text mb-3">
                      Appointment Request Received!
                    </h3>
                    <p className="text-text-muted mb-2 max-w-md mx-auto">
                      Your request has been received. Our team will confirm your booking within 15 minutes.
                    </p>
                    <p className="text-sm text-primary-500 font-semibold mb-6">
                      Booking Reference: {bookingId}
                    </p>
                    <div className="bg-primary-50 rounded-2xl p-5 max-w-sm mx-auto mb-8 text-left">
                      <p className="text-sm text-text mb-1"><strong>Service:</strong> {form.service}</p>
                      <p className="text-sm text-text mb-1"><strong>Date:</strong> {form.date}</p>
                      <p className="text-sm text-text"><strong>Time:</strong> {form.time}</p>
                    </div>
                    <Button onClick={resetForm} variant="secondary">
                      Book Another Appointment
                    </Button>
                  </motion.div>
                ) : (
                  /* Form */
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={onSubmit}
                    className="space-y-5"
                  >
                    {/* Row 1: Name + Phone */}
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Input
                        id="booking-name"
                        label="Full Name *"
                        placeholder="Priya Sharma"
                        icon={User}
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        error={errors.fullName}
                      />
                      <Input
                        id="booking-phone"
                        label="Phone Number *"
                        placeholder="+91 98765 43210"
                        type="tel"
                        icon={Phone}
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        error={errors.phone}
                      />
                    </div>

                    {/* Row 2: Email + Service */}
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Input
                        id="booking-email"
                        label="Email Address *"
                        placeholder="priya@email.com"
                        type="email"
                        icon={Mail}
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        error={errors.email}
                      />
                      <Input
                        id="booking-service"
                        label="Select Service *"
                        type="select"
                        icon={Stethoscope}
                        value={form.service}
                        onChange={(e) => updateField('service', e.target.value)}
                        error={errors.service}
                      >
                        <option value="">Choose a service...</option>
                        {services.map((s) => (
                          <option key={s.id} value={s.title}>{s.title}</option>
                        ))}
                      </Input>
                    </div>

                    {/* Row 3: Doctor (optional) */}
                    <Input
                      id="booking-doctor"
                      label="Preferred Doctor (Optional)"
                      type="select"
                      icon={UserRound}
                      value={form.doctorId}
                      onChange={(e) => updateField('doctorId', e.target.value)}
                    >
                      <option value="">Any available doctor</option>
                      {doctors.map((d) => (
                        <option key={d.id} value={d.id}>{d.name} — {d.title}</option>
                      ))}
                    </Input>

                    {/* Row 4: Date + Time */}
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Input
                        id="booking-date"
                        label="Preferred Date *"
                        type="date"
                        icon={Calendar}
                        value={form.date}
                        onChange={(e) => updateField('date', e.target.value)}
                        error={errors.date}
                        min={minDate}
                      />
                      <Input
                        id="booking-time"
                        label="Preferred Time *"
                        type="select"
                        icon={Clock}
                        value={form.time}
                        onChange={(e) => updateField('time', e.target.value)}
                        error={errors.time}
                      >
                        <option value="">Choose a time...</option>
                        {(availableSlots || timeSlots).map((slot) => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </Input>
                    </div>

                    {/* Message */}
                    <Input
                      id="booking-message"
                      label="Message / Symptoms (Optional)"
                      type="textarea"
                      icon={MessageSquare}
                      placeholder="Describe any symptoms, concerns, or special requests..."
                      value={form.message}
                      onChange={(e) => updateField('message', e.target.value)}
                    />

                    {/* Submit error */}
                    {errors.submit && (
                      <p className="text-sm text-emergency-500 text-center">{errors.submit}</p>
                    )}

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        icon={isSubmitting ? Loader2 : CalendarCheck}
                        className={`flex-1 ${isSubmitting ? '[&>svg]:animate-spin' : ''}`}
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Booking...' : 'Book Appointment'}
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        size="lg"
                        icon={checkingSlots ? Loader2 : Sparkles}
                        className={`flex-1 ${checkingSlots ? '[&>svg]:animate-spin' : ''}`}
                        disabled={checkingSlots}
                        onClick={async () => {
                          if (form.date && form.service) {
                            setCheckingSlots(true);
                            try {
                              const slots = await fetchAvailableSlots(form.date, form.doctorId);
                              setAvailableSlots(slots);
                              if (slots.length === 0) {
                                setErrors((prev) => ({ ...prev, time: 'No slots available for this date. Try another date.' }));
                              }
                            } catch { setErrors((prev) => ({ ...prev, time: 'Could not check availability.' })); }
                            finally { setCheckingSlots(false); }
                          } else {
                            setErrors((prev) => ({
                              ...prev,
                              service: !form.service ? 'Select a service first' : '',
                              date: !form.date ? 'Select a date first' : '',
                            }));
                          }
                        }}
                      >
                        {checkingSlots ? 'Checking...' : 'Check Availability'}
                      </Button>
                    </div>

                    {/* Privacy note */}
                    <p className="text-xs text-text-muted text-center pt-2">
                      🔒 Your information is secure and will only be used for appointment scheduling.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

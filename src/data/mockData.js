import {
  Sparkles, ShieldCheck, Zap, Heart, CalendarCheck, SmilePlus,
  Stethoscope, Baby, AlertTriangle, Paintbrush, Wrench, Crown
} from 'lucide-react';

/* ── Services ──────────────────────────────────────────────── */

export const services = [
  {
    id: 'teeth-cleaning',
    title: 'Teeth Cleaning',
    description: 'Professional deep cleaning to remove plaque, tartar, and stains for a brighter, healthier smile.',
    icon: Sparkles,
    color: 'primary',
  },
  {
    id: 'teeth-whitening',
    title: 'Teeth Whitening',
    description: 'Advanced whitening treatments that deliver dramatic results in just one visit.',
    icon: Paintbrush,
    color: 'primary',
  },
  {
    id: 'root-canal',
    title: 'Root Canal',
    description: 'Pain-free root canal therapy using the latest techniques and sedation options.',
    icon: Wrench,
    color: 'primary',
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    description: 'Permanent tooth replacement with natural-looking implants that last a lifetime.',
    icon: ShieldCheck,
    color: 'primary',
  },
  {
    id: 'braces-invisalign',
    title: 'Braces / Invisalign',
    description: 'Traditional braces and clear aligners for perfectly straightened teeth at any age.',
    icon: SmilePlus,
    color: 'primary',
  },
  {
    id: 'veneers',
    title: 'Veneers',
    description: 'Custom porcelain veneers for a flawless, celebrity-worthy smile transformation.',
    icon: Crown,
    color: 'primary',
  },
  {
    id: 'emergency-care',
    title: 'Emergency Care',
    description: 'Same-day emergency appointments for toothaches, fractures, and urgent dental needs.',
    icon: AlertTriangle,
    color: 'emergency',
  },
  {
    id: 'kids-dentistry',
    title: 'Kids Dentistry',
    description: 'Gentle, fun pediatric dental care in a kid-friendly environment your child will love.',
    icon: Baby,
    color: 'primary',
  },
];

/* ── Why Choose Us ──────────────────────────────────────── */

export const reasons = [
  {
    icon: Stethoscope,
    title: 'Experienced Dentists',
    description: '15+ years of clinical expertise with thousands of successful treatments.',
  },
  {
    icon: Heart,
    title: 'Pain-Free Treatment',
    description: 'Advanced sedation and gentle techniques for a truly comfortable experience.',
  },
  {
    icon: Zap,
    title: 'Latest Technology',
    description: 'Digital X-rays, 3D scanning, and laser dentistry for precise results.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Pricing',
    description: 'No hidden fees. Clear treatment plans with honest pricing upfront.',
  },
  {
    icon: CalendarCheck,
    title: 'Easy Booking',
    description: 'Book online in under 60 seconds. Same-day appointments available.',
  },
  {
    icon: SmilePlus,
    title: 'Friendly Staff',
    description: 'Warm, welcoming team that treats every patient like family.',
  },
];

/* ── Testimonials ────────────────────────────────────────── */

export const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    treatment: 'Teeth Whitening',
    rating: 5,
    text: 'Absolutely transformed my smile! The whitening results were incredible — I walked out looking 10 years younger. The staff made me feel so comfortable throughout.',
    avatar: 'PS',
  },
  {
    id: 2,
    name: 'Rahul Mehta',
    treatment: 'Dental Implants',
    rating: 5,
    text: 'After years of avoiding the dentist, SmileCare changed everything. My implant looks and feels completely natural. Best decision I ever made for my health.',
    avatar: 'RM',
  },
  {
    id: 3,
    name: 'Ananya Reddy',
    treatment: 'Invisalign',
    rating: 5,
    text: 'The Invisalign journey was seamless. Dr. Kapoor explained every step, and the results exceeded my expectations. My confidence has skyrocketed!',
    avatar: 'AR',
  },
  {
    id: 4,
    name: 'Vikram Singh',
    treatment: 'Root Canal',
    rating: 5,
    text: 'I was terrified of root canals, but it turned out to be completely painless. The team here is genuinely caring and highly skilled. Truly five-star care.',
    avatar: 'VS',
  },
  {
    id: 5,
    name: 'Meera Patel',
    treatment: 'Kids Dentistry',
    rating: 5,
    text: 'My 6-year-old actually looks forward to dental visits now! The pediatric team is wonderful with children. Can\'t recommend this clinic enough.',
    avatar: 'MP',
  },
  {
    id: 6,
    name: 'Arjun Nair',
    treatment: 'Emergency Care',
    rating: 5,
    text: 'Cracked a tooth on a Sunday and they saw me within an hour. Professional, fast, and compassionate. This is what healthcare should be.',
    avatar: 'AN',
  },
];

/* ── Doctor / Team ────────────────────────────────────────── */

export const doctor = {
  name: 'Dr. Aisha Kapoor',
  title: 'Lead Dentist & Founder',
  degree: 'BDS, MDS (Prosthodontics)',
  experience: '15+ Years Experience',
  certifications: ['American Dental Association', 'Indian Dental Association', 'International Congress of Oral Implantologists'],
  bio: 'Dr. Aisha Kapoor founded SmileCare Dental with a vision to make world-class dental care accessible and comfortable for everyone. With over 15 years of experience and 8,000+ successful procedures, she combines cutting-edge technology with a warm, patient-first approach. Her specialties include cosmetic dentistry, dental implants, and smile makeovers.',
};

export const teamMembers = [
  { name: 'Dr. Rohan Gupta', title: 'Orthodontist', avatar: 'RG' },
  { name: 'Dr. Neha Desai', title: 'Pediatric Dentist', avatar: 'ND' },
  { name: 'Dr. Kiran Joshi', title: 'Endodontist', avatar: 'KJ' },
];

/* ── FAQ ────────────────────────────────────────────────── */

export const faqItems = [
  {
    question: 'Do you accept walk-ins?',
    answer: 'Yes, we welcome walk-in patients! However, we recommend booking online to guarantee your preferred time slot. Walk-in availability depends on our daily schedule.',
  },
  {
    question: 'Is the treatment painful?',
    answer: 'We prioritize your comfort above all else. Our clinic uses advanced sedation techniques, numbing agents, and the latest pain-free technology. Most patients report feeling little to no discomfort during their procedures.',
  },
  {
    question: 'Do you offer EMI or payment plans?',
    answer: 'Absolutely! We offer flexible EMI options and easy payment plans for treatments above ₹10,000. We accept all major credit/debit cards, UPI, and bank transfers. Ask our team about no-cost EMI options.',
  },
  {
    question: 'How soon can I get an appointment?',
    answer: 'We offer same-day and next-day appointments for most services. Emergency cases are seen immediately. Book online and you\'ll receive confirmation within 15 minutes.',
  },
  {
    question: 'Do you treat dental emergencies?',
    answer: 'Yes! We provide same-day emergency dental care for toothaches, broken teeth, lost fillings, swelling, and trauma. Call our emergency line or walk in — we\'ll prioritize your care.',
  },
  {
    question: 'What safety protocols do you follow?',
    answer: 'We follow strict sterilization and hygiene protocols exceeding international standards. All instruments are autoclave-sterilized, our clinic is sanitized between every patient, and our team follows rigorous infection control procedures.',
  },
];

/* ── Contact Info ────────────────────────────────────────── */

export const contactInfo = {
  address: '42, MG Road, Indiranagar, Bengaluru, Karnataka 560038',
  phone: '+91 98765 43210',
  email: 'hello@smilecaredental.in',
  hours: [
    { days: 'Monday – Friday', time: '9:00 AM – 8:00 PM' },
    { days: 'Saturday', time: '9:00 AM – 5:00 PM' },
    { days: 'Sunday', time: '10:00 AM – 2:00 PM (Emergency Only)' },
  ],
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d77.638!3d12.978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzQwLjgiTiA3N8KwMzgnMTYuOCJF!5e0!3m2!1sen!2sin!4v1234567890',
};

/* ── Available Time Slots (Mock) ─────────────────────────── */

export const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM',
];

/* ── Trust Badges ──────────────────────────────────────── */

export const trustBadges = [
  { number: '5,000+', label: 'Happy Patients' },
  { number: '15+', label: 'Years Experience' },
  { number: '50+', label: 'Certified Dentists' },
  { number: '24/7', label: 'Emergency Care' },
];

/* ── Social Links ──────────────────────────────────────── */

export const socialLinks = [
  { name: 'Facebook', url: '#' },
  { name: 'Instagram', url: '#' },
  { name: 'Twitter', url: '#' },
  { name: 'LinkedIn', url: '#' },
  { name: 'YouTube', url: '#' },
];

/**
 * Mock chat response system for the AI assistant widget.
 * Uses keyword matching to simulate an AI chatbot.
 *
 * Future: Replace sendChatMessage() with real API call to:
 * - POST /api/chat  → AI chatbot backend
 * - WebSocket connection for real-time responses
 */

const responses = [
  {
    keywords: ['pain', 'hurt', 'ache', 'toothache', 'sore', 'swollen', 'emergency', 'urgent'],
    reply: "I'm sorry to hear you're in pain 😟 We recommend an urgent consultation. We have same-day emergency slots available. Would you like me to help you book one right now?",
  },
  {
    keywords: ['cleaning', 'clean', 'checkup', 'check-up', 'routine'],
    reply: "Great choice! Regular cleanings are essential for oral health ✨ We have appointments available this week. Would you like to book a session? Our professional cleaning takes about 30-45 minutes.",
  },
  {
    keywords: ['whitening', 'whiten', 'bright', 'stain', 'yellow'],
    reply: "We offer both in-office and take-home whitening treatments! Our in-office session delivers results in just 60 minutes. Would you like to schedule a whitening consultation?",
  },
  {
    keywords: ['price', 'cost', 'how much', 'fee', 'charge', 'expensive', 'afford', 'emi', 'payment'],
    reply: "Great question! Pricing depends on the specific treatment needed. We offer transparent pricing with no hidden fees, plus flexible EMI options. Would you like to book a free consultation to get an exact quote?",
  },
  {
    keywords: ['implant', 'replace', 'missing tooth', 'missing teeth'],
    reply: "Dental implants are a permanent, natural-looking solution for missing teeth. Dr. Kapoor has placed over 2,000 implants successfully. Would you like to book a consultation to explore your options?",
  },
  {
    keywords: ['braces', 'invisalign', 'straight', 'alignment', 'crooked', 'ortho'],
    reply: "We offer both traditional braces and Invisalign clear aligners! Invisalign is nearly invisible and removable. Our orthodontist Dr. Gupta can help you choose the best option. Want to schedule a consultation?",
  },
  {
    keywords: ['root canal', 'rct', 'nerve', 'infection', 'abscess'],
    reply: "Don't worry — root canal treatment at our clinic is painless and comfortable! We use advanced sedation and the latest technology. The procedure typically takes 60-90 minutes. Would you like to book an appointment?",
  },
  {
    keywords: ['veneer', 'cosmetic', 'smile makeover', 'makeover'],
    reply: "Veneers can totally transform your smile! Our custom porcelain veneers look completely natural. We'd love to show you before-and-after results. Would you like to book a smile makeover consultation?",
  },
  {
    keywords: ['kids', 'child', 'children', 'pediatric', 'baby', 'son', 'daughter'],
    reply: "Our pediatric team specializes in making dental visits fun for kids! 🧒 We have a child-friendly environment with gentle, caring staff. What's your child's age? I can help you find the right appointment.",
  },
  {
    keywords: ['book', 'appointment', 'schedule', 'reserve', 'slot', 'available', 'when'],
    reply: "I'd love to help you book! 📅 You can use our online booking form on this page, or tell me your preferred date and time, and I'll check availability for you.",
  },
  {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'],
    reply: "Hello! 👋 Welcome to SmileCare Dental. I'm your AI assistant — I can help you book appointments, answer questions about our services, or connect you with our team. How can I help you today?",
  },
  {
    keywords: ['thank', 'thanks', 'great', 'awesome', 'perfect'],
    reply: "You're welcome! 😊 Is there anything else I can help you with? Feel free to ask about any of our services or book an appointment anytime!",
  },
  {
    keywords: ['hours', 'open', 'timing', 'time', 'close'],
    reply: "We're open Monday–Friday 9 AM to 8 PM, Saturday 9 AM to 5 PM, and Sunday 10 AM to 2 PM (emergencies only). Would you like to book an appointment?",
  },
  {
    keywords: ['location', 'where', 'address', 'direction', 'map'],
    reply: "We're located at 42, MG Road, Indiranagar, Bengaluru 📍 Easy to reach by metro and with ample parking available. Would you like directions or want to book a visit?",
  },
  {
    keywords: ['insurance', 'cover', 'cashless'],
    reply: "We work with most major dental insurance providers and offer cashless treatment options. Please bring your insurance card to your appointment, and our team will handle the rest!",
  },
];

const defaultReply = "Thanks for your message! I can help you with booking appointments, service information, pricing inquiries, and more. Could you tell me more about what you're looking for? 😊";

/**
 * Get a mock AI response based on the user's message.
 * @param {string} message - User's chat message
 * @returns {Promise<string>} AI chatbot reply
 */
export async function sendChatMessage(message) {
  // Simulate network delay for realism
  await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 700));

  const lowerMessage = message.toLowerCase();

  for (const response of responses) {
    if (response.keywords.some((keyword) => lowerMessage.includes(keyword))) {
      return response.reply;
    }
  }

  return defaultReply;
}

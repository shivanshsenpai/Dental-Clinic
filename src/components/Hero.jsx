import { motion } from 'framer-motion';
import { CalendarPlus, PhoneCall, AlertCircle, Users, Award, Clock, Cpu } from 'lucide-react';
import Button from './ui/Button';
import Badge from './ui/Badge';
import { trustBadges } from '../data/mockData';

const badgeIcons = [Users, Award, Clock, Cpu];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-hero" />

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.03] rounded-full" />

        {/* Floating shapes */}
        <motion.div
          animate={{ y: [-20, 20, -20], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-32 right-[15%] w-16 h-16 rounded-2xl bg-white/10 border border-white/10"
        />
        <motion.div
          animate={{ y: [15, -15, 15], rotate: [0, -15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-40 left-[10%] w-12 h-12 rounded-full bg-accent-400/20 border border-accent-400/10"
        />
        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[40%] right-[8%] w-8 h-8 rounded-lg bg-white/10"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-white/15 text-sm font-medium border border-white/20">
                <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
                Now Accepting New Patients
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold font-[family-name:var(--font-display)] leading-[1.1] mb-6 text-balance"
            >
              Confident Smiles{' '}
              <span className="relative">
                Start Here
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 8C40 2 100 2 198 8"
                    stroke="rgba(52, 211, 153, 0.6)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-white/80 mb-8 max-w-lg leading-relaxed"
            >
              Trusted modern dental care with easy online booking and same-day appointments.
              Experience pain-free treatment by certified specialists.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <Button
                variant="secondary"
                size="lg"
                icon={CalendarPlus}
                className="!bg-white !text-primary-700 hover:!bg-primary-50"
                onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Book Appointment
              </Button>
              <Button
                variant="emergency"
                size="lg"
                icon={AlertCircle}
                onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Emergency Help
              </Button>
              <Button
                variant="outline"
                size="lg"
                icon={PhoneCall}
                onClick={() => window.open('tel:+919876543210')}
              >
                Call Clinic
              </Button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-white/15"
            >
              {trustBadges.map((badge, i) => {
                const Icon = badgeIcons[i];
                return (
                  <Badge
                    key={i}
                    icon={Icon}
                    number={badge.number}
                    label={badge.label}
                  />
                );
              })}
            </motion.div>
          </div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Main card */}
              <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl">
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-white/20 to-white/5 flex items-center justify-center overflow-hidden">
                  <div className="text-center text-white/80 p-8">
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-white/20 flex items-center justify-center">
                      <svg viewBox="0 0 48 48" fill="none" className="w-14 h-14">
                        <path
                          d="M24 4C19 4 15 7 13 11C11 15 10.5 20 11.5 25C12.5 30 14.5 35 17 40C18.5 42.5 20.5 44 24 44C27.5 44 29.5 42.5 31 40C33.5 35 35.5 30 36.5 25C37.5 20 37 15 35 11C33 7 29 4 24 4Z"
                          fill="white"
                          opacity="0.9"
                        />
                        <path
                          d="M20 20C20 18 22 16 24 16C26 16 28 18 28 20"
                          stroke="rgba(8,145,178,0.5)"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold font-[family-name:var(--font-display)] mb-2">SmileCare Dental</h3>
                    <p className="text-white/60 text-sm">Your smile, our passion</p>
                  </div>
                </div>
              </div>

              {/* Floating appointment card */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-xl bg-accent-500 flex items-center justify-center">
                  <CalendarPlus className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-text">Next Available</p>
                  <p className="text-xs text-accent-500 font-medium">Today, 2:30 PM</p>
                </div>
              </motion.div>

              {/* Floating rating card */}
              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4"
              >
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-xs font-semibold text-text">4.9 / 5 Rating</p>
                <p className="text-[10px] text-text-muted">2,400+ reviews</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 50L48 45C96 40 192 30 288 28C384 26 480 32 576 40C672 48 768 58 864 55C960 52 1056 36 1152 30C1248 24 1344 28 1392 30L1440 32V100H0V50Z"
            fill="var(--color-bg)"
          />
        </svg>
      </div>
    </section>
  );
}

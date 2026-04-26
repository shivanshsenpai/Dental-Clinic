import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import Button from './ui/Button';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  const handleLinkClick = () => setIsMobileOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
              <path
                d="M12 2C9.5 2 7.5 3.5 6.5 5.5C5.5 7.5 5.2 10 5.8 12.5C6.4 15 7.5 17.5 8.8 20C9.5 21.2 10.5 22 12 22C13.5 22 14.5 21.2 15.2 20C16.5 17.5 17.6 15 18.2 12.5C18.8 10 18.5 7.5 17.5 5.5C16.5 3.5 14.5 2 12 2Z"
                fill="white"
              />
            </svg>
          </div>
          <div>
            <span className={`text-xl font-bold font-[family-name:var(--font-display)] ${isScrolled ? 'text-text' : 'text-white'} transition-colors`}>
              Smile<span className="text-primary-400">Care</span>
            </span>
            <span className={`block text-[10px] tracking-widest uppercase ${isScrolled ? 'text-text-muted' : 'text-white/70'} transition-colors -mt-0.5`}>
              Dental Clinic
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/10 ${
                isScrolled ? 'text-text hover:bg-primary-50 hover:text-primary-600' : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+919876543210"
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
              isScrolled ? 'text-primary-600' : 'text-white/90'
            }`}
          >
            <Phone className="w-4 h-4" />
            <span className="hidden xl:inline">+91 98765 43210</span>
          </a>
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Book Now
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className={`lg:hidden p-2 rounded-lg transition-colors cursor-pointer ${
            isScrolled ? 'text-text hover:bg-primary-50' : 'text-white hover:bg-white/10'
          }`}
          aria-label="Toggle menu"
          id="mobile-menu-toggle"
        >
          {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setIsMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-white z-50 shadow-2xl lg:hidden"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-xl font-bold font-[family-name:var(--font-display)] text-text">
                    Smile<span className="text-primary-500">Care</span>
                  </span>
                  <button
                    onClick={() => setIsMobileOpen(false)}
                    className="p-2 rounded-lg hover:bg-bg-alt transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5 text-text" />
                  </button>
                </div>

                <div className="space-y-1">
                  {navLinks.map((link, i) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={handleLinkClick}
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="block px-4 py-3 rounded-xl text-text font-medium hover:bg-primary-50 hover:text-primary-600 transition-all"
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </div>

                <div className="mt-8 space-y-3">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={() => {
                      handleLinkClick();
                      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Book Appointment
                  </Button>
                  <a
                    href="tel:+919876543210"
                    className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-border text-primary-600 font-semibold hover:bg-primary-50 transition-all"
                  >
                    <Phone className="w-5 h-5" />
                    Call Clinic
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

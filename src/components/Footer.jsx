import { Phone, Mail, MapPin } from 'lucide-react';
import { contactInfo, socialLinks, services } from '../data/mockData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary-500 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                  <path
                    d="M12 2C9.5 2 7.5 3.5 6.5 5.5C5.5 7.5 5.2 10 5.8 12.5C6.4 15 7.5 17.5 8.8 20C9.5 21.2 10.5 22 12 22C13.5 22 14.5 21.2 15.2 20C16.5 17.5 17.6 15 18.2 12.5C18.8 10 18.5 7.5 17.5 5.5C16.5 3.5 14.5 2 12 2Z"
                    fill="white"
                  />
                </svg>
              </div>
              <div>
                <span className="text-xl font-bold font-[family-name:var(--font-display)]">
                  Smile<span className="text-primary-300">Care</span>
                </span>
                <span className="block text-[10px] tracking-widest uppercase text-white/50 -mt-0.5">
                  Dental Clinic
                </span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Trusted modern dental care with easy online booking and same-day appointments.
              Your smile is our passion.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-primary-500 flex items-center justify-center transition-all text-white/70 hover:text-white"
                  aria-label={link.name}
                >
                  <span className="text-xs font-semibold">{link.name[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white/80 mb-4 font-[family-name:var(--font-display)]">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {['Home', 'Services', 'About', 'Reviews', 'FAQ', 'Contact', 'Book Now'].map((label) => (
                <li key={label}>
                  <a
                    href={`#${label.toLowerCase().replace(' ', '')}`}
                    className="text-white/60 hover:text-white text-sm transition-colors hover:pl-1 inline-block"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white/80 mb-4 font-[family-name:var(--font-display)]">
              Services
            </h4>
            <ul className="space-y-2.5">
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-white/60 hover:text-white text-sm transition-colors hover:pl-1 inline-block"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white/80 mb-4 font-[family-name:var(--font-display)]">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary-300 mt-0.5 flex-shrink-0" />
                <span className="text-white/60 text-sm">{contactInfo.address}</span>
              </li>
              <li>
                <a href={`tel:${contactInfo.phone}`} className="flex items-center gap-3 text-white/60 hover:text-white text-sm transition-colors">
                  <Phone className="w-4 h-4 text-primary-300 flex-shrink-0" />
                  {contactInfo.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-3 text-white/60 hover:text-white text-sm transition-colors">
                  <Mail className="w-4 h-4 text-primary-300 flex-shrink-0" />
                  {contactInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {currentYear} SmileCare Dental. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/40 hover:text-white/70 text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/40 hover:text-white/70 text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-white/40 hover:text-white/70 text-sm transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { contactInfo } from '../data/mockData';
import ScrollReveal from './ui/ScrollReveal';
import Card from './ui/Card';

export default function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold mb-4">
              Get in Touch
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-display)] text-text mb-4">
              Visit Our <span className="gradient-text">Clinic</span>
            </h2>
            <p className="text-text-muted text-lg leading-relaxed">
              We'd love to see you! Stop by our clinic or reach out through any of the channels below.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Info Cards */}
          <div className="space-y-5">
            <ScrollReveal delay={0}>
              <Card className="flex items-start gap-4 group" hover={false} padding="p-5">
                <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-500 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-500 group-hover:text-white transition-all">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-text font-[family-name:var(--font-display)] mb-1">Address</h3>
                  <p className="text-text-muted text-sm leading-relaxed">{contactInfo.address}</p>
                </div>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <Card className="flex items-start gap-4 group" hover={false} padding="p-5">
                <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-500 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-500 group-hover:text-white transition-all">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-text font-[family-name:var(--font-display)] mb-1">Phone</h3>
                  <a href={`tel:${contactInfo.phone}`} className="text-primary-500 text-sm font-medium hover:underline">
                    {contactInfo.phone}
                  </a>
                </div>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <Card className="flex items-start gap-4 group" hover={false} padding="p-5">
                <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-500 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-500 group-hover:text-white transition-all">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-text font-[family-name:var(--font-display)] mb-1">Email</h3>
                  <a href={`mailto:${contactInfo.email}`} className="text-primary-500 text-sm font-medium hover:underline">
                    {contactInfo.email}
                  </a>
                </div>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <Card className="flex items-start gap-4 group" hover={false} padding="p-5">
                <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-500 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-500 group-hover:text-white transition-all">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-text font-[family-name:var(--font-display)] mb-2">Working Hours</h3>
                  <div className="space-y-1">
                    {contactInfo.hours.map((h, i) => (
                      <div key={i} className="flex justify-between text-sm gap-4">
                        <span className="text-text-muted">{h.days}</span>
                        <span className="text-text font-medium">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </ScrollReveal>
          </div>

          {/* Map */}
          <ScrollReveal delay={0.2}>
            <div className="bg-white rounded-3xl shadow-lg border border-border-light overflow-hidden h-full min-h-[400px]">
              <iframe
                src={contactInfo.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SmileCare Dental Clinic Location"
                className="w-full h-full"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

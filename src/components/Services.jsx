import { services } from '../data/mockData';
import Card from './ui/Card';
import ScrollReveal from './ui/ScrollReveal';

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold mb-4">
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-display)] text-text mb-4">
              Comprehensive Dental <span className="gradient-text">Care</span>
            </h2>
            <p className="text-text-muted text-lg leading-relaxed">
              From routine cleanings to advanced cosmetic procedures, we deliver exceptional dental care
              tailored to your unique needs.
            </p>
          </div>
        </ScrollReveal>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            const isEmergency = service.color === 'emergency';
            return (
              <ScrollReveal key={service.id} delay={i * 0.08}>
                <Card className="h-full group cursor-pointer">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110 ${
                    isEmergency
                      ? 'bg-emergency-500/10 text-emergency-500 group-hover:bg-emergency-500 group-hover:text-white'
                      : 'bg-primary-100 text-primary-600 group-hover:bg-primary-500 group-hover:text-white'
                  }`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-bold font-[family-name:var(--font-display)] text-text mb-2 group-hover:text-primary-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <span className={`inline-flex items-center text-sm font-semibold transition-colors ${
                    isEmergency ? 'text-emergency-500' : 'text-primary-500'
                  } group-hover:gap-2`}>
                    Learn More
                    <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

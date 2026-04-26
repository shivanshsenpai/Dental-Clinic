import { reasons } from '../data/mockData';
import Card from './ui/Card';
import ScrollReveal from './ui/ScrollReveal';

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent-400/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-500/10 text-accent-600 text-sm font-semibold mb-4">
              Why SmileCare?
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-display)] text-text mb-4">
              Why Patients <span className="gradient-text">Choose Us</span>
            </h2>
            <p className="text-text-muted text-lg leading-relaxed">
              We combine clinical excellence with genuine care to deliver an experience that
              keeps our patients coming back — and referring their loved ones.
            </p>
          </div>
        </ScrollReveal>

        {/* Reasons Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <ScrollReveal key={i} delay={i * 0.1}>
                <Card className="h-full text-center group" padding="p-8">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-primary-50 text-primary-500 flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-primary-500 group-hover:text-white group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary-500/25">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold font-[family-name:var(--font-display)] text-text mb-3">
                    {reason.title}
                  </h3>
                  <p className="text-text-muted leading-relaxed">
                    {reason.description}
                  </p>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

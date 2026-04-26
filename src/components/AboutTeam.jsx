import { Award, GraduationCap, Heart } from 'lucide-react';
import { doctor, teamMembers } from '../data/mockData';
import ScrollReveal from './ui/ScrollReveal';
import Card from './ui/Card';

export default function AboutTeam() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold mb-4">
              Meet the Team
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[family-name:var(--font-display)] text-text mb-4">
              Your Smile is in <span className="gradient-text">Expert Hands</span>
            </h2>
            <p className="text-text-muted text-lg leading-relaxed">
              Led by Dr. Aisha Kapoor, our team of specialists brings decades of combined experience
              and a genuine passion for transforming smiles.
            </p>
          </div>
        </ScrollReveal>

        {/* Doctor Profile */}
        <ScrollReveal>
          <div className="bg-white rounded-3xl shadow-lg border border-border-light overflow-hidden mb-12">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Doctor Image Placeholder */}
              <div className="relative bg-gradient-to-br from-primary-500 to-primary-700 min-h-[350px] lg:min-h-[450px] flex items-center justify-center overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute inset-0">
                  <div className="absolute top-10 right-10 w-32 h-32 rounded-full bg-white/10" />
                  <div className="absolute bottom-10 left-10 w-24 h-24 rounded-full bg-white/5" />
                </div>

                <div className="relative z-10 text-center text-white p-8">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-white/20 border-4 border-white/30 flex items-center justify-center">
                    <span className="text-5xl font-bold font-[family-name:var(--font-display)]">AK</span>
                  </div>
                  <h3 className="text-2xl font-bold font-[family-name:var(--font-display)]">{doctor.name}</h3>
                  <p className="text-white/80 text-sm mt-1">{doctor.title}</p>
                  <p className="text-primary-200 text-sm mt-1">{doctor.degree}</p>
                </div>
              </div>

              {/* Doctor Info */}
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 text-accent-600 text-sm font-semibold mb-4 w-fit">
                  <Award className="w-4 h-4" />
                  {doctor.experience}
                </div>

                <p className="text-text-muted leading-relaxed mb-6">
                  {doctor.bio}
                </p>

                <div className="space-y-3 mb-6">
                  <h4 className="text-sm font-semibold text-text uppercase tracking-wider">Certifications</h4>
                  {doctor.certifications.map((cert, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="w-4 h-4 text-primary-500" />
                      </div>
                      <span className="text-sm text-text-muted">{cert}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-sm text-primary-600 font-medium">
                  <Heart className="w-4 h-4 fill-primary-500 text-primary-500" />
                  8,000+ successful procedures
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Team Members */}
        <div className="grid sm:grid-cols-3 gap-6">
          {teamMembers.map((member, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <Card className="text-center" padding="p-8">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full gradient-primary flex items-center justify-center text-white text-2xl font-bold font-[family-name:var(--font-display)]">
                  {member.avatar}
                </div>
                <h3 className="text-lg font-bold font-[family-name:var(--font-display)] text-text">
                  {member.name}
                </h3>
                <p className="text-primary-500 text-sm font-medium">{member.title}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Card } from '@/components/ui/card';
import { BadgeCheck, BriefcaseBusiness, ExternalLink, GraduationCap, Linkedin } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

const milestones = [
  {
    id: '1',
    title: 'Web Developer',
    org: 'RSCOE ACM Student Chapter',
    period: 'Aug 2025 - Present',
    detail: 'Built and maintained event platforms with better accessibility and stronger participant engagement.',
    icon: BriefcaseBusiness,
    url: 'https://vibecheckbyacm.vercel.app/',
  },
  {
    id: '2',
    title: 'Project Intern',
    org: 'Sunandainfotech Pvt. Ltd',
    period: 'Apr 2023 - Jun 2023',
    detail: 'Delivered 3 full-stack apps with Django/Flask and reduced delivery timeline by 20%.',
    icon: BriefcaseBusiness,
  },
  {
    id: '3',
    title: 'Training & Placement Coordinator',
    org: 'JSPM RSCOE (SP & IR)',
    period: 'Dec 2025 - Present',
    detail: 'Driving student-industry alignment through internships, training planning, and placement workflows.',
    icon: GraduationCap,
  },
];

const certifications = [
  {
    name: 'Microsoft Certified: Azure Fundamentals',
    url: 'https://www.credly.com/badges/4c054975-9da3-478b-98e3-7ee26ca6c5c3/linked_in_profile',
  },
  {
    name: 'Oracle Cloud Infrastructure AI Foundations Associate',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=7EE56971174D4B49FB282998790C51005EB344FE9CE15B701ACCC5573730FA1A',
  },
  {
    name: 'Oracle Cloud Infrastructure Foundations Associate',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=404B4C9D8153555773D4BBE5877F4DA126FC44C4BAEB11721B304F0F78DBBD19',
  },
  {
    name: 'AWS Solutions Architecture Job Simulation',
    url: 'https://www.theforage.com/completion-certificates/pmnMSL4QiQ9JCgE3W/kkE9HyeNcw6rwCRGw_pmnMSL4QiQ9JCgE3W_69y3QLzqTBHErhRkz_1758487149607_completion_certificate.pdf',
  },
  {
    name: 'Generative AI Content Creation',
    url: 'https://www.coursera.org/account/accomplishments/verify/C5B4GZZAFHUK',
  },
  {
    name: 'Automation Testing using Selenium WebDriver',
    url: 'https://drive.google.com/file/d/1mJWxoI9N04snLyyrS5-PKC9yPOJImHUt/view',
  },
];

export const TestimonialsSection = () => {
  const { isVisible, elementRef } = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="highlights" ref={elementRef} className="py-20 md:py-28 px-4 md:px-8" aria-labelledby="highlights-heading">
      <div className="max-w-7xl mx-auto">
        <div
          className={`mb-12 md:mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="section-eyebrow mb-4">Proof of Work</p>
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-4">
            <h2 id="highlights-heading" className="section-title">
              Career timeline and <span className="gradient-text">validated credentials</span>
            </h2>
            <a
              href="https://linkedin.com/in/pawanghule19"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border/80 morph-island bg-background/70 px-3 py-1.5 text-sm md:text-base text-muted-foreground hover:text-foreground transition-colors"
            >
              <Linkedin className="h-4 w-4" /> See profile on LinkedIn
            </a>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6 md:gap-8">
          <div className="space-y-4">
            {milestones.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.id}
                  className={`surface-card hover-float-soft p-5 md:p-6 transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                  }`}
                  style={{ transitionDelay: `${index * 140}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/12 text-primary flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground mb-1">{item.period}</p>
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1.5 mb-2 hover:text-primary transition-colors"
                          aria-label={`Open ${item.org} project website`}
                        >
                          <span className="text-left">
                            <span className="block text-lg md:text-xl font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                              {item.title}
                            </span>
                            <span className="block text-sm text-primary">{item.org}</span>
                          </span>
                          <ExternalLink className="h-3.5 w-3.5 text-primary/80 group-hover:text-primary shrink-0 mt-0.5" />
                        </a>
                      ) : (
                        <>
                          <h3 className="text-lg md:text-xl font-display font-semibold text-foreground">{item.title}</h3>
                          <p className="text-sm text-primary mb-2">{item.org}</p>
                        </>
                      )}
                      <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          <Card
            className={`surface-card hover-float-soft p-5 md:p-6 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <h3 className="text-xl md:text-2xl font-display font-bold mb-4">Certifications</h3>
            <div className="space-y-3">
              {certifications.map((item) => (
                <div key={item.name} className="rounded-xl border border-border/70 morph-island-soft bg-background/70 px-4 py-3 text-sm md:text-base flex items-start gap-2">
                  <BadgeCheck className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/90 hover:text-primary transition-colors inline-flex items-start gap-1.5"
                  >
                    <span>{item.name}</span>
                    <ExternalLink className="h-3.5 w-3.5 mt-1 shrink-0" />
                  </a>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

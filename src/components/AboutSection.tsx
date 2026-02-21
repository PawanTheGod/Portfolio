import { LazyImage } from './LazyImage';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { Globe, Languages, MapPin, Sparkles } from 'lucide-react';
import profilePhoto from '@/assets/profile-photo.jpg';

const highlights = [
  'Founder / Builder @ ProjexWorks (projexworks.in)',
  'Web Developer @ RSCOE ACM Student Chapter',
  'Project Intern @ Sunandainfotech Pvt. Ltd',
  'Training & Placement Coordinator (SP & IR)',
];

const education = [
  {
    degree: 'Bachelor of Technology (Computer Engineering)',
    institute: "JSPM's Rajarshi Shahu College of Engineering",
    period: 'Aug 2025 - Jul 2028',
    location: 'Pune, Maharashtra',
  },
  {
    degree: 'Diploma in Computer Technology',
    institute: "SNJB's SHHJB Polytechnic",
    period: 'Jan 2022 - May 2025',
    location: 'Chandwad, Nashik',
  },
];

const quickFacts = [
  { label: 'Pune, MH', icon: MapPin },
  { label: 'English | Hindi | Marathi | German', icon: Languages },
  { label: 'projexworks.in', icon: Globe },
];

const aboutStats = [
  { label: 'Live Projects', value: '6+' },
  { label: 'Certifications', value: '6' },
  { label: 'Languages', value: '4' },
  { label: 'Career Path', value: 'Cloud + DevOps' },
];

export const AboutSection = () => {
  const { isVisible, elementRef } = useIntersectionObserver({ threshold: 0.2, triggerOnce: true });

  const HighlightedText = ({ children }: { children: string }) => (
    <span className="font-semibold text-foreground">{children}</span>
  );

  return (
    <section id="about" ref={elementRef} className="py-20 md:py-28 px-4 md:px-8" aria-labelledby="about-heading">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-8 md:gap-14 items-start">
          <div
            className={`surface-card hover-float-soft p-5 md:p-6 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden mb-5">
              <LazyImage
                src={profilePhoto}
                alt="Portrait of Pawan Ghule"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>

            <div className="mb-3 inline-flex max-w-full flex-col rounded-xl border border-border/70 bg-background/80 px-3 py-2">
              <p className="text-[10px] md:text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Current Build Mode
              </p>
              <p className="text-xs md:text-sm font-medium text-foreground leading-snug">
                Shipping AI-powered product experiences
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {quickFacts.map((fact) => (
                <span key={fact.label} className="inline-flex items-center gap-1.5 rounded-full border border-border/70 morph-island morph-island-soft bg-background/75 px-3 py-1.5 text-xs md:text-sm text-foreground">
                  <fact.icon className="h-3.5 w-3.5 text-primary" />
                  {fact.label}
                </span>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-border/70 bg-background/70 p-4 md:p-5">
              <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground mb-3">At a Glance</p>
              <div className="grid grid-cols-2 gap-2.5">
                {aboutStats.map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-border/70 bg-card/80 px-3 py-3">
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                    <p className="text-sm md:text-base font-semibold text-foreground mt-1">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-700 delay-150 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <p className="section-eyebrow mb-4">About</p>
            <h2 id="about-heading" className="section-title mb-6">
              Engineering with a <span className="gradient-text">builder mindset</span>
            </h2>

            <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
              <p>
                I am <HighlightedText>Pawan Ghule</HighlightedText>, a Computer Engineering student with a diploma in
                Computer Technology. I enjoy solving hard problems through structured implementation and fast iteration.
              </p>
              <p>
                My hands-on work spans <HighlightedText>full-stack systems</HighlightedText>,
                <HighlightedText> cloud platforms</HighlightedText>, and <HighlightedText>AI workflows</HighlightedText>.
                I focus on real use cases where performance and usability both matter.
              </p>
              <p>
                I am a strong cloud enthusiast and I am actively preparing to build my long-term career as a
                <HighlightedText> Cloud Engineer with a DevOps mindset</HighlightedText>.
              </p>
              <p>
                Notable builds include an emotion-aware music recommender, multilingual multi-personality chatbot,
                and an IoT monitoring pipeline for realtime data insights.
              </p>
            </div>

            <div className="mt-8 surface-card hover-float-soft p-5 md:p-6">
              <div className="inline-flex items-center gap-2 rounded-full morph-island bg-primary/10 text-primary px-3 py-1 text-xs font-semibold mb-4">
                <Sparkles className="h-3.5 w-3.5" />
                Experience Highlights
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {highlights.map((item) => (
                  <div key={item} className="rounded-2xl border border-border/70 bg-background/75 px-4 py-4 text-sm leading-relaxed transition-colors duration-300 hover:bg-background">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 surface-card hover-float-soft p-5 md:p-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-secondary text-secondary-foreground px-3 py-1 text-xs font-semibold mb-4">
                Education
              </div>
              <div className="space-y-3">
                {education.map((item) => (
                  <div key={item.degree} className="rounded-2xl border border-border/70 bg-background/75 px-4 py-4">
                    <p className="text-sm md:text-base font-semibold text-foreground">{item.degree}</p>
                    <p className="text-sm text-primary mt-1">{item.institute}</p>
                    <p className="text-xs md:text-sm text-muted-foreground mt-1">
                      {item.period} | {item.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

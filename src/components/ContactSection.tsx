import { Button } from '@/components/ui/button';
import { KineticText } from './KineticText';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react';

const socialLinks = [
  {
    name: 'LinkedIn',
    icon: Linkedin,
    url: 'https://linkedin.com/in/pawanghule19',
  },
  {
    name: 'GitHub',
    icon: Github,
    url: 'https://github.com/pawanghule19',
  },
  {
    name: 'Resume',
    icon: FileText,
    url: '/resume/Pawan-Ghule-Resume.pdf',
  },
];

export const ContactSection = () => {
  const { isVisible, elementRef } = useIntersectionObserver({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="contact" ref={elementRef} className="relative py-24 md:py-32 px-4 md:px-8 overflow-hidden" aria-labelledby="contact-heading">
      <div className="absolute inset-0 mesh-bg opacity-80" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" aria-hidden="true" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div
          className={`surface-card hover-float-soft px-6 py-10 md:px-10 md:py-14 text-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="section-eyebrow mb-4">Let us build</p>
          <h2 id="contact-heading" className="text-3xl md:text-6xl font-display font-bold mb-5 leading-tight">
            <KineticText text="Something Useful" delay={250} />
          </h2>
          <p className="text-base md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 md:mb-10 leading-relaxed">
            Open to internship roles, product collaborations, and AI-driven engineering opportunities where output and ownership both matter.
          </p>

          <a
            href="mailto:pawanshivajighule25@gmail.com"
            className="text-xl md:text-4xl font-display font-bold text-foreground hover:text-primary transition-colors duration-300"
          >
            pawanshivajighule25@gmail.com
          </a>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              size="lg"
              className="rounded-full morph-island px-8"
              onClick={() => (window.location.href = 'mailto:pawanshivajighule25@gmail.com')}
            >
              <Mail className="h-4 w-4" /> Start Conversation <ArrowUpRight className="h-4 w-4" />
            </Button>

            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <Button key={social.name} asChild variant="outline" size="lg" className="rounded-full morph-island px-6 border-2">
                  <a href={social.url} target="_blank" rel="noopener noreferrer">
                    <Icon className="h-4 w-4" /> {social.name}
                  </a>
                </Button>
              );
            })}
          </div>

          <div className="mt-10 grid sm:grid-cols-3 gap-3 text-sm">
            <div className="rounded-xl border border-border/70 bg-background/65 px-4 py-3 transition-all duration-300 hover:-translate-y-0.5">
              Quick reply in under 24h
            </div>
            <div className="rounded-xl border border-border/70 bg-background/65 px-4 py-3 transition-all duration-300 hover:-translate-y-0.5">
              Remote collaboration ready
            </div>
            <div className="rounded-xl border border-border/70 bg-background/65 px-4 py-3 transition-all duration-300 hover:-translate-y-0.5">
              AI + web product execution
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { KineticText } from './KineticText';
import { Mail, ArrowRight, Linkedin, Github, Twitter } from 'lucide-react';

export const ContactSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://linkedin.com/in/alexmorgan',
      color: 'hover:text-blue-400'
    },
    {
      name: 'GitHub',
      icon: Github,
      url: 'https://github.com/alexmorgan',
      color: 'hover:text-purple-400'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: 'https://twitter.com/alexmorgan',
      color: 'hover:text-cyan-400'
    }
  ];

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center py-32 px-6 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-60 float-animation" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl opacity-40 float-animation" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-glow opacity-20 rounded-full float-animation" style={{ animationDelay: '6s' }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Main Heading */}
        <div className={`mb-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold mb-6">
            <KineticText text="Let's Create" delay={500} />
          </h2>
          <h3 className="text-4xl md:text-6xl font-display font-bold gradient-text">
            <KineticText text="Something Amazing" delay={1200} />
          </h3>
        </div>

        {/* Description */}
        <div className={`mb-16 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to bring your vision to life? Let's collaborate on your next project 
            and create something that makes a lasting impact.
          </p>
        </div>

        {/* Email CTA */}
        <div className={`mb-16 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="group mb-8">
            <a 
              href="mailto:alex@example.com"
              className="text-4xl md:text-6xl font-display font-bold text-foreground hover:text-primary transition-all duration-500 hover:scale-105 inline-block"
            >
              alex@example.com
            </a>
            <div className="h-1 bg-gradient-hero transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left mt-2" />
          </div>

          <Button
            size="lg"
            className="ripple-button bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-6 text-xl font-semibold rounded-full shadow-glow hover:shadow-elegant transition-all duration-400 hover:scale-105 group"
            onClick={() => window.location.href = 'mailto:alex@example.com'}
          >
            <Mail className="mr-3 h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
            Get In Touch
            <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
          </Button>
        </div>

        {/* Social Links */}
        <div className={`mb-12 transition-all duration-1000 delay-900 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <p className="text-muted-foreground mb-6 text-lg">
            Or connect with me on
          </p>
          <div className="flex justify-center gap-8">
            {socialLinks.map((social, index) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group p-4 rounded-full bg-card border border-border hover:border-primary transition-all duration-300 hover:scale-110 hover:shadow-glow ${social.color}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <IconComponent className="h-6 w-6 transition-transform duration-300 group-hover:rotate-12" />
                  <span className="sr-only">{social.name}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Additional Info */}
        <div className={`transition-all duration-1000 delay-1100 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-primary mb-2">24h</div>
              <div className="text-muted-foreground">Response Time</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-accent mb-2">Remote</div>
              <div className="text-muted-foreground">Worldwide</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
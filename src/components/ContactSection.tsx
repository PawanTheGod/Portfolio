import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { KineticText } from './KineticText';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { Mail, ArrowRight, Linkedin, Github, Twitter } from 'lucide-react';

export const ContactSection = () => {
  const { isVisible, elementRef } = useIntersectionObserver({ threshold: 0.2, triggerOnce: true });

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
    <section ref={elementRef} className="relative min-h-screen flex items-center justify-center py-16 md:py-32 px-4 md:px-6 overflow-hidden" aria-labelledby="contact-heading">
      {/* Animated Background */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-1/3 left-1/4 w-64 md:w-96 h-64 md:h-96 bg-primary/10 rounded-full blur-3xl opacity-60 float-animation" />
        <div className="absolute bottom-1/3 right-1/4 w-48 md:w-80 h-48 md:h-80 bg-accent/10 rounded-full blur-3xl opacity-40 float-animation" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 md:w-64 h-48 md:h-64 bg-gradient-glow opacity-20 rounded-full float-animation" style={{ animationDelay: '6s' }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Main Heading */}
        <div className={`mb-8 md:mb-12 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 id="contact-heading" className="text-4xl md:text-6xl lg:text-8xl xl:text-9xl font-display font-bold mb-4 md:mb-6">
            <KineticText text="Let's Create" delay={500} />
          </h2>
          <h3 className="text-3xl md:text-4xl lg:text-6xl font-display font-bold gradient-text">
            <KineticText text="Something Amazing" delay={1200} />
          </h3>
        </div>

        {/* Description */}
        <div className={`mb-12 md:mb-16 transition-all duration-1000 ease-out delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to bring your vision to life? Let's collaborate on your next project 
            and create something that makes a lasting impact.
          </p>
        </div>

        {/* Email CTA */}
        <div className={`mb-12 md:mb-16 transition-all duration-1000 ease-out delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="group mb-6 md:mb-8">
            <a 
              href="mailto:alex@example.com"
              className="text-3xl md:text-4xl lg:text-6xl font-display font-bold text-foreground hover:text-primary transition-all duration-500 hover:scale-105 inline-block focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              aria-label="Send email to alex@example.com"
            >
              alex@example.com
            </a>
            <div className="h-1 bg-gradient-hero transform scale-x-0 group-hover:scale-x-100 group-focus-within:scale-x-100 transition-transform duration-500 origin-left mt-2" />
          </div>

          <Button
            size="lg"
            className="ripple-button bg-primary hover:bg-primary/90 text-primary-foreground px-8 md:px-12 py-4 md:py-6 text-lg md:text-xl font-semibold rounded-full shadow-glow hover:shadow-elegant transition-all duration-400 hover:scale-105 group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            onClick={() => window.location.href = 'mailto:alex@example.com'}
            aria-label="Open email client to contact Alex Morgan"
          >
            <Mail className="mr-2 md:mr-3 h-5 md:h-6 w-5 md:w-6 group-hover:rotate-12 transition-transform duration-300" aria-hidden="true" />
            Get In Touch
            <ArrowRight className="ml-2 md:ml-3 h-5 md:h-6 w-5 md:w-6 group-hover:translate-x-2 transition-transform duration-300" aria-hidden="true" />
          </Button>
        </div>

        {/* Social Links */}
        <div className={`mb-8 md:mb-12 transition-all duration-1000 ease-out delay-900 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <p className="text-muted-foreground mb-4 md:mb-6 text-base md:text-lg">
            Or connect with me on
          </p>
          <div className="flex justify-center gap-4 md:gap-8">
            {socialLinks.map((social, index) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group p-3 md:p-4 rounded-full bg-card border border-border hover:border-primary transition-all duration-300 hover:scale-110 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background ${social.color}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                  aria-label={`Connect with Alex Morgan on ${social.name}`}
                >
                  <IconComponent className="h-5 md:h-6 w-5 md:w-6 transition-transform duration-300 group-hover:rotate-12" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Additional Info */}
        <div className={`transition-all duration-1000 ease-out delay-1100 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="grid md:grid-cols-3 gap-4 md:gap-8 max-w-4xl mx-auto">
            <div className="text-center group">
              <div className="text-xl md:text-2xl font-display font-bold text-primary mb-1 md:mb-2 group-hover:scale-110 transition-transform duration-300">24h</div>
              <div className="text-sm md:text-base text-muted-foreground">Response Time</div>
            </div>
            <div className="text-center group">
              <div className="text-xl md:text-2xl font-display font-bold text-accent mb-1 md:mb-2 group-hover:scale-110 transition-transform duration-300">Remote</div>
              <div className="text-sm md:text-base text-muted-foreground">Worldwide</div>
            </div>
            <div className="text-center group">
              <div className="text-xl md:text-2xl font-display font-bold text-primary mb-1 md:mb-2 group-hover:scale-110 transition-transform duration-300">100%</div>
              <div className="text-sm md:text-base text-muted-foreground">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
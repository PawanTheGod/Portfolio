import { useEffect, useRef, useState } from 'react';
import profilePhoto from '@/assets/profile-photo.jpg';

export const AboutSection = () => {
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

  const HighlightedText = ({ children }: { children: string }) => (
    <span className="gradient-text font-semibold hover:scale-105 transition-transform duration-300 cursor-default">
      {children}
    </span>
  );

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Profile Photo */}
          <div className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
          }`}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-hero rounded-2xl transform rotate-3 opacity-20" />
              <img
                src={profilePhoto}
                alt="Alex Morgan"
                className="relative z-10 rounded-2xl shadow-card w-full max-w-md mx-auto hover:shadow-elegant transition-all duration-500 hover:scale-105"
              />
            </div>
          </div>

          {/* Bio Content */}
          <div className={`transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
          }`}>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 text-foreground">
              About Me
            </h2>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm a passionate <HighlightedText>Developer</HighlightedText> and{' '}
                <HighlightedText>Designer</HighlightedText> with over 5 years of experience 
                crafting digital experiences that push the boundaries of what's possible on the web.
              </p>
              
              <p>
                My journey began in graphic design, but I quickly fell in love with code. 
                Today, I bridge the gap between beautiful design and robust functionality, 
                creating solutions that are not just visually stunning but technically excellent.
              </p>
              
              <p>
                As a <HighlightedText>Creative Technologist</HighlightedText>, I specialize in 
                React, TypeScript, and modern web technologies. I believe in the power of 
                <HighlightedText>Interactive Design</HighlightedText> to tell stories and 
                create meaningful connections between brands and users.
              </p>
              
              <p>
                When I'm not coding, you'll find me exploring new design trends, contributing 
                to open-source projects, or mentoring the next generation of{' '}
                <HighlightedText>Digital Creators</HighlightedText>.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-border">
              <div className="text-center">
                <div className="text-3xl font-display font-bold text-primary mb-2">50+</div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-display font-bold text-accent mb-2">5+</div>
                <div className="text-sm text-muted-foreground">Years</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-display font-bold text-primary mb-2">20+</div>
                <div className="text-sm text-muted-foreground">Clients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
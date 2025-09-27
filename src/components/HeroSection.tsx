import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { KineticText } from './KineticText';
import { ArrowDown, Eye } from 'lucide-react';
import heroBackground from '@/assets/hero-background.jpg';

export const HeroSection = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
      </div>

      {/* Floating Shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-glow rounded-full opacity-20 float-animation" />
        <div className="absolute top-3/4 right-1/4 w-48 h-48 bg-primary/20 rounded-full opacity-30 float-animation" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 right-1/3 w-32 h-32 bg-accent/20 rounded-full opacity-40 float-animation" style={{ animationDelay: '4s' }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
        <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {/* Name */}
          <h1 className="text-hero mb-6">
            <KineticText text="Alex Morgan" delay={800} />
          </h1>
          
          {/* Tagline */}
          <div className="mb-12">
            <KineticText 
              text="Creative Developer & Digital Architect" 
              className="text-2xl md:text-4xl font-display font-medium text-muted-foreground"
              delay={1500}
            />
          </div>

          {/* Description */}
          <p className={`text-xl text-muted-foreground max-w-2xl mx-auto mb-12 transition-all duration-700 delay-2000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            Crafting digital experiences that blend bold design with seamless functionality. 
            Where creativity meets code.
          </p>

          {/* CTA Button */}
          <div className={`transition-all duration-700 delay-2500 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            <Button
              onClick={scrollToProjects}
              variant="hero"
              size="lg"
              className="ripple-button px-8 py-4 text-lg font-semibold rounded-full"
            >
              <Eye className="mr-2 h-5 w-5" />
              View My Work
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-700 delay-3000 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <ArrowDown className="h-6 w-6 text-muted-foreground animate-bounce" />
        </div>
      </div>
    </section>
  );
};
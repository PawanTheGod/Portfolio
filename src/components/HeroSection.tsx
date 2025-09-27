import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { KineticText } from './KineticText';
import { ArrowDown, Eye } from 'lucide-react';
import { LazyImage } from './LazyImage';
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
    <header role="banner" className="relative min-h-screen flex items-center justify-center overflow-hidden"
            aria-label="Alex Morgan - Creative Developer Portfolio Hero Section">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-30">
        <LazyImage
          src={heroBackground}
          alt="Abstract geometric background with floating shapes and particles"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
      </div>

      {/* Floating Shapes */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-48 md:w-64 h-48 md:h-64 bg-gradient-glow rounded-full opacity-20 float-animation" />
        <div className="absolute top-3/4 right-1/4 w-32 md:w-48 h-32 md:h-48 bg-primary/20 rounded-full opacity-30 float-animation" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 right-1/3 w-24 md:w-32 h-24 md:h-32 bg-accent/20 rounded-full opacity-40 float-animation" style={{ animationDelay: '4s' }} />
      </div>

      {/* Main Content */}
      <main className="relative z-10 text-center max-w-6xl mx-auto px-4 md:px-6">
        <div className={`transition-all duration-1000 ease-out ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          {/* Name */}
          <h1 className="text-hero mb-4 md:mb-6">
            <KineticText text="Alex Morgan" delay={800} />
          </h1>
          
          {/* Tagline */}
          <div className="mb-8 md:mb-12">
            <KineticText 
              text="Creative Developer & Digital Architect" 
              className="text-xl md:text-2xl lg:text-4xl font-display font-medium text-muted-foreground"
              delay={1500}
            />
          </div>

          {/* Description */}
          <p className={`text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 md:mb-12 leading-relaxed transition-all duration-700 ease-out delay-2000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            Crafting digital experiences that blend bold design with seamless functionality. 
            Where creativity meets code.
          </p>

          {/* CTA Button */}
          <div className={`transition-all duration-700 ease-out delay-2500 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            <Button
              onClick={scrollToProjects}
              variant="hero"
              size="lg"
              className="ripple-button px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-semibold rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              aria-label="Navigate to portfolio projects section"
            >
              <Eye className="mr-2 h-4 md:h-5 w-4 md:w-5" aria-hidden="true" />
              View My Work
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className={`absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-700 ease-out delay-3000 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <ArrowDown className="h-5 md:h-6 w-5 md:w-6 text-muted-foreground animate-bounce" aria-hidden="true" />
          <span className="sr-only">Scroll down to view content</span>
        </div>
      </main>
    </header>
  );
};
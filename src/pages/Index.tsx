import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { SkillsSection } from '@/components/SkillsSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { ContactSection } from '@/components/ContactSection';
import { TopNav } from '@/components/TopNav';
import { CertificationGallerySection } from '@/components/CertificationGallerySection';

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopNav />
      <HeroSection />
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="section-divider" />
      </div>
      <AboutSection />
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="section-divider" />
      </div>
      <ProjectsSection />
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="section-divider" />
      </div>
      <SkillsSection />
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="section-divider" />
      </div>
      <CertificationGallerySection />
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="section-divider" />
      </div>
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
};

export default Index;

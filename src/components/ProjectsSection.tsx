import { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LazyImage } from './LazyImage';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { ExternalLink, Github } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'A modern, responsive e-commerce platform built with React, TypeScript, and Stripe integration. Features include real-time inventory, advanced search, and seamless checkout.',
    tags: ['React', 'TypeScript', 'Stripe', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    id: '2',
    title: 'AI-Powered Analytics Dashboard',
    description: 'Interactive dashboard with real-time data visualization, predictive analytics, and customizable reports. Built with modern web technologies and AI integration.',
    tags: ['React', 'D3.js', 'Python', 'AI/ML'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    id: '3',
    title: 'Brand Identity System',
    description: 'Complete brand identity redesign including logo, color palette, typography, and digital assets. Modern, minimalist approach with strong visual impact.',
    tags: ['Branding', 'UI/UX', 'Figma', 'Adobe Creative Suite'],
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop',
    featured: false,
  },
  {
    id: '4',
    title: 'Mobile Fitness App',
    description: 'Cross-platform mobile app with workout tracking, social features, and personalized training plans. Built with React Native and Firebase.',
    tags: ['React Native', 'Firebase', 'Mobile', 'Health Tech'],
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
    liveUrl: 'https://example.com',
    featured: false,
  },
  {
    id: '5',
    title: 'Interactive Portfolio',
    description: 'Award-winning portfolio website with advanced animations, 3D elements, and immersive storytelling. Showcases creative and technical capabilities.',
    tags: ['Three.js', 'GSAP', 'WebGL', 'Creative Coding'],
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop',
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    id: '6',
    title: 'SaaS Platform',
    description: 'Full-stack SaaS application with user management, subscription billing, and comprehensive admin dashboard. Scalable architecture with modern tech stack.',
    tags: ['Next.js', 'PostgreSQL', 'Stripe', 'AWS'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    liveUrl: 'https://example.com',
    featured: false,
  },
];

export const ProjectsSection = () => {
  const { isVisible, elementRef } = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <section id="projects" ref={elementRef} className="py-16 md:py-32 px-4 md:px-6" aria-labelledby="projects-heading">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-12 md:mb-20 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 id="projects-heading" className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 md:mb-6 gradient-text">
            Featured Work
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A selection of projects that showcase my expertise in design, development, 
            and creative problem-solving.
          </p>
        </div>

        {/* Featured Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16">
          {featuredProjects.map((project, index) => (
            <Card
              key={project.id}
              className={`interactive-card group relative overflow-hidden bg-card border-border/50 hover:border-primary/50 transition-all duration-500 ease-out focus-within:border-primary/50 focus-within:shadow-glow ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              role="article"
              aria-label={`Project: ${project.title}`}
            >
              {/* Project Image */}
              <div className="relative h-48 md:h-64 overflow-hidden">
                <LazyImage
                  src={project.image}
                  alt={`Screenshot of ${project.title} project showcasing ${project.description.split('.')[0].toLowerCase()}`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Hover Actions */}
                <div className={`absolute inset-0 flex items-center justify-center gap-4 transition-all duration-500 ease-out ${
                  hoveredProject === project.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-primary text-primary-foreground p-3 rounded-full hover:bg-primary/90 hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                      aria-label={`View live ${project.title} project`}
                    >
                      <ExternalLink className="h-5 w-5" aria-hidden="true" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-secondary text-secondary-foreground p-3 rounded-full hover:bg-secondary/90 hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 focus:ring-offset-background"
                      aria-label={`View ${project.title} source code on GitHub`}
                    >
                      <Github className="h-5 w-5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-4 md:p-6">
                <h3 className="text-xl md:text-2xl font-display font-bold mb-2 md:mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground mb-3 md:mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="bg-secondary/50 text-secondary-foreground hover:bg-primary hover:text-primary-foreground hover:scale-105 transition-all duration-300 text-xs md:text-sm"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Other Projects */}
        <div className={`transition-all duration-1000 ease-out delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h3 className="text-2xl md:text-3xl font-display font-bold mb-6 md:mb-8 text-center">
            More Projects
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <Card
                key={project.id}
                className={`interactive-card group relative overflow-hidden bg-card/50 border-border/30 hover:border-accent/50 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${(index + featuredProjects.length) * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                </div>
                
                <div className="p-4">
                  <h4 className="text-lg font-display font-semibold mb-2 text-foreground">
                    {project.title}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1">
                    {project.tags.slice(0, 3).map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="text-xs border-border/50"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

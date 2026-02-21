import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LazyImage } from './LazyImage';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { ArrowUpRight, ExternalLink, Github, Sparkles } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  status: 'Live' | 'Case Study' | 'In Progress';
  featured: boolean;
  liveUrl?: string;
  repoUrl?: string;
}

const projects: Project[] = [
  {
    id: '0',
    title: 'ProjexWorks (Startup)',
    description:
      'Startup platform at projexworks.in. Production setup uses Hostinger domain management with backend services deployed on Render.',
    tags: ['Startup', 'Render', 'Hostinger', 'Production'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop',
    status: 'Live',
    featured: true,
    liveUrl: 'https://projexworks.in/',
  },
  {
    id: '1',
    title: 'Agent-Based AI Nurse',
    description:
      'React + TypeScript healthcare platform for patient monitoring, realtime chat, and alert-driven visibility layers for medical workflows.',
    tags: ['React', 'TypeScript', 'Firebase', 'Healthcare'],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=800&fit=crop',
    status: 'In Progress',
    featured: true,
    repoUrl: 'https://github.com/PawanTheGod/AiNurseUi',
  },
  {
    id: '2',
    title: 'Multi-Personality Multilingual AI Chatbot',
    description:
      'Generative AI chatbot supporting personality-driven interactions and multilingual context switching for richer conversational experiences.',
    tags: ['GenAI', 'Python', 'NLP', 'Prompt Design'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=800&fit=crop',
    status: 'Case Study',
    featured: true,
    liveUrl: 'https://chatllmbypawan.vercel.app/',
  },
  {
    id: '3',
    title: 'Emotion-Based Music Recommender',
    description:
      'System that detects facial emotion and maps music recommendations in Hindi and English through AI-based classification logic.',
    tags: ['TensorFlow', 'Computer Vision', 'Spotify', 'Python'],
    image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1200&h=800&fit=crop',
    status: 'Case Study',
    featured: false,
  },
  {
    id: '4',
    title: 'IoT Smart Monitoring System',
    description:
      'End-to-end monitoring architecture for sensor data capture, live dashboards, and practical alerting workflows.',
    tags: ['IoT', 'Dashboards', 'Realtime Data', 'Analytics'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=800&fit=crop',
    status: 'Case Study',
    featured: false,
  },
  {
    id: '5',
    title: 'VibeCheckArena Event Platform',
    description:
      'ACM event web platform optimized for accessibility, cleaner UX, and better engagement across chapter activities.',
    tags: ['React', 'Accessibility', 'UI Engineering'],
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200&h=800&fit=crop',
    status: 'Live',
    featured: false,
    liveUrl: 'https://vibecheckbyacm.vercel.app/',
  },
  {
    id: '6',
    title: 'FPS Shooting Browser Game',
    description:
      'Browser FPS prototype built with optimized JavaScript gameplay loops and responsive controls.',
    tags: ['JavaScript', 'Game Loop', 'Performance'],
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&h=800&fit=crop',
    status: 'Case Study',
    featured: false,
  },
];

export const ProjectsSection = () => {
  const { isVisible, elementRef } = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" ref={elementRef} className="py-20 md:py-28 px-4 md:px-8" aria-labelledby="projects-heading">
      <div className="max-w-7xl mx-auto">
        <div
          className={`mb-12 md:mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="section-eyebrow mb-4">Selected Work</p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <h2 id="projects-heading" className="section-title max-w-3xl">
              Portfolio systems with <span className="gradient-text">real implementation depth</span>
            </h2>
            <p className="max-w-xl text-muted-foreground text-base md:text-lg">
              Each project combines strong UI thinking with backend reliability and measurable product goals.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 mb-10 md:mb-12">
          {featuredProjects.map((project, index) => (
            <Card
              key={project.id}
              className={`interactive-card surface-card overflow-hidden transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 180}ms` }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="relative h-64 md:h-72 overflow-hidden">
                <LazyImage
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" />
                <div className="absolute top-4 left-4 rounded-full morph-island bg-black/45 text-white text-xs px-3 py-1">
                  {project.status}
                </div>
                <div
                  className={`absolute bottom-4 right-4 rounded-full bg-white text-black p-2 transition-all duration-300 ${
                    hoveredProject === project.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                  }`}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>

              <div className="p-5 md:p-6">
                <h3 className="text-2xl font-display font-bold mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="morph-island-soft bg-secondary/65 text-secondary-foreground">
                      {tag}
                    </Badge>
                  ))}
                </div>
                {(project.liveUrl || project.repoUrl) && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-border/80 morph-island bg-background/70 px-3 py-1.5 text-xs hover:bg-secondary transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        View Live
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-border/80 morph-island bg-background/70 px-3 py-1.5 text-xs hover:bg-secondary transition-colors"
                      >
                        <Github className="h-3.5 w-3.5" />
                        View Repo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>

        <div className="mb-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-border/80 morph-island bg-background/75 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Personal Projects
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {otherProjects.map((project, index) => (
            <Card
              key={project.id}
              className={`surface-card hover-float-soft p-4 md:p-5 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${(index + 2) * 90}ms` }}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <h4 className="text-lg md:text-xl font-display font-semibold">{project.title}</h4>
                <span className="text-xs rounded-full morph-island bg-primary/10 text-primary px-2 py-1 whitespace-nowrap flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  {project.status}
                </span>
              </div>
              <p className="text-sm md:text-base text-muted-foreground mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="morph-island-soft border-border/80">
                    {tag}
                  </Badge>
                ))}
              </div>
              {(project.liveUrl || project.repoUrl) && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border/80 morph-island bg-background/70 px-3 py-1.5 text-xs hover:bg-secondary transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      View Live
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border/80 morph-island bg-background/70 px-3 py-1.5 text-xs hover:bg-secondary transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" />
                      View Repo
                    </a>
                  )}
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

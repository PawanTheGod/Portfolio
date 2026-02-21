import { type ElementType, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { Brain, Cloud, Code2, Database, GitBranch, Layers, RadioTower, Workflow } from 'lucide-react';

interface Skill {
  id: string;
  name: string;
  icon: ElementType;
  category: string;
  level: number;
  description: string;
  tools: string[];
}

const skills: Skill[] = [
  {
    id: '1',
    name: 'Frontend Systems',
    icon: Code2,
    category: 'Engineering',
    level: 88,
    description: 'Responsive interfaces, component architecture, and production-focused UI implementation.',
    tools: ['React', 'TypeScript', 'Next.js', 'Tailwind'],
  },
  {
    id: '2',
    name: 'Backend Foundations',
    icon: Layers,
    category: 'Engineering',
    level: 84,
    description: 'API design and service workflows using modern Python and Node ecosystems.',
    tools: ['Python', 'Django', 'Flask', 'Node.js'],
  },
  {
    id: '3',
    name: 'AI Integration',
    icon: Brain,
    category: 'AI/ML',
    level: 86,
    description: 'Applied AI workflows including chatbot logic, recommendations, and model-driven features.',
    tools: ['TensorFlow', 'Prompt Engineering', 'GenAI', 'NLP'],
  },
  {
    id: '4',
    name: 'Cloud Deployment',
    icon: Cloud,
    category: 'Cloud',
    level: 79,
    description: 'Cloud-first architecture and secure deployment strategy across major platforms.',
    tools: ['Azure', 'AWS', 'Oracle Cloud', 'Firebase'],
  },
  {
    id: '5',
    name: 'Databases',
    icon: Database,
    category: 'Data',
    level: 82,
    description: 'Data modeling and storage implementation for realtime and transactional workloads.',
    tools: ['MySQL', 'MongoDB', 'Oracle DB', 'SQL'],
  },
  {
    id: '6',
    name: 'IoT and Realtime',
    icon: RadioTower,
    category: 'Systems',
    level: 80,
    description: 'Sensor integration and realtime data pipelines for monitoring use cases.',
    tools: ['IoT Pipelines', 'Sensor Data', 'Realtime Alerts', 'Dashboards'],
  },
  {
    id: '7',
    name: 'Delivery Workflow',
    icon: Workflow,
    category: 'Process',
    level: 83,
    description: 'Project lifecycle execution with structured testing, delivery velocity, and maintainability.',
    tools: ['Agile', 'Selenium', 'Testing', 'Documentation'],
  },
  {
    id: '8',
    name: 'Collaboration',
    icon: GitBranch,
    category: 'Leadership',
    level: 79,
    description: 'Cross-team coordination, student leadership, and execution under practical constraints.',
    tools: ['Git/GitHub', 'ACM Chapter', 'SP & IR', 'Mentoring'],
  },
];

export const SkillsSection = () => {
  const { isVisible, elementRef } = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  return (
    <section id="skills" ref={elementRef} className="py-20 md:py-28 px-4 md:px-8" aria-labelledby="skills-heading">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-12 md:mb-14 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="section-eyebrow mb-4">Capabilities</p>
          <h2 id="skills-heading" className="section-title mb-5">
            A stack tuned for <span className="gradient-text">shipping products</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto">
            Strong in execution from interface to infrastructure, with applied AI as a core differentiator.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-5">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <Card
                key={skill.id}
                className={`surface-card hover-float-soft p-5 interactive-card transition-all duration-500 ${
                  activeSkill === skill.id ? 'border-primary/70 shadow-glow' : ''
                } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 80}ms` }}
                onMouseEnter={() => setActiveSkill(skill.id)}
                onMouseLeave={() => setActiveSkill(null)}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent text-white flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <Badge variant="outline" className="text-xs morph-island-soft border-border/80">
                    {skill.category}
                  </Badge>
                </div>

                <h3 className="text-lg font-display font-semibold mb-2">{skill.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{skill.description}</p>

                <div className="mb-4">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Proficiency</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                      style={{ width: isVisible ? `${skill.level}%` : '0%' }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {skill.tools.slice(0, 3).map((tool) => (
                    <Badge key={tool} variant="secondary" className="text-xs morph-island-soft bg-secondary/65">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

import { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Code, 
  Palette, 
  Database, 
  Smartphone, 
  Cloud, 
  Zap,
  Brain,
  Users,
  Star
} from 'lucide-react';

interface Skill {
  id: string;
  name: string;
  icon: React.ElementType;
  category: string;
  level: number;
  description: string;
  tools: string[];
}

const skills: Skill[] = [
  {
    id: '1',
    name: 'Frontend Development',
    icon: Code,
    category: 'Development',
    level: 95,
    description: 'Building responsive, interactive web applications with modern frameworks and best practices.',
    tools: ['React', 'TypeScript', 'Next.js', 'Vue.js', 'Tailwind CSS']
  },
  {
    id: '2',
    name: 'UI/UX Design',
    icon: Palette,
    category: 'Design',
    level: 90,
    description: 'Creating intuitive, user-centered designs that balance aesthetics with functionality.',
    tools: ['Figma', 'Adobe Creative Suite', 'Sketch', 'Principle', 'Framer']
  },
  {
    id: '3',
    name: 'Backend Development',
    icon: Database,
    category: 'Development',
    level: 85,
    description: 'Developing scalable server-side applications and APIs with modern technologies.',
    tools: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'GraphQL']
  },
  {
    id: '4',
    name: 'Mobile Development',
    icon: Smartphone,
    category: 'Development',
    level: 80,
    description: 'Building cross-platform mobile applications with native performance.',
    tools: ['React Native', 'Flutter', 'iOS', 'Android', 'Expo']
  },
  {
    id: '5',
    name: 'Cloud & DevOps',
    icon: Cloud,
    category: 'Infrastructure',
    level: 75,
    description: 'Deploying and managing applications in cloud environments with CI/CD pipelines.',
    tools: ['AWS', 'Docker', 'Kubernetes', 'Vercel', 'GitHub Actions']
  },
  {
    id: '6',
    name: 'Creative Coding',
    icon: Zap,
    category: 'Creative',
    level: 85,
    description: 'Bringing designs to life with animations, interactions, and visual effects.',
    tools: ['Three.js', 'GSAP', 'WebGL', 'Canvas API', 'Lottie']
  },
  {
    id: '7',
    name: 'AI & Machine Learning',
    icon: Brain,
    category: 'Technology',
    level: 70,
    description: 'Integrating AI capabilities into applications and exploring emerging technologies.',
    tools: ['OpenAI API', 'TensorFlow', 'Python', 'Langchain', 'Prompt Engineering']
  },
  {
    id: '8',
    name: 'Team Leadership',
    icon: Users,
    category: 'Management',
    level: 88,
    description: 'Leading cross-functional teams and mentoring developers to achieve project goals.',
    tools: ['Agile', 'Scrum', 'Mentoring', 'Code Review', 'Team Building']
  }
];

export const SkillsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const categories = [...new Set(skills.map(skill => skill.category))];

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-card/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6 gradient-text">
            Skills & Expertise
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit built through years of experience and continuous learning
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {skills.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <Card
                key={skill.id}
                className={`interactive-card group relative overflow-hidden bg-card border-border/50 hover:border-primary/50 cursor-pointer transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                } ${activeSkill === skill.id ? 'ring-2 ring-primary shadow-glow' : ''}`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onMouseEnter={() => setActiveSkill(skill.id)}
                onMouseLeave={() => setActiveSkill(null)}
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative p-6">
                  {/* Icon */}
                  <div className="mb-4">
                    <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="h-6 w-6 text-primary-foreground" />
                    </div>
                  </div>

                  {/* Skill Info */}
                  <div className="mb-4">
                    <h3 className="text-lg font-display font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                      {skill.name}
                    </h3>
                    <Badge variant="outline" className="text-xs">
                      {skill.category}
                    </Badge>
                  </div>

                  {/* Level Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-muted-foreground">Proficiency</span>
                      <span className="text-sm font-semibold text-foreground">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-gradient-hero h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ 
                          width: isVisible ? `${skill.level}%` : '0%',
                          transitionDelay: `${index * 100 + 500}ms`
                        }}
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {skill.description}
                  </p>

                  {/* Tools (visible on hover) */}
                  <div className={`mt-4 transition-all duration-300 ${
                    activeSkill === skill.id ? 'opacity-100 max-h-20' : 'opacity-0 max-h-0'
                  } overflow-hidden`}>
                    <div className="flex flex-wrap gap-1">
                      {skill.tools.slice(0, 3).map((tool) => (
                        <Badge
                          key={tool}
                          variant="secondary"
                          className="text-xs bg-secondary/50"
                        >
                          {tool}
                        </Badge>
                      ))}
                      {skill.tools.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{skill.tools.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Skill Categories Summary */}
        <div className={`transition-all duration-1000 delay-800 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => {
              const categorySkills = skills.filter(skill => skill.category === category);
              const avgLevel = Math.round(
                categorySkills.reduce((sum, skill) => sum + skill.level, 0) / categorySkills.length
              );
              
              return (
                <div key={category} className="text-center p-6 rounded-lg bg-muted/30">
                  <div className="flex items-center justify-center mb-2">
                    <Star className="h-5 w-5 text-primary mr-2" />
                    <h4 className="font-display font-semibold text-foreground">
                      {category}
                    </h4>
                  </div>
                  <div className="text-2xl font-bold text-primary mb-1">
                    {avgLevel}%
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {categorySkills.length} skill{categorySkills.length !== 1 ? 's' : ''}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
import { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Product Manager',
    company: 'TechFlow Inc.',
    content: 'Alex transformed our vision into a stunning, functional platform that exceeded all expectations. His attention to detail and creative problem-solving skills are unmatched.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face'
  },
  {
    id: '2',
    name: 'Marcus Rodriguez',
    role: 'CEO',
    company: 'Innovate Solutions',
    content: 'Working with Alex was a game-changer for our startup. He delivered a beautiful, scalable solution that helped us secure our Series A funding.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face'
  },
  {
    id: '3',
    name: 'Emily Watson',
    role: 'Design Director',
    company: 'Creative Labs',
    content: 'Alex has an incredible ability to bridge design and development. His work is not just technically excellent but visually stunning and user-focused.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face'
  }
];

const achievements = [
  {
    id: '1',
    title: 'Awwwards Site of the Day',
    description: 'Interactive portfolio website recognized for excellence in design and development',
    year: '2024'
  },
  {
    id: '2',
    title: 'CSS Design Awards',
    description: 'Multiple wins for innovative web design and user experience',
    year: '2023'
  },
  {
    id: '3',
    title: 'Developer Conference Speaker',
    description: 'Keynote presentations on modern web development and creative coding',
    year: '2023'
  },
  {
    id: '4',
    title: 'Open Source Contributor',
    description: 'Active contributor to popular React and design system libraries',
    year: 'Ongoing'
  }
];

export const TestimonialsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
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

  return (
    <section ref={sectionRef} className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6 gradient-text">
            What People Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Trusted by startups, agencies, and enterprises to deliver exceptional digital experiences
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.id}
              className={`relative p-8 bg-card border-border/50 hover:border-primary/50 transition-all duration-700 hover:shadow-glow ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-20">
                <Quote className="h-8 w-8 text-primary" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-foreground text-lg leading-relaxed mb-6 font-medium">
                "{testimonial.content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Achievements */}
        <div className={`transition-all duration-1000 delay-600 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h3 className="text-3xl font-display font-bold text-center mb-12">
            Recognition & Achievements
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <Card
                key={achievement.id}
                className={`p-6 bg-card/50 border-border/30 hover:border-accent/50 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                }`}
                style={{ transitionDelay: `${(index + 3) * 150}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <h4 className="font-display font-semibold text-lg text-foreground">
                    {achievement.title}
                  </h4>
                  <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {achievement.year}
                  </span>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {achievement.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
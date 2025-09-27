import { useEffect, useRef, useState } from 'react';
import { Card } from '@/components/ui/card';
import { LazyImage } from './LazyImage';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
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
  const { isVisible, elementRef } = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });

  return (
    <section ref={elementRef} className="py-16 md:py-32 px-4 md:px-6" aria-labelledby="testimonials-heading">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-12 md:mb-20 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 id="testimonials-heading" className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 md:mb-6 gradient-text">
            What People Say
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Trusted by startups, agencies, and enterprises to deliver exceptional digital experiences
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-20">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.id}
              className={`relative p-6 md:p-8 bg-card border-border/50 hover:border-primary/50 hover:shadow-glow focus-within:border-primary/50 focus-within:shadow-glow transition-all duration-700 ease-out group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Quote Icon */}
              <div className="absolute top-4 md:top-6 right-4 md:right-6 opacity-20 group-hover:opacity-30 transition-opacity duration-300">
                <Quote className="h-6 md:h-8 w-6 md:w-8 text-primary" aria-hidden="true" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4 md:mb-6" role="img" aria-label={`${testimonial.rating} out of 5 stars`}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-3 md:h-4 w-3 md:w-4 fill-primary text-primary group-hover:scale-110 transition-transform duration-300" style={{ transitionDelay: `${i * 50}ms` }} />
                ))}
              </div>

              {/* Content */}
              <blockquote className="text-foreground text-base md:text-lg leading-relaxed mb-4 md:mb-6 font-medium">
                "{testimonial.content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3 md:gap-4">
                <LazyImage
                  src={testimonial.image}
                  alt={`Portrait of ${testimonial.name}, ${testimonial.role} at ${testimonial.company}`}
                  className="w-10 md:w-12 h-10 md:h-12 rounded-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div>
                  <div className="font-semibold text-foreground text-sm md:text-base">{testimonial.name}</div>
                  <div className="text-xs md:text-sm text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Achievements */}
        <div className={`transition-all duration-1000 ease-out delay-600 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h3 className="text-2xl md:text-3xl font-display font-bold text-center mb-8 md:mb-12">
            Recognition & Achievements
          </h3>
          
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            {achievements.map((achievement, index) => (
              <Card
                key={achievement.id}
                className={`p-4 md:p-6 bg-card/50 border-border/30 hover:border-accent/50 hover:shadow-glow focus-within:border-accent/50 focus-within:shadow-glow transition-all duration-500 ease-out group ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                }`}
                style={{ transitionDelay: `${(index + 3) * 150}ms` }}
              >
                <div className="flex items-start justify-between mb-3 md:mb-4">
                  <h4 className="font-display font-semibold text-base md:text-lg text-foreground group-hover:text-primary transition-colors duration-300">
                    {achievement.title}
                  </h4>
                  <span className="text-xs md:text-sm font-medium text-primary bg-primary/10 px-2 md:px-3 py-1 rounded-full whitespace-nowrap ml-2 group-hover:bg-primary/20 transition-colors duration-300">
                    {achievement.year}
                  </span>
                </div>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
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
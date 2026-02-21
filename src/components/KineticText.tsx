import { useEffect, useState } from 'react';

interface KineticTextProps {
  text: string;
  className?: string;
  delay?: number;
  highlightFirstLetter?: boolean;
}

export const KineticText = ({ text, className = '', delay = 0, highlightFirstLetter = false }: KineticTextProps) => {
  const [animatedLetters, setAnimatedLetters] = useState<boolean[]>([]);

  useEffect(() => {
    const letters = text.split('');
    const timeouts: NodeJS.Timeout[] = [];

    letters.forEach((_, index) => {
      const timeout = setTimeout(() => {
        setAnimatedLetters(prev => {
          const newState = [...prev];
          newState[index] = true;
          return newState;
        });
      }, delay + index * 100);
      
      timeouts.push(timeout);
    });

    return () => {
      timeouts.forEach(timeout => clearTimeout(timeout));
    };
  }, [text, delay]);

  return (
    <span className={className}>
      {text.split('').map((letter, index) => (
        <span
          key={index}
          id={highlightFirstLetter && index === 0 ? 'highlight-letter' : undefined}
          className={`kinetic-letter inline-block transition-all duration-700 ${
            animatedLetters[index]
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
          style={{
            transitionDelay: `${index * 0.1}s`,
          }}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </span>
      ))}
    </span>
  );
};
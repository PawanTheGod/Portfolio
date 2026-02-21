import { useEffect, useState, useRef, useCallback } from 'react';

interface Shard {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  speed: number;
  orbitRadius: number;
  orbitAngle: number;
  orbitSpeed: number;
  phase: 'entering' | 'orbiting';
  delay: number;
  targetX: number;
  targetY: number;
}

export const AnimatedShards = () => {
  const [shards, setShards] = useState<Shard[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const animationRef = useRef<number>();

  // Handle window resize
  const updateDimensions = useCallback(() => {
    setDimensions({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  }, []);

  useEffect(() => {
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, [updateDimensions]);

  useEffect(() => {
    if (dimensions.width === 0) return;

    const centerX = dimensions.width / 2;
    const centerY = dimensions.height / 2;

    // Initialize shards with random starting positions around the edges
    const initialShards: Shard[] = Array.from({ length: 6 }, (_, i) => {
      const angle = (i / 6) * 2 * Math.PI;
      const startRadius = Math.max(dimensions.width, dimensions.height) * 0.8;
      const startX = centerX + Math.cos(angle) * startRadius;
      const startY = centerY + Math.sin(angle) * startRadius;

      return {
        id: i,
        x: startX,
        y: startY,
        targetX: centerX,
        targetY: centerY,
        rotation: Math.random() * 360,
        scale: 0.6 + Math.random() * 0.6,
        speed: 3 + Math.random() * 2,
        orbitRadius: 150 + Math.random() * 200,
        orbitAngle: (i * 60) + Math.random() * 30,
        orbitSpeed: 0.4 + Math.random() * 0.3,
        phase: 'entering',
        delay: i * 300,
      };
    });

    setShards(initialShards);
    
    const timer = setTimeout(() => setIsLoaded(true), 800);
    return () => clearTimeout(timer);
  }, [dimensions]);

  useEffect(() => {
    if (!isLoaded || shards.length === 0) return;

    const animate = () => {
      setShards(prevShards => 
        prevShards.map(shard => {
          const centerX = dimensions.width / 2;
          const centerY = dimensions.height / 2;

          if (shard.phase === 'entering') {
            const dx = centerX - shard.x;
            const dy = centerY - shard.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 80) {
              return {
                ...shard,
                phase: 'orbiting',
                x: centerX,
                y: centerY,
              };
            }
            
            const moveX = (dx / distance) * shard.speed;
            const moveY = (dy / distance) * shard.speed;
            
            return {
              ...shard,
              x: shard.x + moveX,
              y: shard.y + moveY,
              rotation: shard.rotation + 12,
            };
          } else {
            const newAngle = shard.orbitAngle + shard.orbitSpeed;
            const newX = centerX + Math.cos(newAngle * Math.PI / 180) * shard.orbitRadius;
            const newY = centerY + Math.sin(newAngle * Math.PI / 180) * shard.orbitRadius;
            
            return {
              ...shard,
              x: newX,
              y: newY,
              orbitAngle: newAngle,
              rotation: shard.rotation + 1.5,
            };
          }
        })
      );

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isLoaded, shards.length, dimensions]);

  // Enhanced Shuriken/shard SVG shape
  const ShardShape = ({ className, size = 20 }: { className?: string; size?: number }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      {/* Outer sharp points */}
      <path
        d="M12 1L16 8L23 12L16 16L12 23L8 16L1 12L8 8L12 1Z"
        fill="currentColor"
        fillOpacity="0.9"
      />
      {/* Inner core */}
      <path
        d="M12 5L15 10L20 12L15 14L12 19L9 14L4 12L9 10L12 5Z"
        fill="currentColor"
        fillOpacity="0.6"
      />
      {/* Center dot */}
      <circle
        cx="12"
        cy="12"
        r="2"
        fill="currentColor"
        fillOpacity="1"
      />
    </svg>
  );

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Main shards */}
      {shards.map((shard) => (
        <div
          key={shard.id}
          className={`absolute transition-all duration-1000 ease-out ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            left: shard.x - 12,
            top: shard.y - 12,
            transform: `rotate(${shard.rotation}deg) scale(${shard.scale})`,
            transitionDelay: `${shard.delay}ms`,
            filter: 'drop-shadow(0 0 8px hsl(var(--primary-glow) / 0.8))',
          }}
        >
          <ShardShape 
            className="text-primary" 
            size={24}
          />
          
          {/* Trailing glow effect */}
          <div
            className="absolute inset-0 -z-10"
            style={{
              background: 'radial-gradient(circle, hsl(var(--primary-glow) / 0.4) 0%, transparent 70%)',
              transform: 'scale(2)',
            }}
          />
        </div>
      ))}
      
      {/* Smaller orbiting particles */}
      {isLoaded && Array.from({ length: 8 }).map((_, i) => (
        <div
          key={`mini-shard-${i}`}
          className="absolute opacity-60"
          style={{
            left: '50%',
            top: '50%',
            animation: `shardOrbit ${15 + i * 2}s linear infinite`,
            animationDelay: `${i * 0.5}s`,
            transform: `rotate(${i * 45}deg) translateX(${100 + i * 20}px) rotate(-${i * 45}deg)`,
          }}
        >
          <ShardShape 
            className="text-accent" 
            size={12}
          />
        </div>
      ))}
      
      {/* Atmospheric particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={`particle-${i}`}
            className={`absolute particle-trail transition-opacity duration-2000 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              left: `${10 + (i * 6) % 80}%`,
              top: `${10 + (i * 7) % 80}%`,
              animationDelay: `${i * 400}ms`,
            }}
          >
            <div 
              className="w-1 h-1 bg-primary/40 rounded-full"
              style={{
                animation: `particlePulse ${2 + (i % 3)}s ease-in-out infinite`,
                animationDelay: `${i * 200}ms`,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
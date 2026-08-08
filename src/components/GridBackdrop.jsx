import { useMemo } from 'react';

// Deterministic pseudo-random particles so the layout doesn't shift on re-render
function useParticles(count) {
  return useMemo(() => {
    let seed = 42;
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      top: rand() * 100,
      left: rand() * 100,
      size: rand() > 0.85 ? 3 : 2,
      delay: rand() * 6,
      duration: 4 + rand() * 4,
    }));
  }, [count]);
}

export default function GridBackdrop() {
  const particles = useParticles(28);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Perspective grid floor */}
      <div
        className="absolute inset-x-0 bottom-0 h-[60%] opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(rgba(45,212,191,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(45,212,191,0.12) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'linear-gradient(to top, black, transparent)',
          WebkitMaskImage: 'linear-gradient(to top, black, transparent)',
          transform: 'perspective(500px) rotateX(60deg)',
          transformOrigin: 'bottom',
        }}
      />
      {/* Ambient glow */}
      <div className="absolute left-1/2 top-[55%] h-[300px] w-[80%] -translate-x-1/2 rounded-full bg-teal/10 blur-[120px]" />

      {/* Floating particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full bg-teal/70 animate-float"
          style={{
            top: `${p.top}%`,
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            boxShadow: '0 0 6px rgba(45,212,191,0.8)',
          }}
        />
      ))}
    </div>
  );
}

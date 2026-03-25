const PARTICLES = [...Array(50)].map((_, idx) => ({
  id: idx,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  size: `${1 + Math.random() * 3}px`,
  delay: `${Math.random() * 4}s`,
}));

export default function ParticleBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {PARTICLES.map((dot) => (
        <span
          key={dot.id}
          className="absolute rounded-full bg-rose-200/60 animate-pulse"
          style={{
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
            animationDelay: dot.delay,
          }}
        />
      ))}
    </div>
  );
}

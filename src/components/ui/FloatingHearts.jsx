import { Heart } from "lucide-react";

const HEARTS = [...Array(14)].map((_, idx) => ({
  id: idx,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  delay: `${Math.random() * 3}s`,
  size: 10 + Math.floor(Math.random() * 16),
}));

export default function FloatingHearts() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {HEARTS.map((heart) => (
        <Heart
          key={heart.id}
          size={heart.size}
          className="absolute text-pink-300/40 animate-pulse"
          style={{ left: heart.left, top: heart.top, animationDelay: heart.delay }}
          fill="currentColor"
        />
      ))}
    </div>
  );
}

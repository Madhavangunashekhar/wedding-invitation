"use client";

interface FloatingParticle {
  id: number;
  size: number;
  left: string;
  top: string;
  delay: string;
  duration: string;
}

const floatingParticles: FloatingParticle[] =
  Array.from({ length: 15 }, (_, index) => ({
    id: index,
    size: 6 + ((index * 7) % 10),
    left: `${(index * 29 + 7) % 100}%`,
    top: `${(index * 47 + 13) % 100}%`,
    delay: `${(index % 6) * 0.8}s`,
    duration: `${7 + (index % 5)}s`,
  }));

export default function FloatingParticles() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute
        inset-0
        overflow-hidden
      "
    >
      {floatingParticles.map((particle) => (
        <span
          key={particle.id}
          className="
            animate-float
            absolute
            rounded-full
            bg-yellow-300/20
          "
          style={{
            width: particle.size,
            height: particle.size,
            left: particle.left,
            top: particle.top,
            animationDelay: particle.delay,
            animationDuration:
              particle.duration,
          }}
        />
      ))}
    </div>
  );
}
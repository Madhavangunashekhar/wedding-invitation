"use client";

import { motion } from "framer-motion";

interface Particle {
  id: number;
  size: number;
  left: string;
  top: string;
  duration: number;
  delay: number;
  distance: number;
}

const particles: Particle[] = Array.from(
  { length: 18 },
  (_, index) => ({
    id: index,
    size: 3 + (index % 3),

    left: `${(index * 37 + 11) % 100}%`,

    top: `${(index * 53 + 7) % 100}%`,

    duration:
      4 + (index % 5) * 0.75,

    delay:
      (index % 6) * 0.35,

    distance:
      10 + (index % 4) * 3,
  })
);

export default function Particles() {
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
      {particles.map((particle, index) => {
        const direction =
          index % 2 === 0 ? 1 : -1;

        return (
          <motion.span
            key={particle.id}
            className="
              absolute
              rounded-full
              bg-[var(--color-gold)]
            "
            style={{
              width: particle.size,
              height: particle.size,
              left: particle.left,
              top: particle.top,
            }}
            animate={{
              y: [
                -particle.distance *
                  direction,
                particle.distance *
                  direction,
                -particle.distance *
                  direction,
              ],

              opacity: [
                0.1,
                0.35,
                0.1,
              ],
            }}
            transition={{
              duration:
                particle.duration,

              delay:
                particle.delay,

              repeat:
                Infinity,

              ease:
                "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
}
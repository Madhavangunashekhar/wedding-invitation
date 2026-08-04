"use client";

import { motion } from "framer-motion";

export default function Particles() {
  return (
    <>
      {Array.from({ length: 18 }).map((_, index) => (
        <motion.span
          key={index}
          className="
            absolute
            rounded-full
            bg-[var(--color-gold)]
            opacity-20
          "
          style={{
            width: 4,
            height: 4,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [-10, 10, -10],
            opacity: [0.1, 0.35, 0.1],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </>
  );
}
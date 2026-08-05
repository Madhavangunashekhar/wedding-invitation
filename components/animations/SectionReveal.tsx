"use client";

import type { ReactNode } from "react";
import {
  motion,
  useReducedMotion,
} from "framer-motion";
import type { Variants } from "framer-motion";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
}

const luxuryEase = [
  0.22,
  1,
  0.36,
  1,
] as const;

export default function SectionReveal({
  children,
  className = "",
  delay = 0,
  distance = 60,
}: SectionRevealProps) {
  const reduceMotion = useReducedMotion();

  const variants: Variants = {
    hidden: reduceMotion
      ? {
          opacity: 1,
          y: 0,
          scale: 1,
        }
      : {
          opacity: 0,
          y: distance,
          scale: 0.985,
        },

    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: reduceMotion ? 0 : 1,
        delay: reduceMotion ? 0 : delay,
        ease: luxuryEase,
      },
    },
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.12,
        margin: "0px 0px -70px 0px",
      }}
      className={`
        relative
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface FadeScaleProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

export default function FadeScale({
  children,
  className = "",
  delay = 0,
  duration = 0.7,
}: FadeScaleProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.94,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        delay,
        duration,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
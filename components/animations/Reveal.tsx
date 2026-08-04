"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
  direction?: "up" | "down" | "left" | "right";
}

export default function Reveal({
  children,
  className = "",
  delay = 0,
  duration = 0.9,
  distance = 40,
  direction = "up",
}: RevealProps) {
  let initial = {};

  switch (direction) {
    case "down":
      initial = {
        opacity: 0,
        y: -distance,
        scale: 0.98,
      };
      break;

    case "left":
      initial = {
        opacity: 0,
        x: distance,
        scale: 0.98,
      };
      break;

    case "right":
      initial = {
        opacity: 0,
        x: -distance,
        scale: 0.98,
      };
      break;

    default:
      initial = {
        opacity: 0,
        y: distance,
        scale: 0.98,
      };
  }

  return (
    <motion.div
      initial={initial}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
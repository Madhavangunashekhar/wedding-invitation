"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

interface MotionProviderProps {
  children: ReactNode;
}

const luxuryEase = [
  0.22,
  1,
  0.36,
  1,
] as const;

export default function MotionProvider({
  children,
}: MotionProviderProps) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{
        duration: 0.65,
        ease: luxuryEase,
      }}
    >
      {children}
    </MotionConfig>
  );
}
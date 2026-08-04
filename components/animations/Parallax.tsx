"use client";

import { ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

export default function Parallax({
  children,
  className = "",
  offset = 80,
}: ParallaxProps) {
  const { scrollY } = useScroll();

  const y = useTransform(
    scrollY,
    [0, 1200],
    [0, offset]
  );

  return (
    <motion.div
      style={{ y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
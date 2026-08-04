"use client";

import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{
        scaleX: scrollYProgress,
        transformOrigin: "0%",
      }}
      className="
        fixed
        top-0
        left-0
        right-0
        h-[3px]
        z-[999]
        bg-[var(--color-gold)]
      "
    />
  );
}
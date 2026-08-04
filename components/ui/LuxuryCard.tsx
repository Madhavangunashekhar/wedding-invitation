"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface LuxuryCardProps {
  children: ReactNode;
  className?: string;
}

export default function LuxuryCard({
  children,
  className = "",
}: LuxuryCardProps) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
      transition={{
        duration: 0.3,
      }}
      className={`
        group
        relative
        overflow-hidden
        rounded-[30px]
        border
        border-[rgba(212,175,55,.18)]
        bg-white/70
        p-10
        shadow-[0_20px_80px_rgba(0,0,0,.08)]
        backdrop-blur-xl
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
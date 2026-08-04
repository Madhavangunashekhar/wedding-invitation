"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import clsx from "clsx";

interface InfoCardProps {
  children: ReactNode;
  className?: string;
}

export default function InfoCard({
  children,
  className,
}: InfoCardProps) {
  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.015,
      }}
      transition={{
        duration: 0.35,
      }}
      className={clsx(
        `
        group
        relative
        overflow-hidden
        rounded-[32px]
        border
        border-[rgba(212,175,55,.18)]
        bg-white/70
        p-12
        shadow-[0_20px_80px_rgba(0,0,0,.08)]
        backdrop-blur-xl
        transition-all
        duration-500
        `,
        className
      )}
    >
      {/* Golden Glow */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      >
        <div
          className="
            absolute
            -top-24
            left-1/2
            h-64
            w-64
            -translate-x-1/2
            rounded-full
            bg-yellow-300/15
            blur-[90px]
          "
        />
      </div>

      {/* Shine */}

      <div
        className="
          absolute
          -left-40
          top-0
          h-full
          w-24
          rotate-12
          bg-white/30
          blur-xl
          transition-all
          duration-1000
          group-hover:left-[120%]
        "
      />

      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}
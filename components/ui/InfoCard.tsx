"use client";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  ReactNode,
} from "react";

import clsx from "clsx";

interface InfoCardProps {
  children: ReactNode;
  className?: string;
}

export default function InfoCard({
  children,
  className,
}: InfoCardProps) {
  const reduceMotion =
    useReducedMotion();

  return (
    <motion.div
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -6,
              scale: 1.01,
            }
      }
      transition={{
        duration: 0.35,
      }}
      className={clsx(
        `
          group
          relative
          overflow-hidden
          rounded-[30px]
          border
          border-[rgba(170,138,75,0.20)]
          bg-[rgba(252,250,243,0.76)]
          p-7
          shadow-[0_24px_70px_rgba(76,65,53,0.08)]
          backdrop-blur-xl
          transition-all
          duration-500
          sm:p-9
          md:p-10
          hover:border-[rgba(170,138,75,0.34)]
          hover:shadow-[0_30px_85px_rgba(86,96,67,0.13)]
        `,
        className
      )}
    >
      {/* Sage ambient glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-20
          -top-24
          h-56
          w-56
          rounded-full
          bg-[rgba(166,173,136,0.12)]
          blur-[80px]
          transition-all
          duration-700
          group-hover:bg-[rgba(166,173,136,0.18)]
        "
      />

      {/* Champagne glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -bottom-24
          -left-20
          h-52
          w-52
          rounded-full
          bg-[rgba(170,138,75,0.08)]
          blur-[75px]
        "
      />

      {/* Inner highlight */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-[1px]
          rounded-[29px]
          border
          border-white/45
        "
      />

      {/* Soft shine */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -left-40
          top-0
          h-full
          w-24
          rotate-12
          bg-white/25
          blur-xl
          transition-all
          duration-1000
          group-hover:left-[120%]
        "
      />

      <div
        className="
          relative
          z-10
        "
      >
        {children}
      </div>
    </motion.div>
  );
}
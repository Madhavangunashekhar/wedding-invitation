"use client";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

type TransitionTone =
  | "ivory-to-white"
  | "white-to-ivory"
  | "ivory";

interface SectionTransitionProps {
  tone?: TransitionTone;
}

const toneClasses: Record<
  TransitionTone,
  string
> = {
  "ivory-to-white":
    "from-[var(--background-primary)] to-white",

  "white-to-ivory":
    "from-white to-[var(--background-primary)]",

  ivory:
    "from-[var(--background-primary)] via-white/30 to-[var(--background-primary)]",
};

const luxuryEase = [
  0.22,
  1,
  0.36,
  1,
] as const;

export default function SectionTransition({
  tone = "ivory",
}: SectionTransitionProps) {
  const reduceMotion =
    useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`
        relative
        h-20
        overflow-hidden
        bg-gradient-to-b
        md:h-24
        ${toneClasses[tone]}
      `}
    >
      {/* ==========================================
          Soft Center Glow
      ========================================== */}

      <motion.div
        initial={
          reduceMotion
            ? {
                opacity: 0.06,
                scale: 1,
              }
            : {
                opacity: 0,
                scale: 0.8,
              }
        }
        whileInView={{
          opacity: 0.06,
          scale: 1,
        }}
        viewport={{
          once: true,
          amount: 0.4,
        }}
        transition={{
          duration:
            reduceMotion
              ? 0
              : 1,
          ease:
            luxuryEase,
        }}
        className="
          absolute
          left-1/2
          top-1/2
          h-20
          w-64
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[var(--color-gold)]
          blur-[50px]
          sm:h-24
          sm:w-72
          sm:blur-[70px]
        "
      />

      {/* ==========================================
          Divider Line
      ========================================== */}

      <motion.div
        initial={
          reduceMotion
            ? {
                opacity: 0.45,
                scaleX: 1,
              }
            : {
                opacity: 0,
                scaleX: 0,
              }
        }
        whileInView={{
          opacity: 0.45,
          scaleX: 1,
        }}
        viewport={{
          once: true,
          amount: 0.5,
        }}
        transition={{
          duration:
            reduceMotion
              ? 0
              : 1.1,
          ease:
            luxuryEase,
        }}
        className="
          absolute
          left-1/2
          top-1/2
          h-px
          w-[min(75%,42rem)]
          -translate-x-1/2
          -translate-y-1/2
          origin-center
          bg-gradient-to-r
          from-transparent
          via-[var(--color-gold)]
          to-transparent
        "
      />

      {/* ==========================================
          CSS Diamond Ornament
      ========================================== */}

      <motion.div
        initial={
          reduceMotion
            ? {
                opacity: 1,
                scale: 1,
                rotate: 45,
              }
            : {
                opacity: 0,
                scale: 0.7,
                rotate: 20,
              }
        }
        whileInView={{
          opacity: 1,
          scale: 1,
          rotate: 45,
        }}
        viewport={{
          once: true,
          amount: 0.5,
        }}
        transition={{
          delay:
            reduceMotion
              ? 0
              : 0.25,
          duration:
            reduceMotion
              ? 0
              : 0.8,
          ease:
            luxuryEase,
        }}
        className="
          absolute
          left-1/2
          top-1/2
          h-3
          w-3
          -translate-x-1/2
          -translate-y-1/2
          border
          border-[var(--color-gold)]
          bg-[var(--background-primary)]
          shadow-[0_0_20px_rgba(170,138,75,0.16)]
        "
      />

      {/* Center background cover */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          -z-10
          h-8
          w-8
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[var(--background-primary)]
        "
      />
    </div>
  );
}
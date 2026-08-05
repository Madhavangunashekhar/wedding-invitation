"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

export default function ScrollProgress() {
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.25,
    restDelta: 0.001,
  });

  const progress = reduceMotion
    ? scrollYProgress
    : smoothProgress;

  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        fixed
        left-0
        top-0
        z-[100]
        h-[3px]
        w-full
        overflow-hidden
        bg-[rgba(212,175,55,0.08)]
      "
    >
      <motion.div
        style={{
          scaleX: progress,
          transformOrigin: "left center",
        }}
        className="
          relative
          h-full
          w-full
          bg-gradient-to-r
          from-[rgba(212,175,55,0.45)]
          via-[var(--color-gold)]
          to-[rgba(212,175,55,0.65)]
          shadow-[0_0_12px_rgba(212,175,55,0.55)]
          will-change-transform
        "
      >
        {/* Leading glow */}

        <div
          className="
            absolute
            right-0
            top-1/2
            h-3
            w-12
            -translate-y-1/2
            rounded-full
            bg-[var(--color-gold)]
            opacity-40
            blur-md
          "
        />
      </motion.div>
    </div>
  );
}
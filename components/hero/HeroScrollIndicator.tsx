"use client";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

export default function HeroScrollIndicator() {
  const reduceMotion =
    useReducedMotion();

  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      transition={{
        delay: 1,
        duration: 0.8,
      }}
      aria-hidden="true"
      className="
        pointer-events-none
        absolute
        bottom-[calc(26px+env(safe-area-inset-bottom,0px))]
        left-1/2
        z-20
        flex
        -translate-x-1/2
        flex-col
        items-center
        gap-[2px]
      "
    >
      {[0, 1, 2].map(
        (index) => (
          <svg
            key={index}
            width="18"
            height="10"
            viewBox="0 0 18 10"
            fill="none"
            className={
              reduceMotion
                ? "opacity-60"
                : "hero-scroll-chevron"
            }
          >
            <path
              d="M1.5 1.5 L9 8.5 L16.5 1.5"
              stroke="rgba(184,138,59,0.72)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )
      )}
    </motion.div>
  );
}
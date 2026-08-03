"use client";

import { motion } from "framer-motion";

export default function HeroActions() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: 1.6,
        duration: 0.8,
      }}
      className="
        mt-16
        flex
        flex-wrap
        items-center
        justify-center
        gap-6
      "
    >
      {/* Wedding Details */}

      <a
        href="#details"
        className="
          group
          relative
          overflow-hidden
          rounded-full
          bg-[var(--color-gold)]
          px-9
          py-4
          font-medium
          text-white
          shadow-lg
          transition-all
          duration-500
          hover:-translate-y-1
          hover:shadow-2xl
        "
      >
        <span className="relative z-10">
          Wedding Details
        </span>

        <span
          className="
            absolute
            inset-0
            translate-y-full
            bg-yellow-500
            transition-transform
            duration-500
            group-hover:translate-y-0
          "
        />
      </a>

      {/* Timeline */}

      <a
        href="#timeline"
        className="
          rounded-full
          border
          border-[var(--color-gold)]
          px-9
          py-4
          font-medium
          text-[var(--color-gold)]
          transition-all
          duration-300
          hover:bg-[var(--color-gold)]
          hover:text-white
          hover:shadow-xl
        "
      >
        Wedding Schedule
      </a>
    </motion.div>
  );
}
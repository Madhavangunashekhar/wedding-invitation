"use client";

import { motion } from "framer-motion";

export default function ScrollIndicator() {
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
        delay: 2,
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        mt-20
        flex
        flex-col
        items-center
        justify-center
      "
    >
      {/* Scroll text */}

      <p
        className="
          text-xs
          uppercase
          tracking-[0.45em]
          text-gray-400
        "
      >
        Scroll Down
      </p>

      {/* Mouse outline */}

      <div
        className="
          relative
          mt-6
          flex
          h-14
          w-7
          justify-center
          rounded-full
          border
          border-[rgba(212,175,55,0.45)]
          bg-white/20
          backdrop-blur-sm
        "
      >
        {/* Animated mouse dot */}

        <motion.div
          animate={{
            y: [0, 18, 0],
            opacity: [1, 0.35, 1],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            mt-2
            h-2.5
            w-2.5
            rounded-full
            bg-[var(--color-gold)]
            shadow-[0_0_14px_rgba(212,175,55,0.65)]
          "
        />
      </div>

      {/* Animated arrow */}

      <motion.div
        animate={{
          y: [0, 10, 0],
          opacity: [0.35, 1, 0.35],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          mt-6
          text-xl
          text-[var(--color-gold)]
        "
      >
        ↓
      </motion.div>
    </motion.div>
  );
}
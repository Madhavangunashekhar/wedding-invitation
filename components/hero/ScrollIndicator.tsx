"use client";

import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      transition={{
        delay: 2,
        duration: 1,
      }}
      className="
        mt-20
        flex
        flex-col
        items-center
        justify-center
      "
    >
      {/* Text */}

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

      {/* Mouse */}

      <div
        className="
          mt-5
          flex
          h-12
          w-6
          justify-center
          rounded-full
          border
          border-[var(--color-gold)]
        "
      >
        <motion.div
          animate={{
            y: [0, 18, 0],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            mt-2
            h-2
            w-2
            rounded-full
            bg-[var(--color-gold)]
          "
        />
      </div>

      {/* Arrow */}

      <motion.div
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          mt-5
          text-xl
          text-[var(--color-gold)]
        "
      >
        ↓
      </motion.div>
    </motion.div>
  );
}
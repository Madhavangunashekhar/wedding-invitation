"use client";

import Image from "next/image";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

interface WaxSealButtonProps {
  onClick: () => void;
}

export default function WaxSealButton({
  onClick,
}: WaxSealButtonProps) {
  const reduceMotion =
    useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Unveil the wedding invitation"
      initial={{
        opacity: 0,
        scale: 0.82,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      transition={{
        delay: 1.15,
        duration: 0.9,
        ease: [
          0.16,
          1,
          0.3,
          1,
        ],
      }}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -6,
              scale: 1.06,
            }
      }
      whileTap={{
        scale: 0.92,
      }}
      className="
        group
        relative
        flex
        h-[104px]
        w-[104px]
        items-center
        justify-center
        rounded-full
        outline-none
        sm:h-[116px]
        sm:w-[116px]
      "
    >
      {/* Shadow */}

      <span
        aria-hidden="true"
        className="
          absolute
          -bottom-3
          left-1/2
          h-7
          w-[78%]
          -translate-x-1/2
          rounded-full
          bg-black/20
          blur-xl
          transition-all
          duration-500
          group-hover:w-[90%]
        "
      />

      {/* Wax seal image already contains P & P */}

      <span
        className="
          absolute
          inset-0
          overflow-hidden
          rounded-full
          transition-all
          duration-500
          group-hover:
          drop-shadow-[0_18px_28px_rgba(90,24,28,0.30)]
        "
      >
        <Image
          src="/images/wax-seal-red.png"
          alt="Prasanna and Pooja wedding wax seal"
          fill
          priority
          sizes="116px"
          className="
            scale-[1.32]
            object-cover
            transition-transform
            duration-700
            group-hover:scale-[1.36]
          "
        />
      </span>

      {/* Hover halo */}

      <motion.span
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -inset-2
          rounded-full
          border
          border-[rgba(170,138,75,0.30)]
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
        animate={
          reduceMotion
            ? undefined
            : {
                scale: [
                  1,
                  1.07,
                  1,
                ],
              }
        }
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.button>
  );
}
"use client";

import { motion } from "framer-motion";

interface WaxSealProps {
  onOpen: () => void;
}

export default function WaxSeal({ onOpen }: WaxSealProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.9 }}
      onClick={onOpen}
      className="
        absolute
        left-1/2
        top-1/2
        z-20
        flex
        h-20
        w-20
        -translate-x-1/2
        -translate-y-1/2
        items-center
        justify-center
        rounded-full
        bg-[#9e1c20]
        text-2xl
        text-white
        shadow-2xl
      "
    >
      ✠
    </motion.button>
  );
}
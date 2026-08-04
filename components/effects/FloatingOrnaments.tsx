"use client";

import { motion } from "framer-motion";

const ornaments = [
  {
    size: 160,
    top: "8%",
    left: "5%",
    delay: 0,
  },
  {
    size: 100,
    top: "25%",
    right: "10%",
    delay: 1.5,
  },
  {
    size: 130,
    bottom: "10%",
    left: "12%",
    delay: 2,
  },
  {
    size: 180,
    bottom: "5%",
    right: "8%",
    delay: 3,
  },
];

export default function FloatingOrnaments() {
  return (
    <>
      {ornaments.map((item, index) => (
        <motion.div
          key={index}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 8,
            delay: item.delay,
          }}
          className="absolute z-[1] rounded-full pointer-events-none"
          style={{
            width: item.size,
            height: item.size,
            top: item.top,
            bottom: item.bottom,
            left: item.left,
            right: item.right,
            background:
              "radial-gradient(circle, rgba(212,175,55,.06), transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      ))}
    </>
  );
}
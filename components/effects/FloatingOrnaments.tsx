"use client";

import { motion } from "framer-motion";

interface Ornament {
  id: number;
  size: number;
  delay: number;
  duration: number;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
}

const ornaments: Ornament[] = [
  {
    id: 1,
    size: 170,
    top: "8%",
    left: "5%",
    delay: 0,
    duration: 9,
  },
  {
    id: 2,
    size: 110,
    top: "24%",
    right: "10%",
    delay: 1.4,
    duration: 11,
  },
  {
    id: 3,
    size: 140,
    bottom: "12%",
    left: "12%",
    delay: 2,
    duration: 10,
  },
  {
    id: 4,
    size: 190,
    bottom: "6%",
    right: "8%",
    delay: 3,
    duration: 12,
  },
];

export default function FloatingOrnaments() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute
        inset-0
        overflow-hidden
      "
    >
      {ornaments.map((ornament, index) => {
        const horizontalMovement =
          index % 2 === 0 ? 8 : -8;

        const rotation =
          index % 2 === 0
            ? [0, 4, -2, 0]
            : [0, -4, 2, 0];

        const responsiveVisibility =
          index >= 2
            ? "hidden md:block"
            : "block";

        return (
          <motion.div
            key={ornament.id}
            initial={{
              opacity: 0,
            }}
            animate={{
              x: [
                0,
                horizontalMovement,
                0,
              ],
              y: [0, -18, 0],
              rotate: rotation,
              opacity: [0.4, 0.7, 0.4],
              scale: [1, 1.04, 1],
            }}
            transition={{
              delay: ornament.delay,
              duration: ornament.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`
              pointer-events-none
              absolute
              z-[2]
              rounded-full
              blur-[35px]
              will-change-transform
              md:blur-[45px]
              ${responsiveVisibility}
            `}
            style={{
              width: ornament.size,
              height: ornament.size,
              top: ornament.top,
              bottom: ornament.bottom,
              left: ornament.left,
              right: ornament.right,
              background:
                "radial-gradient(circle, rgba(212,175,55,0.07), transparent 72%)",
            }}
          />
        );
      })}
    </div>
  );
}
"use client";

import type { ReactNode } from "react";

import { useReducedMotion } from "framer-motion";
import { ReactLenis } from "lenis/react";

interface SmoothScrollProps {
  children: ReactNode;
}

const luxuryEase = (value: number) =>
  Math.min(
    1,
    1.001 - Math.pow(2, -10 * value)
  );

export default function SmoothScroll({
  children,
}: SmoothScrollProps) {
  const reduceMotion =
    useReducedMotion();

  /*
   * Use native scrolling when the visitor has
   * requested reduced motion.
   */
  if (reduceMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        autoToggle: true,

        duration: 1.1,
        easing: luxuryEase,

        smoothWheel: true,
        syncTouch: false,

        wheelMultiplier: 0.9,
        touchMultiplier: 1,

        infinite: false,

        anchors: {
          offset: -88,
          duration: 1,
          easing: luxuryEase,
          lock: false,
        },
      }}
    >
      {children}
    </ReactLenis>
  );
}
"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

import FloatingOrnaments from "@/components/effects/FloatingOrnaments";

export default function HeroBackground() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  /*
   * The output values are clamped automatically.
   * After 1000px of scrolling, they stop increasing.
   */
  const backgroundY = useTransform(
    scrollY,
    [0, 1000],
    [0, 160]
  );

  const glowScale = useTransform(
    scrollY,
    [0, 1000],
    [1, 1.08]
  );

  const outerCircleRotation = useTransform(
    scrollY,
    [0, 1000],
    [0, 10]
  );

  const innerCircleRotation = useTransform(
    scrollY,
    [0, 1000],
    [0, -15]
  );

  return (
    <motion.div
      aria-hidden="true"
      style={{
        y: reduceMotion ? 0 : backgroundY,
      }}
      className="
        pointer-events-none
        absolute
        inset-0
        will-change-transform
      "
    >
      {/* ==========================================
          Base Background
      ========================================== */}

      <div className="absolute inset-0 bg-[var(--background-primary)]" />

      {/* ==========================================
          Main Golden Glow

          The positioning wrapper handles centering.
          The inner motion element handles scaling.
      ========================================== */}

      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[560px]
          w-[560px]
          blur-[120px]
          sm:h-[760px]
          sm:w-[760px]
          sm:blur-[170px]
          lg:h-[950px]
          lg:w-[950px]
          lg:blur-[220px]
          -translate-x-1/2
          -translate-y-1/2
        "
      >
        <motion.div
          style={{
            scale: reduceMotion ? 1 : glowScale,
            background:
              "radial-gradient(circle, rgba(212,175,55,0.18), transparent 72%)",
          }}
          className="
            h-full
            w-full
            rounded-full
            opacity-40
            blur-[220px]
            will-change-transform
          "
        />
      </div>

      {/* ==========================================
          Top-Left Glow
      ========================================== */}

      <div
        style={{
          background:
            "radial-gradient(circle, rgba(255,244,210,0.75), transparent 70%)",
        }}
        className="
          absolute
          -left-32
          -top-32
          h-[320px]
          w-[320px]
          blur-[100px]
          md:h-[500px]
          md:w-[500px]
          md:blur-[180px]
          rounded-full
          opacity-40
        "
      />

      {/* ==========================================
          Bottom-Right Glow
      ========================================== */}

      <div
        style={{
          background:
            "radial-gradient(circle, rgba(255,240,210,0.65), transparent 72%)",
        }}
        className="
          absolute
          -bottom-40
          -right-40
          h-[360px]
          w-[360px]
          blur-[110px]
          md:h-[600px]
          md:w-[600px]
          md:blur-[180px]
          rounded-full
          opacity-40
        "
      />

      {/* ==========================================
          Decorative Outer Circle

          A wrapper is used so Motion rotation does
          not replace Tailwind's centering transform.
      ========================================== */}

      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[390px]
          w-[390px]
          sm:h-[560px]
          sm:w-[560px]
          lg:h-[720px]
          lg:w-[720px]
          -translate-x-1/2
          -translate-y-1/2
        "
      >
        <motion.div
          style={{
            rotate: reduceMotion
              ? 0
              : outerCircleRotation,
          }}
          className="
            h-full
            w-full
            rounded-full
            border
            border-[rgba(212,175,55,0.10)]
            will-change-transform
          "
        />
      </div>

      {/* ==========================================
          Decorative Inner Circle
      ========================================== */}

      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[280px]
          w-[280px]
          sm:h-[410px]
          sm:w-[410px]
          lg:h-[520px]
          lg:w-[520px]
          -translate-x-1/2
          -translate-y-1/2
        "
      >
        <motion.div
          style={{
            rotate: reduceMotion
              ? 0
              : innerCircleRotation,
          }}
          className="
            h-full
            w-full
            rounded-full
            border
            border-[rgba(212,175,55,0.06)]
            will-change-transform
          "
        />
      </div>

      {/* ==========================================
          Luxury Noise Overlay
      ========================================== */}

      <div
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #000 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
        className="
          absolute
          inset-0
          opacity-[0.03]
          mix-blend-overlay
        "
      />

      {/* ==========================================
          Floating Luxury Ornaments
      ========================================== */}

      <FloatingOrnaments />
    </motion.div>
  );
}
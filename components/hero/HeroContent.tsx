"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

import { wedding } from "@/data/wedding";

import Reveal from "@/components/animations/Reveal";
import FadeScale from "@/components/animations/FadeScale";
import Floating from "@/components/animations/Floating";

import HeroCountdown from "./HeroCountdown";
import HeroActions from "./HeroActions";
import ScrollIndicator from "./ScrollIndicator";

export default function HeroContent() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  /*
   * Main content moves downward gently while fading.
   */
  const contentY = useTransform(
    scrollY,
    [0, 900],
    [0, 108]
  );

  const contentOpacity = useTransform(
    scrollY,
    [0, 700],
    [1, 0]
  );

  /*
   * The scroll indicator disappears sooner than
   * the rest of the Hero content.
   */
  const indicatorY = useTransform(
    scrollY,
    [0, 350],
    [0, 80]
  );

  const indicatorOpacity = useTransform(
    scrollY,
    [0, 350],
    [1, 0]
  );

  const formattedDate = new Date(
    wedding.weddingDate
  ).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <motion.section
      style={{
        y: reduceMotion ? 0 : contentY,
        opacity: reduceMotion
          ? 1
          : contentOpacity,
      }}
      className="
        relative
        z-10
        mx-auto
        max-w-5xl
        text-center
        will-change-transform
      "
    >
      {/* ==========================================
          Small Heading
      ========================================== */}

      <Reveal>
        <p
          className="
            mb-8
            uppercase
            tracking-[0.55em]
            text-gray-500
          "
        >
          Together with their families
        </p>
      </Reveal>

      {/* ==========================================
          Bride
      ========================================== */}

      <Reveal delay={0.15}>
        <motion.div
          whileHover={{
            scale: 1.02,
          }}
          transition={{
            duration: 0.35,
          }}
        >
          <h1
            className="
              font-[var(--font-script)]
              text-6xl
              text-gray-800
              sm:text-7xl
              md:text-8xl
              lg:text-9xl
            "
          >
            {wedding.groom.firstName}
          </h1>
        </motion.div>
      </Reveal>

      {/* ==========================================
          Cross
      ========================================== */}

      <Reveal delay={0.3}>
        <Floating duration={6}>
          <div
            className="
              my-5
              text-5xl
              text-[var(--color-gold)]
            "
          >
            ✝
          </div>
        </Floating>
      </Reveal>

      {/* ==========================================
          Groom
      ========================================== */}

      <Reveal delay={0.45}>
        <motion.div
          whileHover={{
            scale: 1.02,
          }}
          transition={{
            duration: 0.35,
          }}
        >
          <h1
            className="
              font-[var(--font-script)]
              text-6xl
              text-gray-800
              sm:text-7xl
              md:text-8xl
              lg:text-9xl
            "
          >
            {wedding.bride.firstName}
          </h1>
        </motion.div>
      </Reveal>

      {/* ==========================================
          Divider
      ========================================== */}

      <Reveal delay={0.6}>
        <div
          className="
            my-12
            flex
            items-center
            justify-center
            gap-5
          "
        >
          <div
            className="
              h-px
              w-24
              bg-[var(--color-gold)]
            "
          />

          <div
            className="
              text-2xl
              text-[var(--color-gold)]
            "
          >
            ✝
          </div>

          <div
            className="
              h-px
              w-24
              bg-[var(--color-gold)]
            "
          />
        </div>
      </Reveal>

      {/* ==========================================
          Wedding Date
      ========================================== */}

      <Reveal delay={0.75}>
        <p
          className="
            text-lg
            uppercase
            tracking-[0.45em]
            text-gray-600
          "
        >
          {formattedDate}
        </p>
      </Reveal>

      {/* ==========================================
          Ceremony Information
      ========================================== */}

      <Reveal delay={0.9}>
        <motion.div
          whileHover={{
            y: -3,
          }}
          transition={{
            duration: 0.3,
          }}
          className="mt-8 space-y-2"
        >
          <p className="text-2xl font-medium text-gray-700">
            {wedding.ceremony.name}
          </p>

          <p className="text-lg text-gray-600">
            {wedding.ceremony.address},{" "}
            {wedding.ceremony.city}
          </p>

          <p className="text-lg text-gray-600">
            {wedding.ceremony.time}
          </p>
        </motion.div>
      </Reveal>

      {/* ==========================================
          Hero Countdown
      ========================================== */}

      <FadeScale delay={1.05}>
        <motion.div
          whileHover={{
            scale: 1.01,
          }}
          transition={{
            duration: 0.3,
          }}
        >
          <HeroCountdown />
        </motion.div>
      </FadeScale>

      {/* ==========================================
          Hero Actions
      ========================================== */}

      <FadeScale delay={1.2}>
        <motion.div
          whileHover={{
            y: -2,
          }}
          transition={{
            duration: 0.3,
          }}
        >
          <HeroActions />
        </motion.div>
      </FadeScale>

      {/* ==========================================
          Scroll Indicator
      ========================================== */}

      <FadeScale delay={1.35}>
        <motion.div
          style={{
            y: reduceMotion
              ? 0
              : indicatorY,
            opacity: reduceMotion
              ? 1
              : indicatorOpacity,
          }}
          className="will-change-transform"
        >
          <Floating duration={5}>
            <ScrollIndicator />
          </Floating>
        </motion.div>
      </FadeScale>
    </motion.section>
  );
}
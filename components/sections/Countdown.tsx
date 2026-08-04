"use client";

import { motion } from "framer-motion";

import FadeUp from "@/components/animations/FadeUp";
import Particles from "@/components/effects/Particles";
import useCountdown from "@/hooks/useCountdown";
import { countdownContent } from "@/data/countdown";

export default function Countdown() {
  const time = useCountdown();

  const items = [
    {
      label: countdownContent.labels[0],
      value: time.days,
    },
    {
      label: countdownContent.labels[1],
      value: time.hours,
    },
    {
      label: countdownContent.labels[2],
      value: time.minutes,
    },
    {
      label: countdownContent.labels[3],
      value: time.seconds,
    },
  ];

  return (
    <section
      id="countdown"
      className="
        relative
        overflow-hidden
        bg-[var(--background-primary)]
        py-36
        scroll-mt-24
      "
    >
      {/* ========================================
          Luxury Background
      ======================================== */}

      <div className="absolute inset-0 overflow-hidden">

        <Particles />

        {/* Center Glow */}

        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-[900px]
            w-[900px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[var(--color-gold)]
            opacity-[0.06]
            blur-[220px]
          "
        />

        {/* Top Left */}

        <div
          className="
            absolute
            top-0
            left-0
            h-[450px]
            w-[450px]
            rounded-full
            bg-[var(--color-gold)]
            opacity-[0.05]
            blur-[180px]
          "
        />

        {/* Bottom Right */}

        <div
          className="
            absolute
            bottom-0
            right-0
            h-[500px]
            w-[500px]
            rounded-full
            bg-yellow-200
            opacity-[0.05]
            blur-[200px]
          "
        />

        {/* Radial Overlay */}

        <div
          className="
            absolute
            inset-0
            bg-[radial-gradient(circle_at_top,rgba(212,175,55,.08),transparent_65%)]
          "
        />

      </div>

      <div className="page-container relative z-10">

        {/* ========================================
            Heading
        ======================================== */}

        <FadeUp>

          <div className="mx-auto max-w-3xl text-center">

            <p className="uppercase tracking-[0.45em] text-gray-500">
              {countdownContent.badge}
            </p>

            <h2
              className="mt-6 text-5xl md:text-6xl"
              style={{
                fontFamily: "var(--font-script)",
              }}
            >
              {countdownContent.title}

              <span className="mx-4 text-[var(--color-gold)]">
                {countdownContent.highlight}
              </span>

            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-gray-600">
              {countdownContent.description}
            </p>

            <div className="luxury-divider" />

          </div>

        </FadeUp>

        {/* ========================================
            Countdown Cards
        ======================================== */}

        <div className="mt-24 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {items.map((item, index) => (

            <FadeUp
              key={item.label}
              delay={0.15 * (index + 1)}
            >

              <motion.div
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                transition={{
                  duration: 0.35,
                }}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[34px]
                  border
                  border-[rgba(212,175,55,.25)]
                  bg-white/65
                  p-10
                  text-center
                  backdrop-blur-2xl
                  shadow-[0_30px_80px_rgba(0,0,0,.08)]
                  transition-all
                  duration-500
                  before:absolute
                  before:inset-0
                  before:rounded-[34px]
                  before:border
                  before:border-white/40
                  before:pointer-events-none
                  hover:-translate-y-3
                  hover:shadow-[0_40px_100px_rgba(212,175,55,.18)]
                "
              >

                {/* Hover Glow */}

                <div
                  className="
                    absolute
                    inset-0
                    rounded-[34px]
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                    bg-[radial-gradient(circle_at_center,rgba(212,175,55,.08),transparent_70%)]
                  "
                />

                {/* Shine Sweep */}

                <div
                  className="
                    absolute
                    inset-0
                    overflow-hidden
                    rounded-[34px]
                  "
                >

                  <div
                    className="
                      absolute
                      left-[-150%]
                      top-0
                      h-full
                      w-[60%]
                      rotate-12
                      bg-white/30
                      blur-xl
                      transition-all
                      duration-700
                      group-hover:left-[140%]
                    "
                  />

                </div>

                {/* Number */}

                <motion.p
                  key={item.value}
                  initial={{
                    opacity: 0,
                    scale: 0.85,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  transition={{
                    duration: 0.35,
                  }}
                  className="
                    relative
                    text-6xl
                    font-bold
                    tracking-tight
                    text-[var(--color-gold)]
                  "
                >
                  {String(item.value).padStart(2, "0")}
                </motion.p>

                {/* Label */}

                <p
                  className="
                    relative
                    mt-5
                    text-sm
                    uppercase
                    tracking-[0.35em]
                    text-gray-500
                  "
                >
                  {item.label}
                </p>

              </motion.div>

            </FadeUp>

          ))}

        </div>

        {/* ========================================
            Bottom Message
        ======================================== */}

        <FadeUp delay={0.8}>

          <div className="mt-24 text-center">

            <motion.div
              animate={{
                y: [0, -6, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="mb-6 text-4xl text-[var(--color-gold)]"
            >
              ✝
            </motion.div>

            <p
              className="mx-auto max-w-2xl text-xl italic text-gray-600"
              style={{
                fontFamily: "var(--font-script)",
              }}
            >
              Every passing moment brings us closer to the day God joins our
              hearts forever.
            </p>

          </div>

        </FadeUp>

      </div>
    </section>
  );
}
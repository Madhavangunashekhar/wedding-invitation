"use client";

import { motion } from "framer-motion";

import FadeUp from "@/components/animations/FadeUp";
import useCountdown from "@/hooks/useCountdown";

export default function Countdown() {
  const time = useCountdown();

  const items = [
    {
      label: "Days",
      value: time.days,
    },
    {
      label: "Hours",
      value: time.hours,
    },
    {
      label: "Minutes",
      value: time.minutes,
    },
    {
      label: "Seconds",
      value: time.seconds,
    },
  ];

  return (
    <section
      id="countdown"
      className="relative overflow-hidden bg-[var(--background-primary)] py-32"
    >
      {/* Background Glow */}

      <div className="absolute inset-0">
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
            bg-yellow-300/15
            blur-[220px]
          "
        />
      </div>

      <div className="page-container relative z-10">

        {/* Heading */}

        <FadeUp>
          <div className="text-center">

            <p className="uppercase tracking-[0.45em] text-gray-500">
              Countdown
            </p>

            <h2
              className="mt-6 text-6xl"
              style={{
                fontFamily: "var(--font-script)",
              }}
            >
              Until We Say
              <span className="mx-4 text-[var(--color-gold)]">
                " I Do "
              </span>
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-600">
              Counting down to the beautiful day God joins our
              hearts together in love, faith and everlasting
              commitment.
            </p>

            <div className="luxury-divider" />

          </div>
        </FadeUp>

        {/* Countdown Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-4">

          {items.map((item, index) => (
            <FadeUp
              key={item.label}
              delay={0.15 * (index + 1)}
            >
              <motion.div
                whileHover={{
                  y: -8,
                  scale: 1.04,
                }}
                transition={{
                  duration: 0.3,
                }}
                className="luxury-card p-10 text-center"
              >
                <p className="text-6xl font-bold text-[var(--color-gold)]">
                  {String(item.value).padStart(2, "0")}
                </p>

                <p className="mt-5 uppercase tracking-[0.3em] text-gray-500">
                  {item.label}
                </p>

              </motion.div>
            </FadeUp>
          ))}

        </div>

      </div>
    </section>
  );
}
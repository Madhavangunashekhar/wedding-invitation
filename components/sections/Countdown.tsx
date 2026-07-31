"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const weddingDate = new Date("2026-09-04T09:00:00");

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const difference = weddingDate.getTime() - Date.now();

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export default function Countdown() {
  const [time, setTime] = useState(getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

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

        <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-300/15 blur-[220px]" />

      </div>

      <div className="page-container relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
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
              "I Do"
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-600">
            Counting down to the beautiful day God joins our
            hearts together in love, faith and everlasting
            commitment.
          </p>

          <div className="luxury-divider" />
        </motion.div>

        {/* Countdown Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-4">

          {items.map((item) => (
            <motion.div
              key={item.label}
              whileHover={{
                y: -8,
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
          ))}

        </div>

      </div>
    </section>
  );
}
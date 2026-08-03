"use client";

import { useEffect, useState } from "react";
import { wedding } from "@/data/wedding";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function HeroCountdown() {
  const targetDate = new Date(
    wedding.weddingDate
  ).getTime();

  const calculateTimeLeft = (): TimeLeft => {
    const difference = targetDate - new Date().getTime();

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
      hours: Math.floor(
        (difference / (1000 * 60 * 60)) % 24
      ),
      minutes: Math.floor(
        (difference / (1000 * 60)) % 60
      ),
      seconds: Math.floor(
        (difference / 1000) % 60
      ),
    };
  };

  const [timeLeft, setTimeLeft] =
    useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const CountdownCard = ({
    value,
    label,
  }: {
    value: number;
    label: string;
  }) => (
    <div
      className="
        flex
        min-w-[80px]
        flex-col
        items-center
        rounded-2xl
        border
        border-[rgba(212,175,55,0.25)]
        bg-white/60
        px-5
        py-4
        shadow-lg
        backdrop-blur-md
      "
    >
      <span
        className="
          text-3xl
          font-semibold
          text-[var(--color-gold)]
        "
      >
        {String(value).padStart(2, "0")}
      </span>

      <span
        className="
          mt-2
          text-xs
          uppercase
          tracking-[0.3em]
          text-gray-500
        "
      >
        {label}
      </span>
    </div>
  );

  return (
    <section className="mt-16">
      <p
        className="
          mb-8
          text-sm
          uppercase
          tracking-[0.45em]
          text-gray-500
        "
      >
        Counting Down To Our Wedding
      </p>

      <div
        className="
          flex
          flex-wrap
          justify-center
          gap-5
        "
      >
        <CountdownCard
          value={timeLeft.days}
          label="Days"
        />

        <CountdownCard
          value={timeLeft.hours}
          label="Hours"
        />

        <CountdownCard
          value={timeLeft.minutes}
          label="Minutes"
        />

        <CountdownCard
          value={timeLeft.seconds}
          label="Seconds"
        />
      </div>
    </section>
  );
}
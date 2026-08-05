"use client";

import useCountdown from "@/hooks/useCountdown";

interface CountdownCardProps {
  value: number;
  label: string;
}

function CountdownCard({
  value,
  label,
}: CountdownCardProps) {
  return (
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
}

export default function HeroCountdown() {
  const timeLeft = useCountdown();

  return (
    <section
      aria-label="Wedding countdown"
      className="mt-16"
    >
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
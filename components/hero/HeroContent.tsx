"use client";

import { wedding } from "@/data/wedding";

export default function HeroContent() {
  return (
    <div className="text-center">

      <p
        className="
        uppercase
        tracking-[8px]
        text-sm
        text-neutral-500
        mb-6
      "
      >
        Together with their families
      </p>

      <h1
        className="
        text-7xl
        lg:text-8xl
      "
        style={{
          fontFamily: "var(--font-script)",
        }}
      >
        {wedding.bride.firstName}
      </h1>

      <div
        className="
        text-3xl
        text-[var(--color-gold)]
        my-4
      "
      >
        ❤
      </div>

      <h2
        className="
        text-7xl
        lg:text-8xl
      "
        style={{
          fontFamily: "var(--font-script)",
        }}
      >
        {wedding.groom.firstName}
      </h2>

      <div className="luxury-divider" />

      <p
        className="
        tracking-[5px]
        uppercase
        text-neutral-600
      "
      >
        September 4, 2026
      </p>

      <p className="mt-3 text-xl">
        CSI St. Andrew's Church
      </p>

      <p className="text-neutral-500">
        Oorgaum, KGF
      </p>

    </div>
  );
}
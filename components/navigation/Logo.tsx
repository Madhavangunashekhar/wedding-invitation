"use client";

import { wedding } from "@/data/wedding";

export default function Logo() {
  const groomInitial =
    wedding.groom.firstName.charAt(0);

  const brideInitial =
    wedding.bride.firstName.charAt(0);

  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      className="
        group
        flex
        items-center
        gap-3
        transition-transform
        duration-300
        hover:scale-105
      "
    >
      {/* Groom Initial */}

      <span
        className="
          text-2xl
          text-[var(--color-gold)]
          md:text-3xl
        "
        style={{
          fontFamily: "var(--font-display)",
        }}
      >
        {groomInitial}
      </span>

      {/* Cross */}

      <span
        className="
          text-lg
          text-[var(--color-gold)]
          transition-transform
          duration-500
          group-hover:rotate-12
        "
      >
        ✝
      </span>

      {/* Bride Initial */}

      <span
        className="
          text-2xl
          text-[var(--color-gold)]
          md:text-3xl
        "
        style={{
          fontFamily: "var(--font-display)",
        }}
      >
        {brideInitial}
      </span>
    </button>
  );
}
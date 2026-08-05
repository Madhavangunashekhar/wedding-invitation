"use client";

import { wedding } from "@/data/wedding";
import usePageScroll from "@/hooks/usePageScroll";

export default function Logo() {
  const { scrollTo } =
    usePageScroll();

  const groomInitial =
    wedding.groom.firstName.charAt(0);

  const brideInitial =
    wedding.bride.firstName.charAt(0);

  function handleLogoClick() {
    const cleanUrl =
      window.location.pathname +
      window.location.search;

    window.history.replaceState(
      null,
      "",
      cleanUrl
    );

    scrollTo(0, {
      duration: 1.05,
      lock: true,
    });
  }

  return (
    <button
      type="button"
      aria-label="Return to the top of the invitation"
      title="Return to top"
      onClick={handleLogoClick}
      className="
        group
        flex
        items-center
        gap-3
        rounded-full
        outline-none
        transition-transform
        duration-300
        hover:scale-105
        focus-visible:ring-2
        focus-visible:ring-[var(--color-gold)]
        focus-visible:ring-offset-4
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
          fontFamily:
            "var(--font-display)",
        }}
      >
        {groomInitial}
      </span>

      {/* Cross */}

      <span
        aria-hidden="true"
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
          fontFamily:
            "var(--font-display)",
        }}
      >
        {brideInitial}
      </span>
    </button>
  );
}
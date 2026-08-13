export default function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="
        absolute
        inset-0
        overflow-hidden
        bg-[rgb(250,248,242)]
      "
    >
      <picture>
        {/* ==========================================
            Ultra-wide Desktop

            Examples:
            2560 × 1080
            3440 × 1440
        ========================================== */}

        <source
          media="
            (min-width: 1536px)
            and (min-aspect-ratio: 2/1)
          "
          srcSet="/images/hero/hero-wide.webp"
        />

        {/* ==========================================
            Desktop / Laptop Landscape

            Examples:
            1366 × 768
            1440 × 900
            1920 × 1080
        ========================================== */}

        <source
          media="
            (min-width: 1024px)
            and (orientation: landscape)
          "
          srcSet="/images/hero/hero-desktop.webp"
        />

        {/* ==========================================
            Tablet Landscape

            Examples:
            1024 × 768
            1180 × 820
        ========================================== */}

        <source
          media="
            (min-width: 768px)
            and (max-width: 1023px)
            and (orientation: landscape)
          "
          srcSet="/images/hero/hero-desktop.webp"
        />

        {/* ==========================================
            Tablet Portrait

            Examples:
            768 × 1024
            820 × 1180
            1024 × 1366
        ========================================== */}

        <source
          media="
            (min-width: 768px)
            and (orientation: portrait)
          "
          srcSet="/images/hero/hero-tablet.webp"
        />

        {/* ==========================================
            Tall Mobile

            Examples:
            390 × 844
            412 × 924
            430 × 932
        ========================================== */}

        <source
          media="
            (max-width: 767px)
            and (max-aspect-ratio: 1/2)
          "
          srcSet="/images/hero/hero-mobile-tall.webp"
        />

        {/* ==========================================
            Standard Mobile Fallback

            Examples:
            360 × 640
            375 × 667
            393 × 700
        ========================================== */}

        <img
          src="/images/hero/hero-mobile.webp"
          alt=""
          fetchPriority="high"
          decoding="async"
          className="
            absolute
            inset-0
            block
            h-full
            w-full
            object-cover
            object-center
          "
        />
      </picture>

      {/* ==========================================
          Minimal Readability Layer
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          bg-[rgba(250,248,242,0.012)]
        "
      />
    </div>
  );
}
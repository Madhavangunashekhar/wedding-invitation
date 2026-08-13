export default function DetailsBackground() {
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
        {/* Wide desktop */}
        <source
          media="
            (min-width: 1536px)
            and (min-aspect-ratio: 2/1)
          "
          srcSet="/images/details/details-wide.webp"
        />

        {/* Desktop / Laptop */}
        <source
          media="
            (min-width: 1024px)
            and (orientation: landscape)
          "
          srcSet="/images/details/details-desktop.webp"
        />

        {/* Tablet landscape */}
        <source
          media="
            (min-width: 768px)
            and (max-width: 1023px)
            and (orientation: landscape)
          "
          srcSet="/images/details/details-desktop.webp"
        />

        {/* Tablet portrait */}
        <source
          media="
            (min-width: 768px)
            and (orientation: portrait)
          "
          srcSet="/images/details/details-tablet.webp"
        />

        {/* Tall mobile */}
        <source
          media="
            (max-width: 767px)
            and (max-aspect-ratio: 10/19)
          "
          srcSet="/images/details/details-mobile-tall.webp"
        />

        {/* Standard mobile */}
        <img
          src="/images/details/details-mobile.webp"
          alt=""
          decoding="async"
          className="
            absolute
            inset-0
            h-full
            w-full
            object-cover
            object-center
          "
        />
      </picture>

      {/* Tiny readability wash */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          bg-[rgba(250,248,242,0.025)]
        "
      />
    </div>
  );
}
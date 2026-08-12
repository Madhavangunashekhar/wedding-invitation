import Image from "next/image";

interface BotanicalBackgroundProps {
  src: string;
  alt?: string;

  overlay?:
    | "light"
    | "soft"
    | "none";

  position?: string;

  priority?: boolean;

  mobileFit?:
    | "cover"
    | "contain"
    | "fill";

  desktopFit?:
    | "cover"
    | "contain"
    | "fill";
}

export default function BotanicalBackground({
  src,
  alt = "",
  overlay = "soft",
  position = "center",
  priority = false,

  mobileFit = "cover",
  desktopFit = "contain",
}: BotanicalBackgroundProps) {
  const overlayClass = {
    light:
      "bg-[rgba(250,248,241,0.06)]",

    soft:
      "bg-[rgba(250,248,241,0.16)]",

    none:
      "",
  }[overlay];

  const mobileFitClass =
    mobileFit === "contain"
      ? "object-contain"
      : mobileFit === "fill"
        ? "object-fill"
        : "object-cover";

  const desktopFitClass =
    desktopFit === "contain"
      ? "lg:object-contain"
      : desktopFit === "fill"
        ? "lg:object-fill"
        : "lg:object-cover";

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
      {/* ==========================================
          Atmospheric Background Layer

          Used mainly when contain leaves
          unused space around the artwork.
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          absolute
          -inset-10
          scale-110
          opacity-45
          blur-[30px]
        "
        style={{
          backgroundImage:
            `url("${src}")`,

          backgroundSize:
            "cover",

          backgroundPosition:
            position,

          backgroundRepeat:
            "no-repeat",
        }}
      />

      {/* ==========================================
          Warm Background Wash
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          bg-[rgba(250,248,242,0.40)]
        "
      />

      {/* ==========================================
          Main Artwork
      ========================================== */}

      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="
          (max-width: 1023px) 100vw,
          100vw
        "
        style={{
          objectPosition:
            position,
        }}
        className={`
          ${mobileFitClass}
          ${desktopFitClass}
        `}
      />

      {/* ==========================================
          Readability Overlay
      ========================================== */}

      <div
        aria-hidden="true"
        className={`
          pointer-events-none
          absolute
          inset-0
          ${overlayClass}
        `}
      />

      {/* ==========================================
          Very Soft Center Light
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          bg-[radial-gradient(circle_at_50%_35%,rgba(255,253,247,0.10)_0%,rgba(255,253,247,0.03)_35%,transparent_65%)]
        "
      />
    </div>
  );
}
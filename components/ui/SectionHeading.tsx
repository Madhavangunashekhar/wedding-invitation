"use client";

interface SectionHeadingProps {
  badge: string;
  title: string;
  highlight?: string;
  centered?: boolean;
}

export default function SectionHeading({
  badge,
  title,
  highlight,
  centered = true,
}: SectionHeadingProps) {
  return (
    <div className={centered ? "text-center" : ""}>
      <p className="uppercase tracking-[0.45em] text-gray-500">
        {badge}
      </p>

      <h2
        className="mt-6 text-5xl md:text-6xl"
        style={{
          fontFamily: "var(--font-script)",
        }}
      >
        {title}

        {highlight && (
          <span className="mx-4 text-[var(--color-gold)]">
            {highlight}
          </span>
        )}
      </h2>

      <div className="luxury-divider" />
    </div>
  );
}
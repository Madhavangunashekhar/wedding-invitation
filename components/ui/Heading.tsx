import { cn } from "@/utils/cn";

interface HeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function Heading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: HeadingProps) {
  return (
    <div
      className={cn(
        "mb-14",
        align === "center" ? "text-center" : "text-left"
      )}
    >
      {eyebrow && (
        <p
          className="mb-4 text-sm uppercase tracking-[0.35em] text-gray-500"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {eyebrow}
        </p>
      )}

      <h2
        className="text-5xl md:text-6xl"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className="mx-auto mt-6 max-w-2xl text-lg text-gray-600"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
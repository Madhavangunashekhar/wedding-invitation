import { wedding } from "@/data/wedding";

export default function Monogram() {
  const groomInitial = wedding.bride.firstName.charAt(0);
  const brideInitial = wedding.groom.firstName.charAt(0);

  return (
    <div className="flex flex-col items-center">

      {/* Monogram */}

      <div className="flex items-center gap-8">

        <span
          className="text-7xl text-[var(--color-gold)] md:text-8xl"
          style={{
            fontFamily: "var(--font-display)",
            letterSpacing: ".15em",
          }}
        >
          {groomInitial}
        </span>

        <span className="text-4xl text-[var(--color-gold)] md:text-5xl">
          ✝
        </span>

        <span
          className="text-7xl text-[var(--color-gold)] md:text-8xl"
          style={{
            fontFamily: "var(--font-display)",
            letterSpacing: ".15em",
          }}
        >
          {brideInitial}
        </span>

      </div>

      {/* Divider */}

      <div className="mt-8 h-px w-40 bg-[var(--color-gold)] opacity-40" />

      {/* Names */}

      <h2
        className="mt-8 text-3xl text-gray-800 md:text-4xl"
        style={{
          fontFamily: "var(--font-script)",
        }}
      >
        {wedding.groom.firstName}
        <span className="mx-4 text-[var(--color-gold)]">&</span>
        {wedding.bride.firstName}
      </h2>

    </div>
  );
}
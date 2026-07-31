import { wedding } from "@/data/wedding";

export default function Monogram() {
  return (
    <div className="flex flex-col items-center">

      <span
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "5rem",
          color: "var(--color-gold)",
          letterSpacing: ".2rem",
        }}
      >
        P
      </span>

      <div
        style={{
          width: 120,
          height: 1,
          background: "var(--color-gold)",
          opacity: .5,
          margin: "1rem 0",
        }}
      />

      <span
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "5rem",
          color: "var(--color-gold)",
          letterSpacing: ".2rem",
        }}
      >
        P
      </span>

      <h2
        style={{
          fontFamily: "var(--font-script)",
          fontSize: "2rem",
          marginTop: "2rem",
        }}
      >
        {wedding.groom.firstName}
        {" & "}
        {wedding.bride.firstName}
      </h2>
    </div>
  );
}
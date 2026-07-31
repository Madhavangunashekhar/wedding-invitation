"use client";

export default function HeroBackground() {
  return (
    <>
      {/* Base Background */}
      <div className="absolute inset-0 bg-[var(--background-primary)]" />

      {/* Luxury radial glow */}
      <div
        className="
          absolute
          left-1/2
          top-0
          h-[900px]
          w-[900px]
          -translate-x-1/2
          rounded-full
          opacity-40
          blur-3xl
        "
        style={{
          background:
            "radial-gradient(circle, rgba(212,175,55,.22), transparent 70%)",
        }}
      />

      {/* Bottom light */}
      <div
        className="
          absolute
          bottom-0
          left-1/2
          h-[500px]
          w-[1200px]
          -translate-x-1/2
          rounded-full
          blur-3xl
          opacity-30
        "
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,.95), transparent 70%)",
        }}
      />
    </>
  );
}
"use client";

export default function LuxuryBackground() {
  return (
    <>
      {/* Top Glow */}

      <div
        className="
        absolute
        top-0
        left-1/2
        h-[700px]
        w-[700px]
        -translate-x-1/2
        rounded-full
        bg-[var(--color-gold)]
        opacity-[0.05]
        blur-[180px]
      "
      />

      {/* Bottom */}

      <div
        className="
        absolute
        bottom-0
        right-0
        h-[500px]
        w-[500px]
        rounded-full
        bg-yellow-200
        opacity-[0.05]
        blur-[180px]
      "
      />

      {/* Grid */}

      <div
        className="
        absolute
        inset-0
        opacity-[0.03]
        [background-image:linear-gradient(rgba(212,175,55,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,.5)_1px,transparent_1px)]
        [background-size:80px_80px]
      "
      />
    </>
  );
}
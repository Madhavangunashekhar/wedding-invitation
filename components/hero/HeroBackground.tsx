"use client";
import FloatingOrnaments from "@/components/effects/FloatingOrnaments";
export default function HeroBackground() {
  return (
    <>
      {/* ==========================================
          Base Background
      ========================================== */}

      <div className="absolute inset-0 bg-[var(--background-primary)]" />

      {/* ==========================================
          Main Golden Glow
      ========================================== */}

      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[950px]
          w-[950px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          opacity-40
          blur-[220px]
        "
        style={{
          background:
            "radial-gradient(circle, rgba(212,175,55,.18), transparent 72%)",
        }}
      />

      {/* ==========================================
          Top Left Glow
      ========================================== */}

      <div
        className="
          absolute
          -left-32
          -top-32
          h-[500px]
          w-[500px]
          rounded-full
          opacity-40
          blur-[180px]
        "
        style={{
          background:
            "radial-gradient(circle, rgba(255,244,210,.75), transparent 70%)",
        }}
      />

      {/* ==========================================
          Bottom Right Glow
      ========================================== */}

      <div
        className="
          absolute
          -bottom-40
          -right-40
          h-[600px]
          w-[600px]
          rounded-full
          opacity-40
          blur-[180px]
        "
        style={{
          background:
            "radial-gradient(circle, rgba(255,240,210,.65), transparent 72%)",
        }}
      />

      {/* ==========================================
          Decorative Gold Circle
      ========================================== */}

      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[720px]
          w-[720px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          border
          border-[rgba(212,175,55,.10)]
        "
      />

      {/* ==========================================
          Decorative Inner Circle
      ========================================== */}

      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[520px]
          w-[520px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          border
          border-[rgba(212,175,55,.06)]
        "
      />

      {/* ==========================================
          Luxury Noise Overlay
      ========================================== */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.03]
          mix-blend-overlay
        "
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #000 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      {/* ==========================================
          Floating Luxury Ornaments
      ========================================== */}

      <FloatingOrnaments />
    </>
  );
}
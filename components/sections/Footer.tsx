"use client";

import FadeUp from "@/components/animations/FadeUp";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="
        relative
        overflow-hidden
        bg-[#1f1f1f]
        py-24
        text-white
      "
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.12),transparent_65%)]
        "
      />

      <div className="page-container relative z-10">

        <FadeUp>

          {/* Couple */}

          <div className="text-center">

            <p className="uppercase tracking-[0.45em] text-gray-400">
              Thank You
            </p>

            <h2
              className="mt-6 text-5xl md:text-6xl"
              style={{
                fontFamily: "var(--font-script)",
              }}
            >
              Pooja

              <span className="mx-5 text-[var(--color-gold)]">
                ❤
              </span>

              Prasanna
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-300">
              We are truly grateful for your love,
              blessings, prayers and presence as we begin
              this beautiful journey together.
            </p>

          </div>

          {/* Divider */}

          <div className="luxury-divider mt-16" />

          {/* Closing Quote */}

          <div className="mt-16 text-center">

            <Heart
              className="mx-auto text-[var(--color-gold)]"
              size={32}
            />

            <p
              className="mx-auto mt-8 max-w-3xl text-2xl italic text-gray-300"
              style={{
                fontFamily: "var(--font-script)",
              }}
            >
              "A lifetime of love begins with a single promise."
            </p>

          </div>

          {/* Copyright */}

          <div className="mt-20 border-t border-white/10 pt-8 text-center">

            <p className="text-sm tracking-widest text-gray-500">
              © 2026 Pooja & Prasanna
            </p>

            <p className="mt-3 text-xs tracking-[0.3em] text-gray-600">
              MADE WITH LOVE
            </p>

          </div>

        </FadeUp>

      </div>
    </footer>
  );
}
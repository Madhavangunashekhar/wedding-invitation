"use client";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import Navbar from "@/components/navigation/Navbar";

import WeddingDetails from "@/components/sections/WeddingDetails";
import Timeline from "@/components/sections/Timeline";
import Countdown from "@/components/sections/Countdown";
import Venue from "@/components/sections/Venue";

import Footer from "@/components/footer/Footer";

import FallingPetals from "@/components/effects/FallingPetals";
import FloatingButterflies from "@/components/effects/FloatingButterflies";
import SectionTransition from "@/components/effects/SectionTransition";

import BotanicalBackground from "@/components/ui/BotanicalBackground";

import HeroContent from "./HeroContent";

export default function Hero() {
  const reduceMotion =
    useReducedMotion();

  return (
    <>
      <Navbar />

      {/* ==========================================
          HERO
      ========================================== */}

      <main
        id="hero"
        className="
          relative
          h-[100svh]
          w-full
          scroll-mt-24
          overflow-hidden
          bg-[rgb(250,248,242)]
        "
      >
        {/* ==========================================
            Background
        ========================================== */}

        <div
          className="
            absolute
            inset-0
            z-0
          "
        >
          <BotanicalBackground
            src="/images/wedding-bg-greenhouse.webp"
            overlay="light"
            position="center top"
            mobileFit="fill"
            desktopFit="fill"
            priority
          />
        </div>

        {/* ==========================================
            Very Soft Overlay
        ========================================== */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-0
            z-[2]
            bg-[rgba(250,248,242,0.015)]
          "
        />

        {/* ==========================================
            Falling Petals
        ========================================== */}

        <FallingPetals />

        {/* ==========================================
            Floating Butterflies
        ========================================== */}

        <FloatingButterflies />

        {/* ==========================================
            Invitation Content
        ========================================== */}

        <HeroContent />

        {/* ==========================================
            Scroll Indicator
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 1,
            duration: 0.8,
          }}
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            bottom-[calc(24px+env(safe-area-inset-bottom,0px))]
            left-1/2
            z-20
            flex
            -translate-x-1/2
            flex-col
            items-center
            gap-[2px]
          "
        >
          {[0, 1, 2].map(
            (index) => (
              <svg
                key={index}
                width="18"
                height="10"
                viewBox="0 0 18 10"
                fill="none"
                className={
                  reduceMotion
                    ? "opacity-60"
                    : "hero-scroll-chevron"
                }
              >
                <path
                  d="
                    M1.5 1.5
                    L9 8.5
                    L16.5 1.5
                  "
                  stroke="rgba(184,138,59,0.72)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )
          )}
        </motion.div>
      </main>

      {/* ==========================================
          WEDDING DETAILS
      ========================================== */}

      <WeddingDetails />

      <SectionTransition
        tone="ivory-to-white"
      />

      {/* ==========================================
          TIMELINE
      ========================================== */}

      <Timeline />

      <SectionTransition
        tone="white-to-ivory"
      />

      {/* ==========================================
          COUNTDOWN
      ========================================== */}

      <Countdown />

      <SectionTransition
        tone="ivory"
      />

      {/* ==========================================
          VENUE
      ========================================== */}

      <Venue />

      {/* ==========================================
          FOOTER
      ========================================== */}

      <Footer />
    </>
  );
}
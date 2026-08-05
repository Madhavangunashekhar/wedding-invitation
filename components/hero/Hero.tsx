"use client";

import Navbar from "@/components/navigation/Navbar";

import WeddingDetails from "@/components/sections/WeddingDetails";
import Timeline from "@/components/sections/Timeline";
import Countdown from "@/components/sections/Countdown";
import Footer from "@/components/footer/Footer";

import SectionTransition from "@/components/effects/SectionTransition";

import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";

export default function Hero() {
  return (
    <>
      <Navbar />

      {/* ==========================================
          Hero Section
      ========================================== */}

      <main
        id="hero"
        className="
          relative
          flex
          min-h-screen
          scroll-mt-24
          items-center
          justify-center
          overflow-hidden
          bg-[var(--background-primary)]
          px-5
          pb-16
          pt-28
          sm:px-6
          md:pb-20
        "
      >
        <HeroBackground />

        <HeroContent />
      </main>

      {/* ==========================================
          Wedding Details
      ========================================== */}

      <WeddingDetails />

      {/* ==========================================
          Wedding Details → Timeline
      ========================================== */}

      <SectionTransition
        tone="ivory-to-white"
        symbol="✦"
      />

      {/* ==========================================
          Timeline
      ========================================== */}

      <Timeline />

      {/* ==========================================
          Timeline → Countdown
      ========================================== */}

      <SectionTransition
        tone="white-to-ivory"
        symbol="✦"
      />

      {/* ==========================================
          Countdown
      ========================================== */}

      <Countdown />

      {/* ==========================================
          Countdown → Footer
      ========================================== */}

      <SectionTransition
        tone="ivory"
        symbol="✝"
      />

      {/* ==========================================
          Footer
      ========================================== */}

      <Footer />
    </>
  );
}
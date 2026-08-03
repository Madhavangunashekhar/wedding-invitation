"use client";

import Navbar from "@/components/navigation/Navbar";

import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";

import WeddingDetails from "@/components/sections/WeddingDetails";
import Timeline from "@/components/sections/Timeline";
import Countdown from "@/components/sections/Countdown";
import Footer from "@/components/footer/Footer";

export default function Hero() {
  return (
    <>
      {/* ============================
          Navigation
      ============================ */}

      <Navbar />

      {/* ============================
          Hero Section
      ============================ */}

      <main
        id="hero"
        className="
          relative
          flex
          min-h-screen
          items-center
          justify-center
          overflow-hidden
          bg-[var(--background-primary)]
          px-6
          pt-20
        "
      >
        {/* Background */}

        <HeroBackground />

        {/* Hero Content */}

        <HeroContent />
      </main>

      {/* ============================
          Remaining Sections
      ============================ */}

      <WeddingDetails />

      <Timeline />

      <Countdown />

      <Footer />
    </>
  );
}
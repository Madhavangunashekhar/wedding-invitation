"use client";

import { motion } from "framer-motion";

import Navbar from "@/components/navigation/Navbar";
import HeroCountdown from "@/components/hero/HeroCountdown";
import LoveStory from "@/components/sections/LoveStory";
import { wedding } from "@/data/wedding";
import WeddingDetails from "@/components/sections/WeddingDetails";
import Timeline from "@/components/sections/Timeline";
import Countdown from "@/components/sections/Countdown";
import Footer from "../footer/Footer";

export default function Hero() {
  return (
    <>
      <Navbar />

      <main
        id="hero"
        className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--background-primary)] px-6 pt-20"
      >
        {/* ===========================
            Background
        ============================ */}

        <div className="absolute inset-0">

          {/* Center Glow */}

          <div
            className="
              absolute
              left-1/2
              top-1/2
              h-[900px]
              w-[900px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-yellow-300/20
              blur-[220px]
            "
          />

          {/* Left Glow */}

          <div
            className="
              absolute
              left-0
              top-0
              h-72
              w-72
              rounded-full
              bg-yellow-100/40
              blur-3xl
            "
          />

          {/* Right Glow */}

          <div
            className="
              absolute
              bottom-0
              right-0
              h-72
              w-72
              rounded-full
              bg-amber-100/40
              blur-3xl
            "
          />
        </div>

        {/* ===========================
            Hero Content
        ============================ */}

        <motion.section
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          className="relative z-10 mx-auto max-w-5xl text-center"
        >
          {/* Small Heading */}

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .2 }}
            className="
              mb-8
              uppercase
              tracking-[0.55em]
              text-gray-500
            "
          >
            Together With Their Families
          </motion.p>

          {/* Bride */}

          <motion.h1
            initial={{
              opacity: 0,
              scale: .95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              delay: .4,
            }}
            className="
              font-[var(--font-script)]
              text-7xl
              text-gray-800
              md:text-8xl
              lg:text-9xl
            "
          >
            {wedding.bride.firstName}
          </motion.h1>

          {/* Heart */}

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: .6,
            }}
            className="
              my-4
              text-5xl
              text-[var(--color-gold)]
            "
          >
            ❤
          </motion.div>

          {/* Groom */}

          <motion.h1
            initial={{
              opacity: 0,
              scale: .95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              delay: .8,
            }}
            className="
              font-[var(--font-script)]
              text-7xl
              text-gray-800
              md:text-8xl
              lg:text-9xl
            "
          >
            {wedding.groom.firstName}
          </motion.h1>

          {/* Divider */}

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 1,
            }}
            className="
              my-12
              flex
              items-center
              justify-center
              gap-5
            "
          >
            <div className="h-px w-24 bg-[var(--color-gold)]" />

            <div className="text-2xl text-[var(--color-gold)]">
              ✝
            </div>

            <div className="h-px w-24 bg-[var(--color-gold)]" />
          </motion.div>

          {/* Date */}

          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 1.2,
            }}
            className="
              text-lg
              uppercase
              tracking-[0.45em]
              text-gray-600
            "
          >
            September 4, 2026
          </motion.p>

          {/* Venue */}

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 1.4,
            }}
            className="
              mt-8
              space-y-2
            "
          >
            <p className="text-2xl font-medium text-gray-700">
              CSI St. Andrew's Church
            </p>

            <p className="text-lg text-gray-600">
              Oorgaum, KGF
            </p>

            <p className="text-lg text-gray-600">
              9:00 AM
            </p>
          </motion.div>

          {/* Countdown */}

          <HeroCountdown />

          {/* CTA Buttons */}

          <div className="mt-16 flex flex-wrap items-center justify-center gap-6">

            <a
              href="#details"
              className="
                rounded-full
                bg-[var(--color-gold)]
                px-8
                py-4
                font-medium
                text-white
                shadow-lg
                transition
                hover:scale-105
              "
            >
              Wedding Details
            </a>

            <a
              href="#venue"
              className="
                rounded-full
                border
                border-[var(--color-gold)]
                px-8
                py-4
                font-medium
                text-[var(--color-gold)]
                transition
                hover:bg-[var(--color-gold)]
                hover:text-white
              "
            >
              View Venue
            </a>

          </div>

          {/* Scroll */}

          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            className="mt-20"
          >
            <p
              className="
                text-xs
                uppercase
                tracking-[0.45em]
                text-gray-400
              "
            >
              Scroll Down
            </p>

            <div className="mx-auto mt-4 flex h-12 w-6 justify-center rounded-full border border-[var(--color-gold)]">
              <motion.div
                animate={{
                  y: [0, 18, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                }}
                className="mt-2 h-2 w-2 rounded-full bg-[var(--color-gold)]"
              />
            </div>
          </motion.div>
        </motion.section>
      </main>

      {/* Next Section */}

    <WeddingDetails />
    <Timeline />
    <Countdown />
    <Footer />
    </>
  );
}
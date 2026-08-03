"use client";

import { motion } from "framer-motion";

import { wedding } from "@/data/wedding";

import HeroCountdown from "./HeroCountdown";
import HeroActions from "./HeroActions";
import ScrollIndicator from "./ScrollIndicator";

export default function HeroContent() {
  const formattedDate = new Date(
    wedding.weddingDate
  ).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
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
      className="
        relative
        z-10
        mx-auto
        max-w-5xl
        text-center
      "
    >
      {/* Small Heading */}

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="
          mb-8
          uppercase
          tracking-[0.55em]
          text-gray-500
        "
      >
        Together with their families
      </motion.p>

      {/* Bride */}

      <motion.h1
        initial={{
          opacity: 0,
          scale: 0.95,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          delay: 0.4,
        }}
        className="
          font-[var(--font-script)]
          text-6xl
          text-gray-800
          sm:text-7xl
          md:text-8xl
          lg:text-9xl
        "
      >
        {wedding.bride.firstName}
      </motion.h1>

      {/* Heart */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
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
          scale: 0.95,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          delay: 0.8,
        }}
        className="
          font-[var(--font-script)]
          text-6xl
          text-gray-800
          sm:text-7xl
          md:text-8xl
          lg:text-9xl
        "
      >
        {wedding.groom.firstName}
      </motion.h1>

      {/* Divider */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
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

      {/* Wedding Date */}

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="
          text-lg
          uppercase
          tracking-[0.45em]
          text-gray-600
        "
      >
        {formattedDate}
      </motion.p>

      {/* Ceremony */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="mt-8 space-y-2"
      >
        <p className="text-2xl font-medium text-gray-700">
          {wedding.ceremony.name}
        </p>

        <p className="text-lg text-gray-600">
          {wedding.ceremony.address},{" "}
          {wedding.ceremony.city}
        </p>

        <p className="text-lg text-gray-600">
          {wedding.ceremony.time}
        </p>
      </motion.div>

      {/* Countdown */}

      <HeroCountdown />

      {/* Buttons */}

      <HeroActions />

      {/* Scroll */}

      <ScrollIndicator />
    </motion.section>
  );
}
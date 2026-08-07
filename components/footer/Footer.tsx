"use client";

import { motion } from "framer-motion";

import { wedding } from "@/data/wedding";

export default function Footer() {
  const formattedDate = new Date(
    wedding.weddingDate
  ).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <footer
      id="footer"
      className="scroll-mt-24 relative overflow-hidden bg-[var(--background-primary)] py-28"
    >
      {/* Background Glow */}

      <div className="absolute inset-0">

        <div
          className="
            absolute
            left-1/2
            top-1/2
            h-[700px]
            w-[700px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-yellow-300/10
            blur-[160px]
          "
        />

      </div>

      <motion.div
        initial={{
          opacity: 0,
          y: 60,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true }}
        transition={{
          duration: 1,
        }}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
      >
        {/* Cross */}

        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{
            delay: 0.3,
          }}
          className="mb-8 text-5xl text-[var(--color-gold)]"
        >
          ✝
        </motion.div>

        {/* Heading */}

        <p className="mb-6 uppercase tracking-[0.5em] text-gray-500">
          Thank You
        </p>

        {/* Couple Names */}

        <h2
          className="
            font-[var(--font-script)]
            text-6xl
            text-gray-800
            md:text-7xl
          "
        >
          {wedding.groom.firstName}

          <span className="mx-5 text-[var(--color-gold)]">
            ❤
          </span>

          {wedding.bride.firstName}
        </h2>

        {/* Divider */}

        <div className="mx-auto my-12 h-px w-44 bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent" />

        {/* Message */}

        <p className="mx-auto max-w-xl text-lg leading-8 text-gray-600">
          Thank you for celebrating one of the most
          meaningful days of our lives. Your love,
          prayers, and blessings will forever remain
          in our hearts.
        </p>

        {/* Date */}

        <p className="mt-12 text-xl text-gray-700">
          {formattedDate}
        </p>

        {/* Venue */}

        <p className="mt-3 text-gray-500">
          {wedding.ceremony.name}
          <br />
          {wedding.ceremony.city}
        </p>

        {/* Bottom */}

        <div className="mt-16">

          <div className="mx-auto mb-6 h-px w-24 bg-[var(--color-gold)]" />

          <p className="text-sm uppercase tracking-[0.35em] text-[var(--color-gold)]">
            Made with Love
          </p>

        </div>

      </motion.div>
    </footer>
  );
}
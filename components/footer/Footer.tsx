"use client";

import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";

export default function Footer() {
  return (
    <section className="relative overflow-hidden py-32">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08),transparent_70%)]" />

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
      >
        <div className="mb-10 text-4xl text-[#D4AF37]">
          ✝
        </div>

        <p className="mb-6 tracking-[0.4em] text-gray-500 uppercase">
          Thank You
        </p>

        <h2 className="mb-6 font-[var(--font-script)] text-7xl text-gray-800">
          {wedding.bride.firstName}
          <span className="mx-4 text-[#D4AF37]">&</span>
          {wedding.groom.firstName}
        </h2>

        <p className="mb-10 text-lg leading-8 text-gray-600">
          We look forward to celebrating this joyful occasion
          with you and your family.
        </p>

        <div className="mx-auto mb-10 h-px w-52 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

        <blockquote className="mx-auto max-w-2xl italic text-gray-600">
          “Therefore what God has joined together,
          let no one separate.”
        </blockquote>

        <p className="mt-4 text-sm tracking-[0.35em] uppercase text-[#D4AF37]">
          Mark 10:9
        </p>

        <div className="mt-16">
          <p className="text-lg text-gray-500">
            September 4, 2026
          </p>

          <p className="mt-2 text-gray-400">
            CSI St. Andrew's Church • KGF
          </p>
        </div>
      </motion.div>
    </section>
  );
}
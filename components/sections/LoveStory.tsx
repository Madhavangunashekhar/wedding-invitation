"use client";

import { motion } from "framer-motion";

export default function LoveStory() {
  return (
    <section className="relative overflow-hidden bg-white py-32">
      {/* Background Glow */}

      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-yellow-200/20 blur-[180px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="mb-4 uppercase tracking-[0.45em] text-yellow-700"
        >
          Our Story
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mb-12 font-[var(--font-display)] text-5xl"
        >
          A Love Story Written by God
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: .2 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 flex items-center justify-center gap-5"
        >
          <div className="h-px w-20 bg-yellow-500" />
          <div className="text-2xl text-yellow-600">✝</div>
          <div className="h-px w-20 bg-yellow-500" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-xl leading-10 text-gray-600"
        >
          Two hearts, guided by faith and filled with love,
          found each other through God's beautiful plan.

          <br /><br />

          What began as friendship slowly became a journey
          filled with trust, hope, prayers and countless
          blessings.

          <br /><br />

          With Christ at the center of our relationship,
          we now begin a new chapter together —
          a lifetime of love, laughter and God's grace.

        </motion.p>
      </div>
    </section>
  );
}
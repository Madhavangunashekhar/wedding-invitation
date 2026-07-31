"use client";

import { motion } from "framer-motion";
import { CalendarDays, Church, Clock3, Heart } from "lucide-react";

import InfoCard from "@/components/ui/InfoCard";
import { wedding } from "@/data/wedding";

export default function WeddingDetails() {
  return (
    <section
      id="details"
      className="bg-[var(--background-primary)] py-28"
    >
      <div className="page-container">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <p className="uppercase tracking-[0.4em] text-gray-500">
            Our Wedding
          </p>

          <h2
            className="mt-6 text-5xl md:text-6xl"
            style={{
              fontFamily: "var(--font-script)",
            }}
          >
            {wedding.bride.firstName}
            <span className="mx-5 text-[var(--color-gold)]">❤</span>
            {wedding.groom.firstName}
          </h2>

          <div className="luxury-divider" />
        </motion.div>

        {/* Cards */}

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Ceremony */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <InfoCard>

              <Church
                className="mb-6 text-[var(--color-gold)]"
                size={38}
              />

              <h3 className="mb-8 text-3xl font-semibold">
                Wedding Ceremony
              </h3>

              <div className="space-y-5">

                <p className="flex items-center gap-3">
                  <CalendarDays size={20} />
                  Friday, September 4, 2026
                </p>

                <p className="flex items-center gap-3">
                  <Clock3 size={20} />
                  9:00 AM
                </p>

                <p className="flex items-center gap-3">
                  <Church size={20} />
                  CSI St. Andrew's Church
                </p>

                <p className="pl-8 text-gray-600">
                  Oorgaum, KGF
                </p>

              </div>

            </InfoCard>
          </motion.div>

          {/* Reception */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <InfoCard>

              <Heart
                className="mb-6 text-[var(--color-gold)]"
                size={38}
              />

              <h3 className="mb-8 text-3xl font-semibold">
                Reception
              </h3>

              <div className="space-y-5">

                <p className="flex items-center gap-3">
                  <Clock3 size={20} />
                  12:30 PM
                </p>

                <p className="flex items-center gap-3">
                  <Heart size={20} />
                  Mazad Grand Mahal
                </p>

                <p className="pl-8 text-gray-600">
                  Ashok Nagar
                  <br />
                  Oorgaumpet Road
                  <br />
                  KGF
                </p>

              </div>

            </InfoCard>
          </motion.div>

        </div>

        {/* Bible Verse */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-24 max-w-4xl"
        >
          <InfoCard className="text-center">

            <p
              className="text-5xl"
              style={{
                fontFamily: "var(--font-script)",
              }}
            >
              ✝
            </p>

            <blockquote className="mx-auto mt-8 max-w-2xl text-2xl leading-relaxed italic">
              "Therefore what God has joined together,
              let no one separate."
            </blockquote>

            <p className="mt-8 uppercase tracking-[0.3em] text-[var(--color-gold)]">
              Mark 10:9
            </p>

          </InfoCard>
        </motion.div>

      </div>
    </section>
  );
}
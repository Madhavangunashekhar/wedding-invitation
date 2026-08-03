"use client";

import {
  CalendarDays,
  Church,
  Clock3,
  Heart,
} from "lucide-react";

import FadeUp from "@/components/animations/FadeUp";
import InfoCard from "@/components/ui/InfoCard";
import { wedding } from "@/data/wedding";

export default function WeddingDetails() {
  const formattedDate = new Date(
    wedding.weddingDate
  ).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <section
      id="details"
      className="bg-[var(--background-primary)] py-28"
    >
      <div className="page-container">

        {/* ===========================
            Heading
        =========================== */}

        <FadeUp>
          <div className="mb-20 text-center">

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

              <span className="mx-5 text-[var(--color-gold)]">
                ❤
              </span>

              {wedding.groom.firstName}
            </h2>

            <div className="luxury-divider" />

          </div>
        </FadeUp>

        {/* ===========================
            Cards
        =========================== */}

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Ceremony */}

          <FadeUp delay={0.2}>
            <InfoCard>

              <Church
                size={38}
                className="mb-6 text-[var(--color-gold)]"
              />

              <h3 className="mb-8 text-3xl font-semibold">
                Wedding Ceremony
              </h3>

              <div className="space-y-5">

                <p className="flex items-center gap-3">
                  <CalendarDays size={20} />
                  {formattedDate}
                </p>

                <p className="flex items-center gap-3">
                  <Clock3 size={20} />
                  {wedding.ceremony.time}
                </p>

                <p className="flex items-center gap-3">
                  <Church size={20} />
                  {wedding.ceremony.name}
                </p>

                <p className="pl-8 text-gray-600">
                  {wedding.ceremony.address},{" "}
                  {wedding.ceremony.city}
                </p>

              </div>

            </InfoCard>
          </FadeUp>

          {/* Reception */}

          <FadeUp delay={0.4}>
            <InfoCard>

              <Heart
                size={38}
                className="mb-6 text-[var(--color-gold)]"
              />

              <h3 className="mb-8 text-3xl font-semibold">
                Reception
              </h3>

              <div className="space-y-5">

                <p className="flex items-center gap-3">
                  <Clock3 size={20} />
                  {wedding.reception.time}
                </p>

                <p className="flex items-center gap-3">
                  <Heart size={20} />
                  {wedding.reception.name}
                </p>

                <p className="pl-8 text-gray-600">
                  {wedding.reception.address}

                  <br />

                  {wedding.reception.city}
                </p>

              </div>

            </InfoCard>
          </FadeUp>

        </div>

        {/* ===========================
            Bible Verse
        =========================== */}

        <FadeUp delay={0.6}>

          <div className="mx-auto mt-24 max-w-4xl">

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

          </div>

        </FadeUp>

      </div>
    </section>
  );
}
"use client";

import { wedding } from "@/data/wedding";

import Reveal from "@/components/animations/Reveal";
import FadeScale from "@/components/animations/FadeScale";
import Floating from "@/components/animations/Floating";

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
    <section
      className="
        relative
        z-10
        mx-auto
        max-w-5xl
        text-center
      "
    >
      {/* Small Heading */}

      <Reveal>
        <p
          className="
            mb-8
            uppercase
            tracking-[0.55em]
            text-gray-500
          "
        >
          Together with their families
        </p>
      </Reveal>

      {/* Bride */}

      <Reveal delay={0.15}>
        <h1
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
        </h1>
      </Reveal>

      {/* Cross */}

      <Reveal delay={0.3}>
        <Floating duration={6}>
          <div
            className="
              my-5
              text-5xl
              text-[var(--color-gold)]
            "
          >
            ✝
          </div>
        </Floating>
      </Reveal>

      {/* Groom */}

      <Reveal delay={0.45}>
        <h1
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
        </h1>
      </Reveal>

      {/* Divider */}

      <Reveal delay={0.6}>
        <div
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
        </div>
      </Reveal>

      {/* Wedding Date */}

      <Reveal delay={0.75}>
        <p
          className="
            text-lg
            uppercase
            tracking-[0.45em]
            text-gray-600
          "
        >
          {formattedDate}
        </p>
      </Reveal>

      {/* Ceremony */}

      <Reveal delay={0.9}>
        <div className="mt-8 space-y-2">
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
        </div>
      </Reveal>

      {/* Countdown */}

      <FadeScale delay={1.05}>
        <HeroCountdown />
      </FadeScale>

      {/* Actions */}

      <FadeScale delay={1.2}>
        <HeroActions />
      </FadeScale>

      {/* Scroll Indicator */}

      <FadeScale delay={1.35}>
        <Floating duration={5}>
          <ScrollIndicator />
        </Floating>
      </FadeScale>
    </section>
  );
}
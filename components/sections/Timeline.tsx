"use client";

import FadeUp from "@/components/animations/FadeUp";

import {
  timeline,
} from "@/data/timeline";

import TimelineItem from "@/components/ui/TimelineItem";

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="
        relative
        scroll-mt-24
        overflow-hidden
        bg-[var(--gradient-sage)]
        py-24
        sm:py-28
        lg:py-32
      "
    >
      {/* ==========================================
          Botanical Ambient Background
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
        "
      >
        {/* Top-right sage glow */}

        <div
          className="
            absolute
            -right-36
            -top-32
            h-[440px]
            w-[440px]
            rounded-full
            bg-[rgba(133,141,105,0.12)]
            blur-[130px]
          "
        />

        {/* Left champagne glow */}

        <div
          className="
            absolute
            -left-40
            top-[36%]
            h-[480px]
            w-[480px]
            rounded-full
            bg-[rgba(170,138,75,0.08)]
            blur-[150px]
          "
        />

        {/* Bottom sage glow */}

        <div
          className="
            absolute
            -bottom-44
            right-[20%]
            h-[500px]
            w-[500px]
            rounded-full
            bg-[rgba(166,173,136,0.10)]
            blur-[150px]
          "
        />

        {/* Subtle vertical light */}

        <div
          className="
            absolute
            left-1/2
            top-0
            h-full
            w-[520px]
            -translate-x-1/2
            bg-[linear-gradient(to_bottom,rgba(255,255,255,0.10),rgba(255,255,255,0.28),rgba(255,255,255,0.08))]
            blur-[90px]
          "
        />
      </div>

      <div
        className="
          page-container
          relative
          z-10
          max-w-4xl
        "
      >
        {/* ==========================================
            Heading
      ========================================== */}

        <FadeUp>
          <div
            className="
              mx-auto
              max-w-3xl
              text-center
            "
          >
            {/* Decorative diamond */}

            <div
              aria-hidden="true"
              className="
                mx-auto
                mb-7
                h-3
                w-3
                rotate-45
                border
                border-[var(--color-gold)]
              "
            />

            <p
              className="
                text-[0.68rem]
                font-medium
                uppercase
                tracking-[0.38em]
                text-[var(--color-olive-deep)]
                sm:text-xs
                sm:tracking-[0.48em]
              "
            >
              Wedding Timeline
            </p>

            <h2
              className="
                mt-6
                text-5xl
                leading-tight
                text-[var(--color-brown)]
                sm:text-6xl
                md:text-7xl
              "
              style={{
                fontFamily:
                  "var(--font-script)",
              }}
            >
              Our Special Day
            </h2>

            <p
              className="
                mx-auto
                mt-7
                max-w-xl
                text-sm
                leading-7
                text-[var(--text-secondary)]
                sm:text-base
              "
            >
              A beautiful day of
              prayer, celebration,
              love, and fellowship.
            </p>

            {/* Divider */}

            <div
              className="
                mx-auto
                mt-8
                flex
                items-center
                justify-center
                gap-4
              "
            >
              <span
                className="
                  h-px
                  w-16
                  bg-gradient-to-r
                  from-transparent
                  to-[var(--color-gold)]
                  sm:w-24
                "
              />

              <span
                className="
                  h-1.5
                  w-1.5
                  rotate-45
                  border
                  border-[var(--color-gold)]
                "
              />

              <span
                className="
                  h-px
                  w-16
                  bg-gradient-to-l
                  from-transparent
                  to-[var(--color-gold)]
                  sm:w-24
                "
              />
            </div>
          </div>
        </FadeUp>

        {/* ==========================================
            Timeline Items
      ========================================== */}

        <div
          className="
            mx-auto
            mt-16
            max-w-3xl
            sm:mt-20
          "
        >
          {timeline.map(
            (
              item,
              index
            ) => {
              const Icon =
                item.icon;

              const isLast =
                index ===
                timeline.length -
                  1;

              return (
                <FadeUp
                  key={
                    item.title
                  }
                  delay={
                    0.12 *
                    (index +
                      1)
                  }
                >
                  <TimelineItem
                    icon={
                      <Icon
                        size={21}
                        strokeWidth={
                          1.6
                        }
                      />
                    }
                    title={
                      item.title
                    }
                    time={
                      item.time
                    }
                    description={
                      item.description
                    }
                    isLast={
                      isLast
                    }
                  />
                </FadeUp>
              );
            }
          )}
        </div>

        {/* ==========================================
            Closing Ornament
      ========================================== */}

        <FadeUp
          delay={0.7}
        >
          <div
            className="
              mt-5
              flex
              flex-col
              items-center
              text-center
            "
          >
            <div
              aria-hidden="true"
              className="
                relative
                flex
                h-8
                w-6
                items-center
                justify-center
              "
            >
              <span
                className="
                  absolute
                  h-8
                  w-[1.5px]
                  rounded-full
                  bg-[var(--color-gold)]
                "
              />

              <span
                className="
                  absolute
                  top-[9px]
                  h-[1.5px]
                  w-5
                  rounded-full
                  bg-[var(--color-gold)]
                "
              />
            </div>

            <p
              className="
                mt-5
                text-[0.64rem]
                font-medium
                uppercase
                tracking-[0.28em]
                text-[var(--color-olive)]
              "
            >
              A Day Blessed
              With Love
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
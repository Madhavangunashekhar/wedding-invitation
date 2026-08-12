"use client";

import {
  CalendarDays,
  Church,
  Clock3,
  Heart,
  MapPin,
} from "lucide-react";

import Reveal from "@/components/animations/Reveal";
import Stagger from "@/components/animations/Stagger";
import FadeScale from "@/components/animations/FadeScale";

import InfoCard from "@/components/ui/InfoCard";

import {
  wedding,
} from "@/data/wedding";

export default function WeddingDetails() {
  const formattedDate =
    new Date(
      wedding.weddingDate
    ).toLocaleDateString(
      "en-IN",
      {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone:
          "Asia/Kolkata",
      }
    );

  return (
    <section
      id="details"
      className="
        relative
        scroll-mt-24
        overflow-hidden
        bg-[var(--gradient-pearl)]
        py-24
        sm:py-28
        lg:py-32
      "
    >
      {/* ==========================================
          Botanical ambient background
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
        "
      >
        {/* Top sage glow */}

        <div
          className="
            absolute
            -left-32
            -top-32
            h-[420px]
            w-[420px]
            rounded-full
            bg-[rgba(166,173,136,0.13)]
            blur-[120px]
          "
        />

        {/* Right champagne glow */}

        <div
          className="
            absolute
            -right-40
            top-[32%]
            h-[480px]
            w-[480px]
            rounded-full
            bg-[rgba(170,138,75,0.08)]
            blur-[140px]
          "
        />

        {/* Bottom sage glow */}

        <div
          className="
            absolute
            -bottom-44
            left-1/3
            h-[500px]
            w-[500px]
            rounded-full
            bg-[rgba(133,141,105,0.08)]
            blur-[150px]
          "
        />
      </div>

      <div
        className="
          page-container
          relative
          z-10
        "
      >
        {/* ==========================================
            Section Heading
      ========================================== */}

        <Reveal>
          <div
            className="
              mx-auto
              max-w-3xl
              text-center
            "
          >
            {/* CSS Cross */}

            <div
              aria-hidden="true"
              className="
                relative
                mx-auto
                mb-7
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
                text-[0.68rem]
                font-medium
                uppercase
                tracking-[0.38em]
                text-[var(--color-olive-deep)]
                sm:text-xs
                sm:tracking-[0.48em]
              "
            >
              The Celebration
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
              Wedding Details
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
              With joyful hearts,
              we invite you to
              celebrate this
              blessed beginning
              with us.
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
        </Reveal>

        {/* ==========================================
            Ceremony + Reception Cards
      ========================================== */}

        <Stagger
          className="
            mx-auto
            mt-16
            grid
            max-w-5xl
            gap-7
            lg:mt-20
            lg:grid-cols-2
            lg:gap-8
          "
        >
          {/* ======================================
              Ceremony
          ====================================== */}

          <InfoCard>
            <div
              className="
                flex
                flex-col
                items-center
                text-center
              "
            >
              {/* Icon */}

              <div
                className="
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[rgba(170,138,75,0.24)]
                  bg-[rgba(247,243,232,0.72)]
                  text-[var(--color-gold)]
                  shadow-[0_12px_35px_rgba(170,138,75,0.10)]
                "
              >
                <Church
                  size={28}
                  strokeWidth={1.5}
                />
              </div>

              {/* Label */}

              <p
                className="
                  mt-6
                  text-[0.64rem]
                  font-semibold
                  uppercase
                  tracking-[0.34em]
                  text-[var(--color-olive)]
                "
              >
                Ceremony
              </p>

              <h3
                className="
                  mt-3
                  text-3xl
                  font-medium
                  text-[var(--color-brown)]
                  sm:text-4xl
                "
                style={{
                  fontFamily:
                    "var(--font-heading)",
                }}
              >
                Wedding Ceremony
              </h3>

              {/* Small divider */}

              <div
                className="
                  my-7
                  h-px
                  w-16
                  bg-[rgba(170,138,75,0.35)]
                "
              />

              {/* Details */}

              <div
                className="
                  w-full
                  space-y-5
                  text-left
                "
              >
                <div
                  className="
                    flex
                    items-start
                    gap-4
                  "
                >
                  <CalendarDays
                    size={19}
                    strokeWidth={1.6}
                    className="
                      mt-1
                      shrink-0
                      text-[var(--color-gold)]
                    "
                  />

                  <div>
                    <p
                      className="
                        text-[0.62rem]
                        font-semibold
                        uppercase
                        tracking-[0.20em]
                        text-[var(--color-muted)]
                      "
                    >
                      Date
                    </p>

                    <p
                      className="
                        mt-1
                        text-sm
                        font-medium
                        text-[var(--color-brown)]
                        sm:text-base
                      "
                    >
                      {formattedDate}
                    </p>
                  </div>
                </div>

                <div
                  className="
                    flex
                    items-start
                    gap-4
                  "
                >
                  <Clock3
                    size={19}
                    strokeWidth={1.6}
                    className="
                      mt-1
                      shrink-0
                      text-[var(--color-gold)]
                    "
                  />

                  <div>
                    <p
                      className="
                        text-[0.62rem]
                        font-semibold
                        uppercase
                        tracking-[0.20em]
                        text-[var(--color-muted)]
                      "
                    >
                      Time
                    </p>

                    <p
                      className="
                        mt-1
                        text-sm
                        font-medium
                        text-[var(--color-brown)]
                        sm:text-base
                      "
                    >
                      {
                        wedding
                          .ceremony
                          .time
                      }
                    </p>
                  </div>
                </div>

                <div
                  className="
                    flex
                    items-start
                    gap-4
                  "
                >
                  <MapPin
                    size={19}
                    strokeWidth={1.6}
                    className="
                      mt-1
                      shrink-0
                      text-[var(--color-gold)]
                    "
                  />

                  <div>
                    <p
                      className="
                        text-[0.62rem]
                        font-semibold
                        uppercase
                        tracking-[0.20em]
                        text-[var(--color-muted)]
                      "
                    >
                      Venue
                    </p>

                    <p
                      className="
                        mt-1
                        text-sm
                        font-semibold
                        text-[var(--color-brown)]
                        sm:text-base
                      "
                    >
                      {
                        wedding
                          .ceremony
                          .name
                      }
                    </p>

                    <p
                      className="
                        mt-1
                        text-sm
                        leading-6
                        text-[var(--text-secondary)]
                      "
                    >
                      {
                        wedding
                          .ceremony
                          .address
                      }
                      ,{" "}
                      {
                        wedding
                          .ceremony
                          .city
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </InfoCard>

          {/* ======================================
              Reception
          ====================================== */}

          <InfoCard>
            <div
              className="
                flex
                flex-col
                items-center
                text-center
              "
            >
              <div
                className="
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[rgba(170,138,75,0.24)]
                  bg-[rgba(247,243,232,0.72)]
                  text-[var(--color-gold)]
                  shadow-[0_12px_35px_rgba(170,138,75,0.10)]
                "
              >
                <Heart
                  size={27}
                  strokeWidth={1.5}
                />
              </div>

              <p
                className="
                  mt-6
                  text-[0.64rem]
                  font-semibold
                  uppercase
                  tracking-[0.34em]
                  text-[var(--color-olive)]
                "
              >
                Reception
              </p>

              <h3
                className="
                  mt-3
                  text-3xl
                  font-medium
                  text-[var(--color-brown)]
                  sm:text-4xl
                "
                style={{
                  fontFamily:
                    "var(--font-heading)",
                }}
              >
                Wedding Reception
              </h3>

              <div
                className="
                  my-7
                  h-px
                  w-16
                  bg-[rgba(170,138,75,0.35)]
                "
              />

              <div
                className="
                  w-full
                  space-y-5
                  text-left
                "
              >
                <div
                  className="
                    flex
                    items-start
                    gap-4
                  "
                >
                  <CalendarDays
                    size={19}
                    strokeWidth={1.6}
                    className="
                      mt-1
                      shrink-0
                      text-[var(--color-gold)]
                    "
                  />

                  <div>
                    <p
                      className="
                        text-[0.62rem]
                        font-semibold
                        uppercase
                        tracking-[0.20em]
                        text-[var(--color-muted)]
                      "
                    >
                      Date
                    </p>

                    <p
                      className="
                        mt-1
                        text-sm
                        font-medium
                        text-[var(--color-brown)]
                        sm:text-base
                      "
                    >
                      {formattedDate}
                    </p>
                  </div>
                </div>

                <div
                  className="
                    flex
                    items-start
                    gap-4
                  "
                >
                  <Clock3
                    size={19}
                    strokeWidth={1.6}
                    className="
                      mt-1
                      shrink-0
                      text-[var(--color-gold)]
                    "
                  />

                  <div>
                    <p
                      className="
                        text-[0.62rem]
                        font-semibold
                        uppercase
                        tracking-[0.20em]
                        text-[var(--color-muted)]
                      "
                    >
                      Time
                    </p>

                    <p
                      className="
                        mt-1
                        text-sm
                        font-medium
                        text-[var(--color-brown)]
                        sm:text-base
                      "
                    >
                      {
                        wedding
                          .reception
                          .time
                      }
                    </p>
                  </div>
                </div>

                <div
                  className="
                    flex
                    items-start
                    gap-4
                  "
                >
                  <MapPin
                    size={19}
                    strokeWidth={1.6}
                    className="
                      mt-1
                      shrink-0
                      text-[var(--color-gold)]
                    "
                  />

                  <div>
                    <p
                      className="
                        text-[0.62rem]
                        font-semibold
                        uppercase
                        tracking-[0.20em]
                        text-[var(--color-muted)]
                      "
                    >
                      Venue
                    </p>

                    <p
                      className="
                        mt-1
                        text-sm
                        font-semibold
                        text-[var(--color-brown)]
                        sm:text-base
                      "
                    >
                      {
                        wedding
                          .reception
                          .name
                      }
                    </p>

                    <p
                      className="
                        mt-1
                        text-sm
                        leading-6
                        text-[var(--text-secondary)]
                      "
                    >
                      {
                        wedding
                          .reception
                          .address
                      }
                      ,{" "}
                      {
                        wedding
                          .reception
                          .city
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </InfoCard>
        </Stagger>

        {/* ==========================================
            Bible Verse
      ========================================== */}

        <FadeScale>
          <div
            className="
              mx-auto
              mt-16
              max-w-3xl
              sm:mt-20
            "
          >
            <InfoCard
              className="
                text-center
              "
            >
              {/* CSS Cross */}

              <div
                aria-hidden="true"
                className="
                  relative
                  mx-auto
                  flex
                  h-9
                  w-7
                  items-center
                  justify-center
                "
              >
                <span
                  className="
                    absolute
                    h-9
                    w-[2px]
                    rounded-full
                    bg-[var(--color-gold)]
                  "
                />

                <span
                  className="
                    absolute
                    top-[10px]
                    h-[2px]
                    w-6
                    rounded-full
                    bg-[var(--color-gold)]
                  "
                />
              </div>

              <blockquote
                className="
                  mx-auto
                  mt-7
                  max-w-2xl
                  text-xl
                  leading-9
                  italic
                  text-[var(--color-brown)]
                  sm:text-2xl
                "
                style={{
                  fontFamily:
                    "var(--font-editorial)",
                }}
              >
                “Therefore what
                God has joined
                together, let no
                one separate.”
              </blockquote>

              <p
                className="
                  mt-7
                  text-[0.65rem]
                  font-semibold
                  uppercase
                  tracking-[0.30em]
                  text-[var(--color-gold-deep)]
                "
              >
                Mark 10:9
              </p>
            </InfoCard>
          </div>
        </FadeScale>
      </div>
    </section>
  );
}
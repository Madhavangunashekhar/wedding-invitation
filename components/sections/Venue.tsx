"use client";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import FallingPetals from "@/components/effects/FallingPetals";
import FloatingButterflies from "@/components/effects/FloatingButterflies";

import { wedding } from "@/data/wedding";

const luxuryEase = [
  0.16,
  1,
  0.3,
  1,
] as const;

/* ==========================================
   Floral Ornament
========================================== */

function FloralDivider() {
  return (
    <div
      aria-hidden="true"
      className="
        flex
        w-full
        max-w-[240px]
        items-center
        gap-[14px]
      "
    >
      <span
        className="
          h-px
          flex-1
          bg-gradient-to-r
          from-transparent
          to-[rgba(184,138,59,0.27)]
        "
      />

      <svg
        width="20"
        height="20"
        viewBox="0 0 22 22"
        fill="none"
      >
        <circle
          cx="11"
          cy="11"
          r="4.5"
          fill="#9aaa8e"
          opacity="0.2"
        />

        <path
          d="M11 4C13 7,14 9,11 11C8 9,9 7,11 4Z"
          fill="#9aaa8e"
          opacity="0.6"
        />

        <path
          d="M18 11C15 13,13 14,11 11C13 8,15 9,18 11Z"
          fill="#9aaa8e"
          opacity="0.6"
        />

        <path
          d="M11 18C9 15,8 13,11 11C14 13,13 15,11 18Z"
          fill="#9aaa8e"
          opacity="0.6"
        />

        <path
          d="M4 11C7 9,9 8,11 11C9 14,7 13,4 11Z"
          fill="#9aaa8e"
          opacity="0.6"
        />

        <circle
          cx="11"
          cy="11"
          r="2.2"
          fill="#B88A3B"
          opacity="0.85"
        />
      </svg>

      <span
        className="
          h-px
          flex-1
          bg-gradient-to-l
          from-transparent
          to-[rgba(184,138,59,0.27)]
        "
      />
    </div>
  );
}

/* ==========================================
   Venue Panel
========================================== */

interface VenuePanelProps {
  label: string;
  venueName: string;
  address: string;
  city: string;
  time: string;
  delay: number;
}

function VenuePanel({
  label,
  venueName,
  address,
  city,
  time,
  delay,
}: VenuePanelProps) {
  const reduceMotion =
    useReducedMotion();

  const fullAddress =
    `${venueName}, ${address}, ${city}, Karnataka`;

  const encodedAddress =
    encodeURIComponent(
      fullAddress
    );

  const mapEmbedUrl =
    `https://www.google.com/maps?q=${encodedAddress}&output=embed`;

  const googleMapsUrl =
    `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;

  return (
    <motion.article
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 24,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        delay:
          reduceMotion
            ? 0
            : delay,

        duration:
          reduceMotion
            ? 0
            : 0.9,

        ease:
          luxuryEase,
      }}
      className="
        mx-auto
        w-full
        max-w-[560px]
      "
    >
      {/* Venue Heading */}

      <div
        className="
          mb-5
          text-center
          sm:mb-6
        "
      >
        <p
          className="
            text-[8px]
            font-semibold
            uppercase
            tracking-[0.24em]
            text-[rgb(138,100,32)]
            sm:text-[9px]
          "
          style={{
            fontFamily:
              "var(--font-raleway)",
          }}
        >
          {label}
        </p>

        <h3
          className="
            mx-auto
            mt-3
            max-w-[440px]
            text-[clamp(20px,5vw,27px)]
            font-normal
            leading-[1.35]
            text-[rgb(74,55,40)]
          "
          style={{
            fontFamily:
              "var(--font-cinzel)",
          }}
        >
          {venueName}
        </h3>

        <p
          className="
            mx-auto
            mt-2
            max-w-[460px]
            text-[8px]
            uppercase
            leading-[1.8]
            tracking-[0.15em]
            text-[rgb(110,82,68)]
            opacity-60
            sm:text-[9px]
          "
          style={{
            fontFamily:
              "var(--font-raleway)",
          }}
        >
          {address}, {city}
        </p>

        <p
          className="
            mt-2
            text-[9px]
            font-semibold
            uppercase
            tracking-[0.18em]
            text-[rgb(154,170,142)]
            sm:text-[10px]
          "
          style={{
            fontFamily:
              "var(--font-raleway)",
          }}
        >
          {time}
        </p>
      </div>

      {/* Map */}

      <motion.div
        whileHover={
          reduceMotion
            ? undefined
            : {
                y: -3,
              }
        }
        transition={{
          duration: 0.3,
        }}
        className="
          overflow-hidden
          rounded-[14px]
          border
          border-[rgba(184,138,59,0.14)]
          bg-[rgb(253,251,246)]
          shadow-[0_8px_36px_rgba(27,28,24,0.08)]
        "
      >
        <div
          className="
            relative
            h-[215px]
            w-full
            overflow-hidden
            bg-[rgb(237,232,224)]
            sm:h-[250px]
            lg:h-[280px]
          "
        >
          <iframe
            src={mapEmbedUrl}
            title={`${venueName} map`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="
              absolute
              inset-0
              h-full
              w-full
              border-0
            "
          />
        </div>

        {/* Bottom Strip */}

        <div
          className="
            flex
            items-center
            justify-between
            gap-3
            bg-[rgba(255,255,255,0.92)]
            px-4
            py-3
            sm:px-[18px]
            sm:py-[14px]
          "
        >
          <div
            className="
              min-w-0
              text-left
            "
          >
            <p
              className="
                truncate
                text-[12px]
                font-semibold
                text-[rgb(74,55,40)]
                sm:text-[13px]
              "
              style={{
                fontFamily:
                  "var(--font-cinzel)",
              }}
            >
              {venueName}
            </p>

            <p
              className="
                mt-1
                truncate
                text-[9px]
                text-[rgb(110,82,68)]
                opacity-65
                sm:text-[10px]
              "
              style={{
                fontFamily:
                  "var(--font-raleway)",
              }}
            >
              {address}, {city}
            </p>
          </div>

          <motion.a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={
              reduceMotion
                ? undefined
                : {
                    y: -2,
                    scale: 1.02,
                  }
            }
            whileTap={{
              scale:
                reduceMotion
                  ? 1
                  : 0.97,
            }}
            className="
              shrink-0
              rounded-[8px]
              bg-[rgb(184,138,59)]
              px-3
              py-[9px]
              text-[8px]
              font-semibold
              text-white
              shadow-[0_4px_18px_rgba(184,138,59,0.20)]
              transition-colors
              duration-300
              hover:bg-[rgb(158,113,34)]
              sm:px-4
              sm:text-[9px]
            "
            style={{
              fontFamily:
                "var(--font-raleway)",
            }}
          >
            Directions →
          </motion.a>
        </div>
      </motion.div>
    </motion.article>
  );
}

/* ==========================================
   Scroll Arrow
========================================== */

function ScrollArrow() {
  const reduceMotion =
    useReducedMotion();

  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      whileInView={{
        opacity: 1,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        delay: 0.4,
        duration: 0.7,
      }}
      aria-hidden="true"
      className="
        mt-12
        flex
        flex-col
        items-center
        gap-[2px]
        sm:mt-14
      "
    >
      {[0, 1, 2].map(
        (index) => (
          <svg
            key={index}
            width="16"
            height="9"
            viewBox="0 0 18 10"
            fill="none"
            className={
              reduceMotion
                ? "opacity-60"
                : "hero-scroll-chevron"
            }
          >
            <path
              d="M1.5 1.5L9 8.5L16.5 1.5"
              stroke="rgba(184,138,59,0.70)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )
      )}
    </motion.div>
  );
}

/* ==========================================
   Venue Section
========================================== */

export default function Venue() {
  const reduceMotion =
    useReducedMotion();

  return (
    <section
      id="venue"
      className="
        relative
        w-full
        scroll-mt-24
        overflow-hidden
        bg-[rgb(250,248,242)]
      "
    >
      {/* Background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          z-0
        "
      >
        <div
          className="
            absolute
            left-1/2
            top-[38%]
            h-[70vh]
            w-[90vw]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[rgba(255,253,247,0.88)]
            blur-[100px]
            lg:w-[70vw]
          "
        />

        <div
          className="
            absolute
            -left-[20%]
            top-[8%]
            h-[55vh]
            w-[55vh]
            rounded-full
            bg-[rgba(154,170,142,0.08)]
            blur-[130px]
          "
        />

        <div
          className="
            absolute
            -bottom-[25%]
            -right-[18%]
            h-[60vh]
            w-[60vh]
            rounded-full
            bg-[rgba(184,138,59,0.06)]
            blur-[135px]
          "
        />
      </div>

      <FallingPetals />
      <FloatingButterflies />

      <div
        className="
          relative
          z-10
          mx-auto
          w-full
          max-w-[1240px]

          px-5

          pb-14
          pt-20

          sm:px-8
          sm:pb-16
          sm:pt-24

          lg:px-12
          lg:pb-16
          lg:pt-24
        "
      >
        {/* Find Us */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 18,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.4,
          }}
          transition={{
            duration:
              reduceMotion
                ? 0
                : 0.9,

            ease:
              luxuryEase,
          }}
          className="
            flex
            flex-col
            items-center
            text-center
          "
        >
          <FloralDivider />

          <p
            className="
              mt-5
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.24em]
              text-[rgb(138,100,32)]
              sm:text-[11px]
            "
            style={{
              fontFamily:
                "var(--font-raleway)",
            }}
          >
            Find Us
          </p>
        </motion.div>

        {/* Venue Maps */}

        <div
          className="
            mx-auto
            mt-12
            grid
            w-full
            max-w-[1160px]
            grid-cols-1
            gap-14

            sm:mt-14

            lg:mt-16
            lg:grid-cols-2
            lg:gap-8

            xl:gap-10
          "
        >
          <VenuePanel
            label="Wedding Ceremony"
            venueName={
              wedding.ceremony.name
            }
            address={
              wedding.ceremony.address
            }
            city={
              wedding.ceremony.city
            }
            time={
              wedding.ceremony.time
            }
            delay={0.12}
          />

          {/* Mobile Divider */}

          <div
            aria-hidden="true"
            className="
              mx-auto
              -my-5
              flex
              w-full
              max-w-[180px]
              items-center
              gap-3
              lg:hidden
            "
          >
            <span
              className="
                h-px
                flex-1
                bg-gradient-to-r
                from-transparent
                to-[rgba(184,138,59,0.22)]
              "
            />

            <span
              className="
                h-1
                w-1
                rotate-45
                bg-[rgba(184,138,59,0.55)]
              "
            />

            <span
              className="
                h-px
                flex-1
                bg-gradient-to-l
                from-transparent
                to-[rgba(184,138,59,0.22)]
              "
            />
          </div>

          <VenuePanel
            label="Wedding Reception"
            venueName={
              wedding.reception.name
            }
            address={
              wedding.reception.address
            }
            city={
              wedding.reception.city
            }
            time={
              wedding.reception.time
            }
            delay={0.24}
          />
        </div>

        <ScrollArrow />
      </div>
    </section>
  );
}
"use client";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import FallingPetals from "@/components/effects/FallingPetals";
import FloatingButterflies from "@/components/effects/FloatingButterflies";

import {
  wedding,
} from "@/data/wedding";

import DetailsBackground from "./DetailsBackground";

/* ==========================================
   Wedding Rings Ornament
========================================== */

function WeddingRings() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10,
        scale: 0.9,
      }}
      whileInView={{
        opacity: 0.86,
        y: 0,
        scale: 1,
      }}
      viewport={{
        once: true,
        amount: 0.4,
      }}
      transition={{
        duration: 0.8,
        ease: [
          0.16,
          1,
          0.3,
          1,
        ],
      }}
      className="
        flex
        justify-center
      "
    >
      <svg
        width="76"
        height="60"
        viewBox="0 0 94 74"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="36"
          cy="45"
          r="23"
          fill="#B88A3B0b"
          stroke="#B88A3B"
          strokeWidth="1.4"
        />

        <circle
          cx="36"
          cy="45"
          r="18.5"
          fill="none"
          stroke="#B88A3B55"
          strokeWidth="0.7"
        />

        <circle
          cx="58"
          cy="45"
          r="23"
          fill="none"
          stroke="#B88A3B"
          strokeWidth="1.4"
        />

        <circle
          cx="58"
          cy="45"
          r="18.5"
          fill="none"
          stroke="#B88A3B55"
          strokeWidth="0.7"
        />

        <path
          d="
            M58 7
            L63.5 15
            L58 24
            L52.5 15
            Z
          "
          fill="#B88A3B20"
          stroke="#B88A3B"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />

        <line
          x1="52.5"
          y1="15"
          x2="63.5"
          y2="15"
          stroke="#B88A3B99"
          strokeWidth="0.6"
        />

        <line
          x1="58"
          y1="7"
          x2="58"
          y2="24"
          stroke="#B88A3B66"
          strokeWidth="0.5"
        />
      </svg>
    </motion.div>
  );
}

/* ==========================================
   Decorative Divider
========================================== */

function DetailDivider() {
  return (
    <div
      aria-hidden="true"
      className="
        flex
        w-full
        items-center
        justify-center
        gap-3
      "
    >
      <span
        className="
          h-px
          w-10
          bg-gradient-to-r
          from-transparent
          to-[rgba(184,138,59,0.45)]
        "
      />

      <svg
        width="14"
        height="14"
        viewBox="0 0 22 22"
        fill="none"
      >
        <path
          d="
            M11 4
            C13 7,14 9,11 11
            C8 9,9 7,11 4Z
          "
          fill="#9aaa8e"
          opacity="0.68"
        />

        <path
          d="
            M18 11
            C15 13,13 14,11 11
            C13 8,15 9,18 11Z
          "
          fill="#9aaa8e"
          opacity="0.68"
        />

        <path
          d="
            M11 18
            C9 15,8 13,11 11
            C14 13,13 15,11 18Z
          "
          fill="#9aaa8e"
          opacity="0.68"
        />

        <path
          d="
            M4 11
            C7 9,9 8,11 11
            C9 14,7 13,4 11Z
          "
          fill="#9aaa8e"
          opacity="0.68"
        />

        <circle
          cx="11"
          cy="11"
          r="2"
          fill="#B88A3B"
        />
      </svg>

      <span
        className="
          h-px
          w-10
          bg-gradient-to-l
          from-transparent
          to-[rgba(184,138,59,0.45)]
        "
      />
    </div>
  );
}

/* ==========================================
   Event Detail
========================================== */

interface EventDetailProps {
  label: string;
  time: string;
  name: string;
  address: string;
  city: string;
  delay: number;
}

function EventDetail({
  label,
  time,
  name,
  address,
  city,
  delay,
}: EventDetailProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.3,
      }}
      transition={{
        delay,
        duration: 0.85,
        ease: [
          0.16,
          1,
          0.3,
          1,
        ],
      }}
      className="
        flex
        w-full
        flex-col
        items-center
        text-center
      "
    >
      {/* Label */}

      <p
        className="
          text-[8px]
          font-semibold
          uppercase
          tracking-[0.34em]
          text-[rgb(110,82,68)]
        "
        style={{
          fontFamily:
            "var(--font-raleway)",
        }}
      >
        {label}
      </p>

      {/* Time */}

      <p
        className="
          mt-3
          text-[clamp(24px,7vw,34px)]
          leading-none
          text-[rgb(184,138,59)]

          lg:text-[clamp(25px,2vw,34px)]
        "
        style={{
          fontFamily:
            "var(--font-cinzel)",

          fontWeight: 400,

          letterSpacing:
            "0.06em",
        }}
      >
        {time}
      </p>

      {/* Venue Name */}

      <p
        className="
          mt-4
          max-w-[290px]
          text-[clamp(14px,4vw,17px)]
          leading-[1.45]
          text-[rgb(74,55,40)]

          lg:text-[clamp(14px,1.25vw,18px)]
        "
        style={{
          fontFamily:
            "var(--font-cinzel)",

          fontWeight: 600,

          letterSpacing:
            "0.025em",
        }}
      >
        {name}
      </p>

      {/* Address */}

      <p
        className="
          mt-2
          max-w-[280px]
          text-[9px]
          uppercase
          leading-[1.75]
          tracking-[0.11em]
          text-[rgb(110,82,68)]
          opacity-65

          sm:text-[10px]
        "
        style={{
          fontFamily:
            "var(--font-raleway)",
        }}
      >
        {address}
        <br />
        {city}
      </p>
    </motion.div>
  );
}

/* ==========================================
   Wedding Details
========================================== */

export default function WeddingDetails() {
  const reduceMotion =
    useReducedMotion();

  const formattedDate =
    new Date(
      wedding.weddingDate
    ).toLocaleDateString(
      "en-US",
      {
        weekday: "long",
        month: "long",
        day: "numeric",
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
        h-[100svh]
        w-full
        scroll-mt-24
        overflow-hidden
        bg-[rgb(250,248,242)]
      "
    >
      {/* ==========================================
          Responsive Background
      ========================================== */}

      <div
        className="
          absolute
          inset-0
          z-0
        "
      >
        <DetailsBackground />
      </div>

      {/* ==========================================
          Petals
      ========================================== */}

      <FallingPetals />

      {/* ==========================================
          Butterflies
      ========================================== */}

      <FloatingButterflies />

      {/* ==========================================
          Readability Wash
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          z-[2]

          bg-[radial-gradient(circle_at_50%_43%,rgba(250,248,242,0.22)_0%,rgba(250,248,242,0.08)_34%,transparent_68%)]
        "
      />

      {/* ==========================================
          Content
      ========================================== */}

      <div
        className="
          relative
          z-10
          flex
          h-full
          w-full
          items-center
          justify-center

          px-5
          pb-12
          pt-20

          sm:px-8

          lg:px-10
          lg:pb-10
          lg:pt-24

          xl:px-16
        "
      >
        <motion.div
          initial={{
            opacity: 0,
            y:
              reduceMotion
                ? 0
                : 18,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration:
              reduceMotion
                ? 0
                : 0.9,

            ease: [
              0.16,
              1,
              0.3,
              1,
            ],
          }}
          className="
            grid
            w-full
            max-w-[390px]
            grid-cols-1
            items-center
            gap-5

            rounded-[24px]
            border
            border-[rgba(184,138,59,0.12)]

            bg-[rgba(250,248,242,0.48)]

            px-5
            py-6

            text-center
            shadow-[0_18px_60px_rgba(74,55,40,0.07)]
            backdrop-blur-[8px]

            sm:max-w-[440px]
            sm:px-7
            sm:py-7

            lg:max-w-[1180px]
            lg:grid-cols-[1fr_0.78fr_1fr]
            lg:gap-10
            lg:rounded-[30px]
            lg:px-12
            lg:py-10

            xl:gap-14
            xl:px-16
          "
        >
          {/* ======================================
              CEREMONY

              Mobile: second
              Desktop: left
          ====================================== */}

          <div
            className="
              order-2

              lg:order-1
              lg:border-r
              lg:border-[rgba(184,138,59,0.16)]
              lg:pr-8

              xl:pr-12
            "
          >
            <EventDetail
              label="Ceremony"
              time={
                wedding.ceremony
                  .time
              }
              name={
                wedding.ceremony
                  .name
              }
              address={
                wedding.ceremony
                  .address
              }
              city={
                wedding.ceremony
                  .city
              }
              delay={0.18}
            />
          </div>

          {/* ======================================
              CENTER / DATE / RINGS

              Mobile: first
              Desktop: center
          ====================================== */}

          <div
            className="
              order-1
              flex
              flex-col
              items-center

              lg:order-2
            "
          >
            <motion.span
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
                delay: 0.08,
                duration: 0.7,
              }}
              className="
                inline-block
                border
                border-[rgba(184,138,59,0.18)]
                bg-[rgba(250,248,242,0.48)]
                px-4
                py-1

                text-[7px]
                font-normal
                uppercase
                tracking-[0.38em]
                text-[rgb(110,82,68)]
              "
              style={{
                fontFamily:
                  "var(--font-raleway)",
              }}
            >
              Wedding
            </motion.span>

            <div className="mt-4">
              <WeddingRings />
            </div>

            <motion.p
              initial={{
                opacity: 0,
                y: 8,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.16,
                duration: 0.8,
              }}
              className="
                mt-1
                max-w-[290px]
                text-[clamp(12px,3.5vw,16px)]
                leading-[1.45]
                text-[rgb(74,55,40)]

                lg:text-[clamp(13px,1.2vw,17px)]
              "
              style={{
                fontFamily:
                  "var(--font-cinzel)",

                fontWeight: 600,

                letterSpacing:
                  "0.04em",
              }}
            >
              {formattedDate}
            </motion.p>

            {/* Mobile divider */}

            <div
              className="
                mt-5
                w-full

                lg:hidden
              "
            >
              <DetailDivider />
            </div>
          </div>

          {/* ======================================
              RECEPTION

              Mobile: third
              Desktop: right
          ====================================== */}

          <div
            className="
              order-3

              lg:border-l
              lg:border-[rgba(184,138,59,0.16)]
              lg:pl-8

              xl:pl-12
            "
          >
            <EventDetail
              label="Reception"
              time={
                wedding.reception
                  .time
              }
              name={
                wedding.reception
                  .name
              }
              address={
                wedding.reception
                  .address
              }
              city={
                wedding.reception
                  .city
              }
              delay={0.26}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
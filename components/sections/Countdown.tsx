"use client";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import FallingPetals from "@/components/effects/FallingPetals";
import FloatingButterflies from "@/components/effects/FloatingButterflies";

import useCountdown from "@/hooks/useCountdown";

/* ==========================================
   Animation
========================================== */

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
        justify-center
        gap-[14px]
      "
    >
      {/* Left line */}

      <span
        className="
          h-px
          flex-1
          bg-gradient-to-r
          from-transparent
          to-[rgba(184,138,59,0.28)]
        "
      />

      {/* Flower */}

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
          opacity="0.20"
        />

        <path
          d="
            M11 4
            C13 7,14 9,11 11
            C8 9,9 7,11 4Z
          "
          fill="#9aaa8e"
          opacity="0.60"
        />

        <path
          d="
            M18 11
            C15 13,13 14,11 11
            C13 8,15 9,18 11Z
          "
          fill="#9aaa8e"
          opacity="0.60"
        />

        <path
          d="
            M11 18
            C9 15,8 13,11 11
            C14 13,13 15,11 18Z
          "
          fill="#9aaa8e"
          opacity="0.60"
        />

        <path
          d="
            M4 11
            C7 9,9 8,11 11
            C9 14,7 13,4 11Z
          "
          fill="#9aaa8e"
          opacity="0.60"
        />

        <circle
          cx="11"
          cy="11"
          r="2.2"
          fill="#B88A3B"
          opacity="0.85"
        />
      </svg>

      {/* Right line */}

      <span
        className="
          h-px
          flex-1
          bg-gradient-to-l
          from-transparent
          to-[rgba(184,138,59,0.28)]
        "
      />
    </div>
  );
}

/* ==========================================
   Countdown Card
========================================== */

interface CountdownCardProps {
  value: number;
  label: string;
  delay: number;
}

function CountdownCard({
  value,
  label,
  delay,
}: CountdownCardProps) {
  const reduceMotion =
    useReducedMotion();

  const formattedValue =
    String(value).padStart(
      2,
      "0"
    );

  return (
    <motion.div
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 14,
              scale: 0.92,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{
        once: true,
        amount: 0.35,
      }}
      transition={{
        delay:
          reduceMotion
            ? 0
            : delay,

        duration:
          reduceMotion
            ? 0
            : 0.75,

        ease:
          luxuryEase,
      }}
      className="
        flex
        min-w-[60px]
        max-w-[88px]
        flex-1

        flex-col
        items-center
        justify-center

        rounded-[14px]

        border
        border-[rgba(184,138,59,0.24)]

        bg-[rgba(184,138,59,0.10)]

        px-2
        py-[14px]

        text-center

        shadow-[0_10px_30px_rgba(74,55,40,0.04)]

        backdrop-blur-[6px]

        sm:min-w-[78px]
        sm:max-w-[100px]
        sm:px-3
        sm:py-[17px]

        lg:min-w-[105px]
        lg:max-w-[125px]
        lg:rounded-[16px]
        lg:px-4
        lg:py-[18px]
      "
    >
      {/* Number */}

      <motion.span
        key={formattedValue}
        initial={
          reduceMotion
            ? false
            : {
                opacity: 0.45,
                y: -4,
              }
        }
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration:
            reduceMotion
              ? 0
              : 0.28,
        }}
        className="
          block

          text-[clamp(21px,7vw,34px)]

          leading-none

          text-[rgb(184,138,59)]

          tabular-nums

          lg:text-[38px]
        "
        style={{
          fontFamily:
            "var(--font-cinzel)",

          fontWeight: 600,

          letterSpacing:
            "0.02em",
        }}
      >
        {formattedValue}
      </motion.span>

      {/* Label */}

      <span
        className="
          mt-[6px]

          text-[7px]
          uppercase

          tracking-[0.18em]

          text-[rgb(110,82,68)]

          opacity-70

          sm:text-[7.5px]

          lg:text-[8px]
        "
        style={{
          fontFamily:
            "var(--font-raleway)",
        }}
      >
        {label}
      </span>
    </motion.div>
  );
}

/* ==========================================
   Countdown Section
========================================== */

export default function Countdown() {
  const time =
    useCountdown();

  const reduceMotion =
    useReducedMotion();

  const countdownItems = [
    {
      label: "Days",
      value: time.days,
    },
    {
      label: "Hrs",
      value: time.hours,
    },
    {
      label: "Min",
      value: time.minutes,
    },
    {
      label: "Sec",
      value: time.seconds,
    },
  ];

  return (
    <section
      id="countdown"
      className="
        relative

        min-h-[100svh]

        w-full

        scroll-mt-24

        overflow-hidden

        bg-[rgb(250,248,242)]
      "
    >
      {/* ==========================================
          Subtle Background
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none

          absolute
          inset-0

          z-0
        "
      >
        {/* Center ivory glow */}

        <div
          className="
            absolute

            left-1/2
            top-[42%]

            h-[70vh]
            w-[92vw]

            -translate-x-1/2
            -translate-y-1/2

            rounded-full

            bg-[rgba(255,253,247,0.88)]

            blur-[100px]

            lg:w-[65vw]
          "
        />

        {/* Sage */}

        <div
          className="
            absolute

            -left-[20%]
            -top-[18%]

            h-[58vh]
            w-[58vh]

            rounded-full

            bg-[rgba(154,170,142,0.09)]

            blur-[130px]
          "
        />

        {/* Gold */}

        <div
          className="
            absolute

            -bottom-[22%]
            -right-[18%]

            h-[62vh]
            w-[62vh]

            rounded-full

            bg-[rgba(184,138,59,0.07)]

            blur-[135px]
          "
        />
      </div>

      {/* ==========================================
          Falling Petals
      ========================================== */}

      <FallingPetals />

      {/* ==========================================
          Butterflies
      ========================================== */}

      <FloatingButterflies />

      {/* ==========================================
          Main Content
      ========================================== */}

      <div
        className="
          relative

          z-10

          flex

          min-h-[100svh]

          w-full

          items-center
          justify-center

          px-5

          pb-[calc(70px+env(safe-area-inset-bottom,0px))]
          pt-[calc(90px+env(safe-area-inset-top,0px))]

          sm:px-8
          sm:pb-20
          sm:pt-24

          lg:px-12
          lg:pb-20
          lg:pt-28
        "
      >
        <div
          className="
            mx-auto

            flex

            w-full
            max-w-[700px]

            flex-col
            items-center

            text-center
          "
        >
          {/* ======================================
              COUNTDOWN
          ====================================== */}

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
              amount: 0.3,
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
              w-full
              flex-col
              items-center
            "
          >
            {/* Ornament */}

            <FloralDivider />

            {/* Save Date */}

            <p
              className="
                mt-5

                text-[9px]
                font-semibold
                uppercase

                tracking-[0.26em]

                text-[rgb(138,100,32)]

                sm:text-[10px]

                lg:text-[11px]
              "
              style={{
                fontFamily:
                  "var(--font-raleway)",
              }}
            >
              Save The Date
            </p>

            {/* Counting Down */}

            <p
              className="
                mt-4

                text-[10px]
                font-semibold
                uppercase

                tracking-[0.26em]

                text-[rgb(138,100,32)]

                sm:mt-5
                sm:text-[11px]
              "
              style={{
                fontFamily:
                  "var(--font-raleway)",
              }}
            >
              Counting Down
            </p>

            {/* Timer */}

            <div
              className="
                mt-7

                flex

                w-full

                flex-nowrap

                items-stretch
                justify-center

                gap-2

                sm:mt-8
                sm:gap-[10px]

                lg:gap-3
              "
            >
              {countdownItems.map(
                (
                  item,
                  index
                ) => (
                  <CountdownCard
                    key={
                      item.label
                    }
                    value={
                      item.value
                    }
                    label={
                      item.label
                    }
                    delay={
                      0.12 +
                      index *
                        0.10
                    }
                  />
                )
              )}
            </div>
          </motion.div>

          {/* ======================================
              WELCOME SECTION
          ====================================== */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 20,
                  }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              delay:
                reduceMotion
                  ? 0
                  : 0.2,

              duration:
                reduceMotion
                  ? 0
                  : 0.95,

              ease:
                luxuryEase,
            }}
            className="
              mt-14

              flex

              w-full

              flex-col
              items-center

              sm:mt-16

              lg:mt-[72px]
            "
          >
            {/* Ornament */}

            <FloralDivider />

            {/* Heading */}

            <p
              className="
                mt-5

                text-[9px]
                font-semibold
                uppercase

                tracking-[0.24em]

                text-[rgb(138,100,32)]

                sm:text-[10px]

                lg:text-[11px]
              "
              style={{
                fontFamily:
                  "var(--font-raleway)",
              }}
            >
              We Welcome You
            </p>

            {/* Decorative Quote */}

            <motion.p
              aria-hidden="true"
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      scale: 0.8,
                    }
              }
              whileInView={{
                opacity: 0.12,
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay:
                  reduceMotion
                    ? 0
                    : 0.18,

                duration:
                  reduceMotion
                    ? 0
                    : 0.8,
              }}
              className="
                mb-[-14px]

                mt-3

                select-none

                text-[88px]

                italic

                leading-[0.65]

                text-[rgb(154,170,142)]

                sm:text-[100px]
              "
              style={{
                fontFamily:
                  "var(--font-editorial)",
              }}
            >
              “
            </motion.p>

            {/* Welcome Message */}

            <motion.p
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 10,
                    }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay:
                  reduceMotion
                    ? 0
                    : 0.28,

                duration:
                  reduceMotion
                    ? 0
                    : 0.9,

                ease:
                  luxuryEase,
              }}
              className="
                mx-auto

                max-w-[500px]

                px-2

                text-[clamp(15px,4vw,18px)]

                italic

                leading-[1.9]

                text-[rgb(74,55,40)]

                sm:leading-[2.05]
              "
              style={{
                fontFamily:
                  "var(--font-editorial)",
              }}
            >
              With hearts full of
              love and joy, we
              invite you to share
              in the celebration
              of our marriage and
              the beginning of our
              forever.
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* ==========================================
          Bottom Scroll Arrow
      ========================================== */}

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
          delay: 0.9,
          duration: 0.7,
        }}
        aria-hidden="true"
        className="
          pointer-events-none

          absolute

          bottom-[calc(18px+env(safe-area-inset-bottom,0px))]
          left-1/2

          z-20

          flex

          -translate-x-1/2

          flex-col
          items-center

          gap-[2px]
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
                d="
                  M1.5 1.5
                  L9 8.5
                  L16.5 1.5
                "
                stroke="rgba(184,138,59,0.70)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )
        )}
      </motion.div>
    </section>
  );
}
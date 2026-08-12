"use client";

import {
  CalendarPlus,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import FadeUp from "@/components/animations/FadeUp";

import useCountdown from "@/hooks/useCountdown";

import {
  countdownContent,
} from "@/data/countdown";

import {
  wedding,
} from "@/data/wedding";

/* ==========================================
   ICS Helpers
========================================== */

function formatIcsUtc(
  date: Date
) {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(
      /\.\d{3}Z$/,
      "Z"
    );
}

function escapeIcsText(
  value: string
) {
  return value
    .replace(
      /\\/g,
      "\\\\"
    )
    .replace(
      /;/g,
      "\\;"
    )
    .replace(
      /,/g,
      "\\,"
    )
    .replace(
      /\n/g,
      "\\n"
    );
}

export default function Countdown() {
  const time =
    useCountdown();

  const reduceMotion =
    useReducedMotion();

  const groomName =
    wedding.groom.firstName;

  const brideName =
    wedding.bride.firstName;

  const items = [
    {
      label:
        countdownContent
          .labels[0],
      value: time.days,
    },
    {
      label:
        countdownContent
          .labels[1],
      value: time.hours,
    },
    {
      label:
        countdownContent
          .labels[2],
      value:
        time.minutes,
    },
    {
      label:
        countdownContent
          .labels[3],
      value:
        time.seconds,
    },
  ];

  /* ==========================================
     Save Date Calendar
  ========================================== */

  function handleSaveDate() {
    const ceremonyStart =
      new Date(
        wedding.weddingDate
      );

    const ceremonyEnd =
      new Date(
        ceremonyStart.getTime() +
          2 *
            60 *
            60 *
            1000
      );

    const receptionStart =
      new Date(
        wedding.receptionDate
      );

    const receptionEnd =
      new Date(
        receptionStart.getTime() +
          3 *
            60 *
            60 *
            1000
      );

    const now =
      formatIcsUtc(
        new Date()
      );

    const ceremonyLocation =
      `${wedding.ceremony.name}, ` +
      `${wedding.ceremony.address}, ` +
      `${wedding.ceremony.city}`;

    const receptionLocation =
      `${wedding.reception.name}, ` +
      `${wedding.reception.address}, ` +
      `${wedding.reception.city}`;

    const calendarContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Prasanna & Pooja Wedding//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",

      /* Wedding Ceremony */

      "BEGIN:VEVENT",
      "UID:20260904-wedding-ceremony@prasanna-pooja-wedding",
      `DTSTAMP:${now}`,
      `DTSTART:${formatIcsUtc(
        ceremonyStart
      )}`,
      `DTEND:${formatIcsUtc(
        ceremonyEnd
      )}`,
      `SUMMARY:${escapeIcsText(
        `${groomName} & ${brideName} Wedding Ceremony`
      )}`,
      `LOCATION:${escapeIcsText(
        ceremonyLocation
      )}`,
      `DESCRIPTION:${escapeIcsText(
        `Join us for the wedding ceremony of ${groomName} & ${brideName}.`
      )}`,
      "END:VEVENT",

      /* Wedding Reception */

      "BEGIN:VEVENT",
      "UID:20260904-wedding-reception@prasanna-pooja-wedding",
      `DTSTAMP:${now}`,
      `DTSTART:${formatIcsUtc(
        receptionStart
      )}`,
      `DTEND:${formatIcsUtc(
        receptionEnd
      )}`,
      `SUMMARY:${escapeIcsText(
        `${groomName} & ${brideName} Wedding Reception`
      )}`,
      `LOCATION:${escapeIcsText(
        receptionLocation
      )}`,
      `DESCRIPTION:${escapeIcsText(
        `Celebrate the wedding reception of ${groomName} & ${brideName}.`
      )}`,
      "END:VEVENT",

      "END:VCALENDAR",
    ].join("\r\n");

    const blob =
      new Blob(
        [
          calendarContent,
        ],
        {
          type: "text/calendar;charset=utf-8",
        }
      );

    const url =
      URL.createObjectURL(
        blob
      );

    const link =
      document.createElement(
        "a"
      );

    link.href = url;

    link.download =
      "prasanna-pooja-wedding.ics";

    document.body.appendChild(
      link
    );

    link.click();

    document.body.removeChild(
      link
    );

    URL.revokeObjectURL(
      url
    );
  }

  return (
    <section
      id="countdown"
      className="
        relative
        scroll-mt-24
        overflow-hidden
        bg-[var(--background-warm)]
        py-24
        sm:py-28
        lg:py-32
      "
    >
      {/* ==========================================
          Botanical Background
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
        "
      >
        {/* Sage top-left */}

        <div
          className="
            absolute
            -left-40
            -top-36
            h-[500px]
            w-[500px]
            rounded-full
            bg-[rgba(166,173,136,0.15)]
            blur-[145px]
          "
        />

        {/* Gold right */}

        <div
          className="
            absolute
            -right-40
            top-[28%]
            h-[500px]
            w-[500px]
            rounded-full
            bg-[rgba(170,138,75,0.09)]
            blur-[150px]
          "
        />

        {/* Sage bottom */}

        <div
          className="
            absolute
            -bottom-52
            left-[30%]
            h-[560px]
            w-[560px]
            rounded-full
            bg-[rgba(133,141,105,0.10)]
            blur-[160px]
          "
        />

        {/* Center paper glow */}

        <div
          className="
            absolute
            left-1/2
            top-[32%]
            h-[720px]
            w-[720px]
            -translate-x-1/2
            rounded-full
            bg-[rgba(255,253,247,0.38)]
            blur-[120px]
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
            Save The Date
        ========================================== */}

        <FadeUp>
          <div
            className="
              mx-auto
              max-w-3xl
              text-center
            "
          >
            {/* Cross */}

            <div
              aria-hidden="true"
              className="
                relative
                mx-auto
                mb-7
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

            {/* Save Date Label */}

            <p
              className="
                text-[0.7rem]
                font-semibold
                uppercase
                tracking-[0.42em]
                text-[var(--color-olive-deep)]
                sm:text-xs
                sm:tracking-[0.55em]
              "
            >
              Save The Date
            </p>

            {/* Couple */}

            <h2
              className="
                mt-8
                text-[3.8rem]
                leading-[1.02]
                text-[var(--color-brown)]
                sm:text-6xl
                md:text-7xl
                lg:text-[5.3rem]
              "
              style={{
                fontFamily:
                  "var(--font-script)",
              }}
            >
              {groomName}
              <span
                className="
                  mx-3
                  inline-block
                  text-[0.52em]
                  text-[var(--color-gold)]
                  sm:mx-5
                "
              >
                &
              </span>
              {brideName}
            </h2>

            {/* Wedding Date */}

            <p
              className="
                mt-8
                text-sm
                font-semibold
                tracking-[0.34em]
                text-[var(--color-brown)]
                sm:text-base
                sm:tracking-[0.46em]
              "
            >
              04 • 09 •
              2026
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

            {/* Add to Calendar */}

            <motion.button
              type="button"
              onClick={
                handleSaveDate
              }
              whileHover={
                reduceMotion
                  ? undefined
                  : {
                      y: -4,
                      scale:
                        1.02,
                    }
              }
              whileTap={{
                scale:
                  reduceMotion
                    ? 1
                    : 0.97,
              }}
              transition={{
                duration:
                  0.25,
              }}
              className="
                group
                relative
                mt-9
                inline-flex
                items-center
                justify-center
                gap-3
                overflow-hidden
                rounded-full
                border
                border-[rgba(170,138,75,0.45)]
                bg-[rgba(250,248,241,0.74)]
                px-7
                py-3.5
                text-[0.68rem]
                font-semibold
                uppercase
                tracking-[0.24em]
                text-[var(--color-gold-deep)]
                shadow-[0_16px_40px_rgba(76,65,53,0.08)]
                backdrop-blur-xl
                transition-all
                duration-300
                hover:border-[var(--color-gold)]
                hover:bg-[rgba(250,248,241,0.92)]
                hover:shadow-[0_20px_50px_rgba(170,138,75,0.15)]
                sm:text-xs
              "
            >
              <CalendarPlus
                size={17}
                strokeWidth={
                  1.7
                }
              />

              <span>
                Add to
                Calendar
              </span>
            </motion.button>
          </div>
        </FadeUp>

        {/* ==========================================
            Countdown Heading
        ========================================== */}

        <FadeUp
          delay={0.15}
        >
          <div
            className="
              mx-auto
              mt-20
              max-w-2xl
              text-center
              sm:mt-24
            "
          >
            <p
              className="
                text-[0.66rem]
                font-medium
                uppercase
                tracking-[0.34em]
                text-[var(--color-olive)]
                sm:text-xs
                sm:tracking-[0.44em]
              "
            >
              Wedding
              Countdown
            </p>

            <h3
              className="
                mt-5
                text-4xl
                text-[var(--color-brown)]
                sm:text-5xl
              "
              style={{
                fontFamily:
                  "var(--font-heading)",
              }}
            >
              Until We Say
              <span
                className="
                  ml-3
                  text-[var(--color-gold)]
                "
              >
                “I Do”
              </span>
            </h3>

            <p
              className="
                mx-auto
                mt-6
                max-w-xl
                text-sm
                leading-7
                text-[var(--text-secondary)]
                sm:text-base
              "
            >
              Counting down
              every beautiful
              moment until our
              wedding day.
            </p>
          </div>
        </FadeUp>

        {/* ==========================================
            Countdown Numbers
        ========================================== */}

        <div
          className="
            mx-auto
            mt-12
            grid
            max-w-5xl
            grid-cols-2
            gap-4
            sm:mt-16
            sm:gap-6
            lg:grid-cols-4
          "
        >
          {items.map(
            (
              item,
              index
            ) => (
              <FadeUp
                key={
                  item.label
                }
                delay={
                  0.1 *
                  (index +
                    1)
                }
              >
                <motion.div
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          y: -6,
                          scale:
                            1.015,
                        }
                  }
                  transition={{
                    duration:
                      0.3,
                  }}
                  className="
                    group
                    relative
                    overflow-hidden
                    rounded-[26px]
                    border
                    border-[rgba(170,138,75,0.20)]
                    bg-[rgba(252,250,243,0.75)]
                    px-3
                    py-8
                    text-center
                    shadow-[0_18px_55px_rgba(76,65,53,0.07)]
                    backdrop-blur-xl
                    transition-all
                    duration-500
                    hover:border-[rgba(170,138,75,0.36)]
                    hover:shadow-[0_24px_65px_rgba(86,96,67,0.12)]
                    sm:rounded-[30px]
                    sm:px-5
                    sm:py-10
                  "
                >
                  {/* Sage glow */}

                  <div
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute
                      -right-12
                      -top-12
                      h-32
                      w-32
                      rounded-full
                      bg-[rgba(166,173,136,0.11)]
                      blur-[50px]
                      transition-all
                      duration-500
                      group-hover:bg-[rgba(166,173,136,0.18)]
                    "
                  />

                  {/* Inner edge */}

                  <div
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute
                      inset-[1px]
                      rounded-[25px]
                      border
                      border-white/40
                      sm:rounded-[29px]
                    "
                  />

                  {/* Number */}

                  <motion.p
                    key={
                      item.value
                    }
                    initial={{
                      opacity: 0,
                      y: 5,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration:
                        0.25,
                    }}
                    className="
                      relative
                      z-10
                      text-4xl
                      font-medium
                      tabular-nums
                      tracking-tight
                      text-[var(--color-gold-deep)]
                      sm:text-5xl
                      lg:text-6xl
                    "
                    style={{
                      fontFamily:
                        "var(--font-heading)",
                    }}
                  >
                    {String(
                      item.value
                    ).padStart(
                      2,
                      "0"
                    )}
                  </motion.p>

                  {/* Label */}

                  <p
                    className="
                      relative
                      z-10
                      mt-4
                      text-[0.58rem]
                      font-semibold
                      uppercase
                      tracking-[0.24em]
                      text-[var(--color-olive)]
                      sm:text-[0.66rem]
                      sm:tracking-[0.30em]
                    "
                  >
                    {item.label}
                  </p>
                </motion.div>
              </FadeUp>
            )
          )}
        </div>

        {/* ==========================================
            Closing Blessing
        ========================================== */}

        <FadeUp
          delay={0.65}
        >
          <div
            className="
              mx-auto
              mt-16
              max-w-2xl
              text-center
              sm:mt-20
            "
          >
            {/* Cross */}

            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : {
                      y: [
                        0,
                        -4,
                        0,
                      ],
                    }
              }
              transition={{
                duration: 3,
                repeat:
                  Infinity,
                ease:
                  "easeInOut",
              }}
              aria-hidden="true"
              className="
                relative
                mx-auto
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
            </motion.div>

            <p
              className="
                mt-6
                text-lg
                leading-8
                italic
                text-[var(--color-brown)]
                sm:text-xl
              "
              style={{
                fontFamily:
                  "var(--font-editorial)",
              }}
            >
              Every passing
              moment brings us
              closer to the day
              God joins our
              hearts forever.
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
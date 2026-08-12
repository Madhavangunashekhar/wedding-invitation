"use client";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  ReactNode,
} from "react";

import {
  TimelineItem as TimelineData,
} from "@/types/timeline";

interface TimelineItemProps
  extends Omit<
    TimelineData,
    "icon"
  > {
  icon: ReactNode;
  isLast?: boolean;
}

export default function TimelineItem({
  icon,
  title,
  time,
  description,
  isLast = false,
}: TimelineItemProps) {
  const reduceMotion =
    useReducedMotion();

  return (
    <div
      className="
        relative
        flex
        gap-5
        sm:gap-7
      "
    >
      {/* ==========================================
          Timeline Column
      ========================================== */}

      <div
        className="
          relative
          flex
          w-14
          shrink-0
          flex-col
          items-center
          sm:w-16
        "
      >
        {/* Icon Circle */}

        <motion.div
          whileHover={
            reduceMotion
              ? undefined
              : {
                  scale: 1.08,
                  rotate: 2,
                }
          }
          transition={{
            duration: 0.3,
          }}
          className="
            relative
            z-10
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            border
            border-[rgba(170,138,75,0.30)]
            bg-[rgba(250,248,241,0.92)]
            text-[var(--color-gold)]
            shadow-[0_12px_32px_rgba(86,96,67,0.12)]
            backdrop-blur-xl
            sm:h-14
            sm:w-14
          "
        >
          {/* Inner ring */}

          <span
            aria-hidden="true"
            className="
              absolute
              inset-[4px]
              rounded-full
              border
              border-[rgba(170,138,75,0.12)]
            "
          />

          <span
            className="
              relative
              z-10
            "
          >
            {icon}
          </span>
        </motion.div>

        {/* Connecting Line */}

        {!isLast && (
          <div
            aria-hidden="true"
            className="
              relative
              mt-3
              min-h-[120px]
              w-px
              flex-1
              overflow-hidden
              bg-[rgba(170,138,75,0.20)]
            "
          >
            <div
              className="
                absolute
                inset-x-0
                top-0
                h-20
                bg-gradient-to-b
                from-[var(--color-gold)]
                to-transparent
                opacity-45
              "
            />
          </div>
        )}
      </div>

      {/* ==========================================
          Timeline Content
      ========================================== */}

      <motion.div
        whileHover={
          reduceMotion
            ? undefined
            : {
                x: 4,
              }
        }
        transition={{
          duration: 0.3,
        }}
        className="
          group
          relative
          mb-9
          min-w-0
          flex-1
          overflow-hidden
          rounded-[26px]
          border
          border-[rgba(170,138,75,0.16)]
          bg-[rgba(252,250,243,0.72)]
          px-6
          py-6
          shadow-[0_18px_55px_rgba(76,65,53,0.06)]
          backdrop-blur-xl
          transition-all
          duration-500
          hover:border-[rgba(170,138,75,0.30)]
          hover:shadow-[0_24px_65px_rgba(86,96,67,0.11)]
          sm:px-8
          sm:py-7
        "
      >
        {/* Sage glow */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            -right-16
            -top-20
            h-44
            w-44
            rounded-full
            bg-[rgba(166,173,136,0.10)]
            blur-[65px]
            transition-all
            duration-500
            group-hover:bg-[rgba(166,173,136,0.17)]
          "
        />

        {/* Inner highlight */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-[1px]
            rounded-[25px]
            border
            border-white/35
          "
        />

        <div
          className="
            relative
            z-10
          "
        >
          {/* Time */}

          {time && (
            <p
              className="
                text-[0.64rem]
                font-semibold
                uppercase
                tracking-[0.28em]
                text-[var(--color-gold-deep)]
                sm:text-[0.7rem]
              "
            >
              {time}
            </p>
          )}

          {/* Title */}

          <h3
            className="
              mt-2
              text-2xl
              font-medium
              text-[var(--color-brown)]
              sm:text-3xl
            "
            style={{
              fontFamily:
                "var(--font-heading)",
            }}
          >
            {title}
          </h3>

          {/* Description */}

          {description && (
            <p
              className="
                mt-4
                max-w-xl
                text-sm
                leading-7
                text-[var(--text-secondary)]
                sm:text-base
                sm:leading-8
              "
            >
              {description}
            </p>
          )}

          {/* Small gold line */}

          <div
            aria-hidden="true"
            className="
              mt-5
              h-px
              w-12
              bg-gradient-to-r
              from-[var(--color-gold)]
              to-transparent
              opacity-60
            "
          />
        </div>
      </motion.div>
    </div>
  );
}
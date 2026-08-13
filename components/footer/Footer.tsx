"use client";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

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
        max-w-[220px]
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
          opacity="0.20"
        />

        <path
          d="M11 4C13 7,14 9,11 11C8 9,9 7,11 4Z"
          fill="#9aaa8e"
          opacity="0.60"
        />

        <path
          d="M18 11C15 13,13 14,11 11C13 8,15 9,18 11Z"
          fill="#9aaa8e"
          opacity="0.60"
        />

        <path
          d="M11 18C9 15,8 13,11 11C14 13,13 15,11 18Z"
          fill="#9aaa8e"
          opacity="0.60"
        />

        <path
          d="M4 11C7 9,9 8,11 11C9 14,7 13,4 11Z"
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
   Footer
========================================== */

export default function Footer() {
  const reduceMotion =
    useReducedMotion();

  const groomName =
    wedding.groom.firstName;

  const brideName =
    wedding.bride.firstName;

  return (
    <footer
      id="footer"
      className="
        relative
        w-full
        scroll-mt-24
        overflow-hidden
        bg-[rgb(250,248,242)]
        px-5
        py-14
        text-center
        sm:px-8
        sm:py-16
        lg:py-20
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
            top-1/2
            h-[100%]
            w-[80%]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[rgba(255,253,247,0.72)]
            blur-[90px]
          "
        />

        <div
          className="
            absolute
            -bottom-[80%]
            -left-[10%]
            h-[50vh]
            w-[50vh]
            rounded-full
            bg-[rgba(154,170,142,0.05)]
            blur-[120px]
          "
        />

        <div
          className="
            absolute
            -right-[10%]
            -top-[80%]
            h-[50vh]
            w-[50vh]
            rounded-full
            bg-[rgba(184,138,59,0.05)]
            blur-[120px]
          "
        />
      </div>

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
          amount: 0.35,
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
          relative
          z-10
          mx-auto
          flex
          w-full
          max-w-[620px]
          flex-col
          items-center
        "
      >
        <FloralDivider />

        <motion.p
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  scale: 0.97,
                }
          }
          whileInView={{
            opacity: 1,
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
                : 0.9,

            ease:
              luxuryEase,
          }}
          className="
            mt-7
            text-[clamp(22px,7vw,30px)]
            font-normal
            leading-[1.4]
            tracking-[0.03em]
            text-[rgb(74,55,40)]
            opacity-80
            sm:mt-8
            sm:text-[30px]
            lg:text-[32px]
          "
          style={{
            fontFamily:
              "var(--font-cinzel)",
          }}
        >
          {groomName}

          <span
            className="
              mx-2
              text-[rgb(184,138,59)]
              opacity-80
              sm:mx-3
            "
          >
            &
          </span>

          {brideName}
        </motion.p>
      </motion.div>
    </footer>
  );
}
"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

import { wedding } from "@/data/wedding";

export default function HeroContent() {
  const reduceMotion =
    useReducedMotion();

  const { scrollY } =
    useScroll();

  const contentY =
    useTransform(
      scrollY,
      [0, 700],
      [0, 28]
    );

  const contentOpacity =
    useTransform(
      scrollY,
      [0, 620],
      [1, 0]
    );

  const groomName =
    wedding.groom.firstName;

  const brideName =
    wedding.bride.firstName;

  return (
    <motion.section
      style={{
        y:
          reduceMotion
            ? 0
            : contentY,

        opacity:
          reduceMotion
            ? 1
            : contentOpacity,
      }}
      className="
        absolute
        left-1/2
        top-[20%]
        z-10
        flex
        w-[min(68vw,280px)]
        -translate-x-1/2
        flex-col
        items-center
        text-center
      "
    >
      {/* ==========================================
          Invitation Card
      ========================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 14,
          scale: 0.98,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.9,
          ease: [
            0.16,
            1,
            0.3,
            1,
          ],
        }}
        className="
          relative
          flex
          w-full
          flex-col
          items-center
          rounded-[18px]
          bg-[rgba(250,248,242,0.55)]
          px-[clamp(10px,3vw,18px)]
          py-[clamp(14px,4vw,22px)]
          text-center
          backdrop-blur-[10px]
        "
      >
        {/* ==========================================
            Wedding Label
        ========================================== */}

        <motion.span
          initial={{
            opacity: 0,
            y: -4,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.16,
            duration: 0.65,
          }}
          className="
            mb-4
            inline-block
            whitespace-nowrap
            border
            border-[rgba(184,138,59,0.157)]
            bg-[rgba(250,248,242,0.50)]
            px-3
            py-1
            text-[7px]
            font-normal
            uppercase
            tracking-[0.4em]
            text-[rgb(110,82,68)]
          "
          style={{
            fontFamily:
              "var(--font-raleway)",
          }}
        >
          Wedding
        </motion.span>

        {/* ==========================================
            Groom Name
        ========================================== */}

        <motion.h1
          initial={{
            opacity: 0,
            y: 9,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.3,
            duration: 0.75,
            ease: [
              0.16,
              1,
              0.3,
              1,
            ],
          }}
          className="
            whitespace-nowrap
          "
          style={{
            fontFamily:
              "var(--font-cinzel)",

            fontWeight: 600,

            letterSpacing:
              "0.06em",

            fontSize:
              "clamp(22px, 5.5vw, 32px)",

            color:
              "rgb(74, 55, 40)",

            lineHeight:
              1.15,

            margin: 0,

            wordBreak:
              "keep-all",

            overflowWrap:
              "normal",
          }}
        >
          {groomName}
        </motion.h1>

        {/* ==========================================
            Ampersand Ornament
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.85,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 0.42,
            duration: 0.7,
            ease: [
              0.16,
              1,
              0.3,
              1,
            ],
          }}
          className="
            my-[4px]
            mb-[2px]
            flex
            w-full
            items-center
            justify-center
            gap-[10px]
          "
        >
          {/* Left Line */}

          <span
            aria-hidden="true"
            className="
              h-px
              max-w-[26px]
              flex-1
              bg-[rgba(184,138,59,0.396)]
            "
          />

          {/* Pinyon Script Ampersand */}

          <span
            className="
              text-[38px]
              leading-none
              text-[rgb(184,138,59)]
            "
            style={{
              fontFamily:
                "var(--font-pinyon)",
            }}
          >
            &
          </span>

          {/* Right Line */}

          <span
            aria-hidden="true"
            className="
              h-px
              max-w-[26px]
              flex-1
              bg-[rgba(184,138,59,0.396)]
            "
          />
        </motion.div>

        {/* ==========================================
            Bride Name
        ========================================== */}

        <motion.h1
          initial={{
            opacity: 0,
            y: 9,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.52,
            duration: 0.75,
            ease: [
              0.16,
              1,
              0.3,
              1,
            ],
          }}
          className="
            whitespace-nowrap
          "
          style={{
            fontFamily:
              "var(--font-cinzel)",

            fontWeight: 600,

            letterSpacing:
              "0.06em",

            fontSize:
              "clamp(22px, 5.5vw, 32px)",

            color:
              "rgb(74, 55, 40)",

            lineHeight:
              1.15,

            margin: 0,

            wordBreak:
              "keep-all",

            overflowWrap:
              "normal",
          }}
        >
          {brideName}
        </motion.h1>

        {/* ==========================================
            Date Divider
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            scaleX: 0,
          }}
          animate={{
            opacity: 1,
            scaleX: 1,
          }}
          transition={{
            delay: 0.64,
            duration: 0.65,
          }}
          aria-hidden="true"
          className="
            mx-auto
            mb-1
            mt-2
            h-px
            w-8
            bg-[rgba(184,138,59,0.333)]
          "
        />

        {/* ==========================================
            Wedding Date
        ========================================== */}

        <motion.p
          initial={{
            opacity: 0,
            y: 4,
          }}
          animate={{
            opacity: 0.65,
            y: 0,
          }}
          transition={{
            delay: 0.74,
            duration: 0.65,
          }}
          className="
            m-0
            whitespace-nowrap
            text-[8px]
            font-bold
            uppercase
            tracking-[0.22em]
            text-[rgb(74,55,40)]
          "
          style={{
            fontFamily:
              "var(--font-raleway)",
          }}
        >
          Friday, September 4, 2026
        </motion.p>
      </motion.div>
    </motion.section>
  );
}
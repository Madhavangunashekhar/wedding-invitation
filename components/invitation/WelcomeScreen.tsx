"use client";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import BotanicalBackground from "@/components/ui/BotanicalBackground";
import WaxSealButton from "@/components/invitation/WaxSealButton";

interface Props {
  onOpen: () => void;
}

export default function WelcomeScreen({
  onOpen,
}: Props) {
  const reduceMotion =
    useReducedMotion();

  return (
    <main
      className="
        relative
        h-[100svh]
        min-h-[100svh]
        overflow-hidden
        bg-[var(--background-primary)]
      "
    >
      {/* ==========================================
          Garden Background
      ========================================== */}

      <motion.div
        className="absolute inset-0"
        initial={{
          scale:
            reduceMotion
              ? 1
              : 1.035,
        }}
        animate={{
          scale: 1,
        }}
        transition={{
          duration:
            reduceMotion
              ? 0
              : 2.2,
          ease: [
            0.16,
            1,
            0.3,
            1,
          ],
        }}
      >
        <BotanicalBackground
          src="/images/wedding-bg-garden.webp"
          overlay="light"
          position="center"
          priority
        />
      </motion.div>

      {/* ==========================================
          Readability
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          bg-[linear-gradient(to_bottom,rgba(250,248,241,0.02)_0%,rgba(250,248,241,0.00)_22%,rgba(250,248,241,0.02)_62%,rgba(250,248,241,0.08)_100%)]
        "
      />

      {/* ==========================================
          Invitation Block

          This whole block is locked to the
          exact center of the portrait arch.
      ========================================== */}

      <motion.section
        initial={{
          opacity: 0,
          y:
            reduceMotion
              ? 0
              : 14,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay:
            reduceMotion
              ? 0
              : 0.2,
          duration:
            reduceMotion
              ? 0
              : 1,
          ease: [
            0.16,
            1,
            0.3,
            1,
          ],
        }}
        className="
          absolute
          left-1/2
          top-[11.5%]
          z-10
          flex
          w-[88%]
          max-w-[330px]
          -translate-x-1/2
          flex-col
          items-center
          text-center

          sm:top-[12%]
          sm:max-w-[360px]

          md:top-[12.5%]

          lg:top-[11%]
          lg:max-w-[380px]
        "
      >
        {/* ==========================================
            Cross
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 0.35,
            duration: 0.7,
          }}
          aria-hidden="true"
          className="
            relative
            flex
            h-9
            w-7
            shrink-0
            items-center
            justify-center
          "
        >
          <span
            className="
              absolute
              h-9
              w-[1.7px]
              rounded-full
              bg-[var(--color-gold)]
            "
          />

          <span
            className="
              absolute
              top-[10px]
              h-[1.7px]
              w-6
              rounded-full
              bg-[var(--color-gold)]
            "
          />
        </motion.div>
        <br /><br />
        {/* ==========================================
            Family Heading
        ========================================== */}

        <motion.p
          initial={{
            opacity: 0,
            y: 6,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.48,
            duration: 0.8,
          }}
          className="
            mt-5
            text-[0.60rem]
            font-semibold
            uppercase
            leading-[2.05]
            tracking-[0.34em]
            text-[var(--color-olive-deep)]

            sm:text-[0.68rem]
            sm:tracking-[0.40em]
          "
        >
          Together With
          <br />
          Our Families
        </motion.p>
          <br />
        {/* ==========================================
            Divider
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
            delay: 0.62,
            duration: 0.75,
          }}
          className="
            mt-3
            flex
            items-center
            justify-center
            gap-3
          "
        >
          <span
            className="
              h-px
              w-9
              bg-gradient-to-r
              from-transparent
              to-[var(--color-gold)]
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
              w-9
              bg-gradient-to-l
              from-transparent
              to-[var(--color-gold)]
            "
          />
        </motion.div>
          <br />
        {/* ==========================================
            Invitation Note
        ========================================== */}

        <motion.p
          initial={{
            opacity: 0,
            y: 6,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.74,
            duration: 0.8,
          }}
          className="
            mx-auto
            mt-4
            max-w-[285px]
            text-[0.80rem]
            leading-[1.85]
            text-[var(--color-brown)]

            sm:max-w-[320px]
            sm:text-[0.90rem]
          "
          style={{
            fontFamily:
              "var(--font-editorial)",
          }}
        >
          With joyful hearts,
          we invite you to celebrate
          this beautiful beginning
          with us.
        </motion.p>
          <br />
        {/* ==========================================
            Wax Seal
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
            y: 8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{
            delay: 0.9,
            duration: 0.85,
            ease: [
              0.16,
              1,
              0.3,
              1,
            ],
          }}
          className="
            mt-5
            flex
            justify-center
          "
        >
          <WaxSealButton
            onClick={onOpen}
          />
        </motion.div>

        {/* ==========================================
            Unveil Text
        ========================================== */}

        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 1.15,
            duration: 0.8,
          }}
          className="
            mt-5
            whitespace-nowrap
            text-[0.56rem]
            font-semibold
            uppercase
            tracking-[0.31em]
            text-[var(--color-gold-deep)]

            sm:text-[0.64rem]
            sm:tracking-[0.38em]
          "
        >
          Unveil the Invitation
        </motion.p>
      </motion.section>
    </main>
  );
}
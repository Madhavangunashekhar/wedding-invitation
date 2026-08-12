"use client";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  wedding,
} from "@/data/wedding";

export default function Footer() {
  const reduceMotion =
    useReducedMotion();

  return (
    <footer
      id="footer"
      className="
        relative
        scroll-mt-24
        overflow-hidden
        bg-[var(--background-dark-sage)]
        px-5
        py-24
        text-center
        sm:px-8
        sm:py-28
        lg:py-32
      "
    >
      {/* ==========================================
          Background
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
        "
      >
        <div
          className="
            absolute
            left-1/2
            top-[30%]
            h-[520px]
            w-[520px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-[rgba(247,243,232,0.08)]
            blur-[140px]
            sm:h-[650px]
            sm:w-[650px]
          "
        />

        <div
          className="
            absolute
            -right-40
            top-[15%]
            h-[420px]
            w-[420px]
            rounded-full
            bg-[rgba(170,138,75,0.10)]
            blur-[130px]
          "
        />

        <div
          className="
            absolute
            -bottom-48
            -left-40
            h-[480px]
            w-[480px]
            rounded-full
            bg-[rgba(223,227,207,0.08)]
            blur-[145px]
          "
        />

        {/* Inner frame */}

        <div
          className="
            absolute
            inset-x-4
            bottom-5
            top-5
            rounded-[34px]
            border
            border-[rgba(221,212,187,0.11)]
            sm:inset-x-10
            sm:bottom-8
            sm:top-8
            sm:rounded-[42px]
          "
        />
      </div>

      {/* ==========================================
          Footer Content
      ========================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y:
            reduceMotion
              ? 0
              : 32,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.15,
        }}
        transition={{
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
          relative
          z-10
          mx-auto
          flex
          max-w-3xl
          flex-col
          items-center
        "
      >
        {/* ==========================================
            Christian Cross
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.15,
            duration: 0.7,
          }}
          aria-hidden="true"
          className="
            relative
            mb-9
            flex
            h-10
            w-8
            items-center
            justify-center
          "
        >
          <span
            className="
              absolute
              h-10
              w-[2px]
              rounded-full
              bg-[var(--color-gold-light)]
              shadow-[0_0_18px_rgba(203,180,119,0.20)]
            "
          />

          <span
            className="
              absolute
              top-[11px]
              h-[2px]
              w-7
              rounded-full
              bg-[var(--color-gold-light)]
            "
          />
        </motion.div>

        {/* ==========================================
            Thank You
        ========================================== */}

        <p
          className="
            text-[0.64rem]
            font-semibold
            uppercase
            tracking-[0.46em]
            text-[var(--color-champagne)]
            sm:text-xs
            sm:tracking-[0.56em]
          "
        >
          Thank You
        </p>

        {/* ==========================================
            Couple Names
        ========================================== */}

        <div
          className="
            mt-10
            flex
            flex-col
            items-center
            sm:mt-11
          "
        >
          {/* Groom */}

          <h2
            className="
              text-[4.1rem]
              leading-[0.95]
              text-[var(--color-pearl)]
              sm:text-7xl
              md:text-8xl
            "
            style={{
              fontFamily:
                "var(--font-script)",
            }}
          >
            {
              wedding.groom
                .firstName
            }
          </h2>

          {/* Ampersand */}

          <span
            className="
              my-5
              text-xl
              leading-none
              text-[var(--color-gold-light)]
              sm:my-6
              sm:text-2xl
            "
          >
            &
          </span>

          {/* Bride */}

          <h2
            className="
              text-[4.1rem]
              leading-[0.95]
              text-[var(--color-pearl)]
              sm:text-7xl
              md:text-8xl
            "
            style={{
              fontFamily:
                "var(--font-script)",
            }}
          >
            {
              wedding.bride
                .firstName
            }
          </h2>
        </div>

        {/* ==========================================
            Divider
        ========================================== */}

        <div
          className="
            mt-12
            flex
            items-center
            justify-center
            gap-4
          "
        >
          <span
            className="
              h-px
              w-14
              bg-gradient-to-r
              from-transparent
              to-[var(--color-gold-light)]
              sm:w-20
            "
          />

          <span
            className="
              h-1.5
              w-1.5
              rotate-45
              border
              border-[var(--color-gold-light)]
            "
          />

          <span
            className="
              h-px
              w-14
              bg-gradient-to-l
              from-transparent
              to-[var(--color-gold-light)]
              sm:w-20
            "
          />
        </div>

        {/* ==========================================
            Thank You Message
        ========================================== */}

        <p
          className="
            mx-auto
            mt-10
            max-w-[290px]
            text-[0.9rem]
            leading-7
            text-[rgba(250,248,241,0.78)]
            sm:max-w-xl
            sm:text-base
            sm:leading-8
          "
        >
          Thank you for
          celebrating this
          beautiful beginning
          with us.
          Your love, prayers,
          and blessings make
          our wedding day even
          more meaningful.
        </p>

        {/* ==========================================
            Wedding Date
        ========================================== */}

        <p
          className="
            mt-10
            text-xs
            font-semibold
            tracking-[0.32em]
            text-[var(--color-champagne)]
            sm:text-base
            sm:tracking-[0.44em]
          "
        >
          04 • 09 • 2026
        </p>

        {/* ==========================================
            Ceremony Location
        ========================================== */}

        <div
          className="
            mt-6
            text-[0.82rem]
            leading-7
            text-[rgba(250,248,241,0.60)]
            sm:text-sm
          "
        >
          <p>
            {
              wedding.ceremony
                .name
            }
          </p>

          <p>
            {
              wedding.ceremony
                .address
            }
            ,{" "}
            {
              wedding.ceremony
                .city
            }
          </p>
        </div>

        {/* ==========================================
            Closing
        ========================================== */}

        <div
          className="
            mt-14
            pb-2
            sm:mt-16
          "
        >
          <div
            className="
              mx-auto
              mb-7
              h-px
              w-20
              bg-[rgba(203,180,119,0.40)]
            "
          />

          <p
            className="
              text-[0.58rem]
              font-semibold
              uppercase
              tracking-[0.34em]
              text-[var(--color-gold-light)]
              sm:text-[0.65rem]
            "
          >
            With Love &
            Gratitude
          </p>

          <p
            className="
              mt-4
              text-xs
              tracking-[0.13em]
              text-[rgba(250,248,241,0.46)]
            "
          >
            Prasanna & Pooja
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
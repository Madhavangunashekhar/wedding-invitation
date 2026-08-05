"use client";

import { useState } from "react";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";

import { useLenis } from "lenis/react";

export default function BackToTop() {
  const lenis = useLenis();
  const reduceMotion = useReducedMotion();

  const { scrollY } = useScroll();

  const [isVisible, setIsVisible] =
    useState(false);

  useMotionValueEvent(
    scrollY,
    "change",
    (latestScrollY) => {
      const nextVisibility =
        latestScrollY > 700;

      setIsVisible((currentVisibility) =>
        currentVisibility ===
        nextVisibility
          ? currentVisibility
          : nextVisibility
      );
    }
  );

  function handleBackToTop() {
    /*
     * Remove any existing section hash so the
     * URL represents the Hero position.
     */
    const cleanUrl =
      window.location.pathname +
      window.location.search;

    window.history.replaceState(
      null,
      "",
      cleanUrl
    );

    if (lenis) {
      if (reduceMotion) {
        lenis.scrollTo(0, {
          immediate: true,
          force: true,
        });

        return;
      }

      lenis.scrollTo(0, {
        duration: 1.1,
        lock: true,
        force: true,
      });

      return;
    }

    window.scrollTo({
      top: 0,
      behavior: reduceMotion
        ? "auto"
        : "smooth",
    });
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          title="Back to top"
          onClick={handleBackToTop}
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  scale: 0.8,
                  y: 18,
                }
          }
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.85,
            y: 14,
          }}
          whileHover={
            reduceMotion
              ? undefined
              : {
                  y: -4,
                  scale: 1.05,
                }
          }
          whileTap={{
            scale: 0.94,
          }}
          transition={{
            duration: 0.35,
            ease: [
              0.22,
              1,
              0.36,
              1,
            ],
          }}
          className="
            group
            fixed
            bottom-5
            right-5
            z-40
            flex
            h-12
            w-12
            items-center
            justify-center
            overflow-hidden
            rounded-full
            border
            border-[rgba(212,175,55,0.30)]
            bg-white/75
            text-[var(--color-gold)]
            shadow-[0_10px_35px_rgba(0,0,0,0.10)]
            outline-none
            backdrop-blur-xl
            transition-colors
            hover:border-[rgba(212,175,55,0.55)]
            hover:bg-white/90
            focus-visible:ring-2
            focus-visible:ring-[var(--color-gold)]
            focus-visible:ring-offset-2
            sm:bottom-7
            sm:right-7
            sm:h-14
            sm:w-14
          "
        >
          {/* Background glow */}

          <span
            aria-hidden="true"
            className="
              absolute
              inset-2
              rounded-full
              bg-[var(--color-gold)]
              opacity-0
              blur-xl
              transition-opacity
              duration-300
              group-hover:opacity-10
            "
          />

          {/* Arrow */}

          <motion.svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="
              relative
              z-10
              h-5
              w-5
            "
          >
            <path
              d="M12 19V5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            <path
              d="M6.5 10.5L12 5l5.5 5.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>

          {/* Decorative ring */}

          <span
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-[5px]
              rounded-full
              border
              border-[rgba(212,175,55,0.12)]
            "
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
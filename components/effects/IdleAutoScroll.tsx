"use client";

import {
  useCallback,
  useEffect,
  useRef,
} from "react";

import {
  useReducedMotion,
} from "framer-motion";

import {
  useLenis,
} from "lenis/react";

const IDLE_TIME_MS = 15_000;

const SECTION_IDS = [
  "hero",
  "details",
  "countdown",
  "venue",
  "footer",
] as const;

type ScrollResult =
  | "moved"
  | "blocked"
  | "complete";

export default function IdleAutoScroll() {
  const lenis = useLenis();

  const reduceMotion =
    useReducedMotion();

  const timerRef =
    useRef<number | null>(
      null
    );

  /* ==========================================
     Clear Timer
  ========================================== */

  const clearTimer =
    useCallback(() => {
      if (
        timerRef.current !==
        null
      ) {
        window.clearTimeout(
          timerRef.current
        );

        timerRef.current =
          null;
      }
    }, []);

  /* ==========================================
     Get Invitation Sections
  ========================================== */

  const getSections =
    useCallback(() => {
      return SECTION_IDS
        .map((id) =>
          document.getElementById(
            id
          )
        )
        .filter(
          (
            section
          ): section is HTMLElement =>
            section !== null
        );
    }, []);

  /* ==========================================
     Detect Current Section
  ========================================== */

  const getCurrentSectionIndex =
    useCallback(
      (
        sections: HTMLElement[]
      ) => {
        /*
         * Use a point around one-third
         * down the viewport.
         *
         * This gives more natural
         * section detection than using
         * window.scrollY alone.
         */
        const marker =
          window.innerHeight *
          0.35;

        let currentIndex = 0;

        sections.forEach(
          (
            section,
            index
          ) => {
            const rect =
              section.getBoundingClientRect();

            if (
              rect.top <= marker
            ) {
              currentIndex =
                index;
            }
          }
        );

        return currentIndex;
      },
      []
    );

  /* ==========================================
     Scroll To Next Section
  ========================================== */

  const scrollToNextSection =
    useCallback((): ScrollResult => {
      /*
       * Do nothing while the browser
       * tab is hidden.
       */
      if (
        document.visibilityState !==
        "visible"
      ) {
        return "blocked";
      }

      /*
       * Never move the page while the
       * mobile navigation is open.
       */
      const mobileMenu =
        document.querySelector(
          '[aria-label="Mobile navigation"]'
        );

      if (mobileMenu) {
        return "blocked";
      }

      const sections =
        getSections();

      if (
        sections.length === 0
      ) {
        return "blocked";
      }

      const currentIndex =
        getCurrentSectionIndex(
          sections
        );

      const nextIndex =
        currentIndex + 1;

      /*
       * Footer is the final section.
       * Once reached, auto-scroll ends.
       */
      if (
        nextIndex >=
        sections.length
      ) {
        return "complete";
      }

      const nextSection =
        sections[nextIndex];

      if (!nextSection) {
        return "blocked";
      }

      /*
       * Prefer Lenis so automatic
       * scrolling matches the rest of
       * the invitation.
       */
      if (lenis) {
        lenis.scrollTo(
          nextSection,
          {
            offset: -88,
            duration: 1.1,
            lock: false,
          }
        );

        return "moved";
      }

      /*
       * Native scrolling fallback.
       */
      const targetTop =
        nextSection.getBoundingClientRect()
          .top +
        window.scrollY -
        88;

      window.scrollTo({
        top: targetTop,
        behavior: "smooth",
      });

      return "moved";
    },
    [
      getCurrentSectionIndex,
      getSections,
      lenis,
    ]
  );

  /* ==========================================
     Idle Detection
  ========================================== */

  useEffect(() => {
    /*
     * Respect the visitor's reduced
     * motion preference.
     */
    if (reduceMotion) {
      clearTimer();

      return;
    }

    /*
     * Schedule the next idle check.
     *
     * Function declarations are used
     * here intentionally so we avoid
     * recursive useCallback references.
     */
    function scheduleTimer() {
      clearTimer();

      timerRef.current =
        window.setTimeout(
          handleIdleTimeout,
          IDLE_TIME_MS
        );
    }

    function handleIdleTimeout() {
      timerRef.current = null;

      const result =
        scrollToNextSection();

      /*
       * Stop completely after Footer.
       *
       * If scrolling happened, or was
       * temporarily blocked because a
       * menu/tab was active, start a
       * fresh idle period.
       */
      if (
        result !== "complete"
      ) {
        scheduleTimer();
      }
    }

    /*
     * Any real visitor interaction
     * restarts the 15-second timer.
     */
    function handleActivity() {
      scheduleTimer();
    }

    /*
     * Pause while the tab is hidden.
     */
    function handleVisibilityChange() {
      if (
        document.visibilityState ===
        "visible"
      ) {
        scheduleTimer();
      } else {
        clearTimer();
      }
    }

    /*
     * Interacting with a Google Maps
     * iframe may move browser focus
     * away from the parent window.
     *
     * Treat that as activity.
     */
    function handleWindowBlur() {
      scheduleTimer();
    }

    window.addEventListener(
      "pointerdown",
      handleActivity,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "touchstart",
      handleActivity,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "wheel",
      handleActivity,
      {
        passive: true,
      }
    );

    window.addEventListener(
      "keydown",
      handleActivity
    );

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    window.addEventListener(
      "blur",
      handleWindowBlur
    );

    /*
     * Begin the first idle period once
     * Hero has mounted.
     */
    scheduleTimer();

    return () => {
      clearTimer();

      window.removeEventListener(
        "pointerdown",
        handleActivity
      );

      window.removeEventListener(
        "touchstart",
        handleActivity
      );

      window.removeEventListener(
        "wheel",
        handleActivity
      );

      window.removeEventListener(
        "keydown",
        handleActivity
      );

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      window.removeEventListener(
        "blur",
        handleWindowBlur
      );
    };
  }, [
    clearTimer,
    reduceMotion,
    scrollToNextSection,
  ]);

  return null;
}
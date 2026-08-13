"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  useMotionValueEvent,
  useScroll,
} from "framer-motion";

export default function useNavbar() {
  const { scrollY } = useScroll();

  const [isScrolled, setIsScrolled] =
    useState(false);

  const [isVisible, setIsVisible] =
    useState(true);

  const [
    isMobileMenuOpen,
    setIsMobileMenuOpen,
  ] = useState(false);

  const accumulatedDelta =
    useRef(0);

  const lastDirection = useRef<
    "up" | "down" | null
  >(null);

  /* ==========================================
     Scroll Direction
  ========================================== */

  useMotionValueEvent(
    scrollY,
    "change",
    (currentScrollY) => {
      const previousScrollY =
        scrollY.getPrevious() ??
        currentScrollY;

      const delta =
        currentScrollY -
        previousScrollY;

      const nextScrolled =
        currentScrollY > 50;

      setIsScrolled(
        (current) =>
          current === nextScrolled
            ? current
            : nextScrolled
      );

      /*
       * Keep navbar visible near the top
       * or while the mobile menu is open.
       */
      if (
        currentScrollY <= 120 ||
        isMobileMenuOpen
      ) {
        accumulatedDelta.current = 0;

        lastDirection.current =
          null;

        setIsVisible(true);

        return;
      }

      /*
       * Ignore tiny movement.
       */
      if (
        Math.abs(delta) < 0.5
      ) {
        return;
      }

      const direction =
        delta > 0
          ? "down"
          : "up";

      /*
       * Reset accumulated movement
       * when direction changes.
       */
      if (
        direction !==
        lastDirection.current
      ) {
        accumulatedDelta.current =
          delta;
      } else {
        accumulatedDelta.current +=
          delta;
      }

      lastDirection.current =
        direction;

      /*
       * Hide navbar after enough
       * downward movement.
       */
      if (
        accumulatedDelta.current >
        20
      ) {
        setIsVisible(false);

        accumulatedDelta.current = 0;
      }

      /*
       * Show navbar slightly faster
       * while scrolling upward.
       */
      if (
        accumulatedDelta.current <
        -12
      ) {
        setIsVisible(true);

        accumulatedDelta.current = 0;
      }
    }
  );

  /* ==========================================
     Mobile Menu
  ========================================== */

  const openMobileMenu =
    useCallback(() => {
      setIsMobileMenuOpen(true);

      setIsVisible(true);
    }, []);

  const closeMobileMenu =
    useCallback(() => {
      setIsMobileMenuOpen(false);
    }, []);

  /* ==========================================
     Close on Desktop
  ========================================== */

  useEffect(() => {
    function handleResize() {
      if (
        window.innerWidth >= 1024
      ) {
        closeMobileMenu();
      }
    }

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, [closeMobileMenu]);

  /* ==========================================
     Escape Key
  ========================================== */

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    function handleKeyDown(
      event: KeyboardEvent
    ) {
      if (
        event.key === "Escape"
      ) {
        closeMobileMenu();
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [
    isMobileMenuOpen,
    closeMobileMenu,
  ]);

  /*
   * IMPORTANT:
   *
   * Do NOT manually set:
   *
   * document.body.style.overflow
   * document.documentElement.style.overflow
   *
   * The mobile navigation overlay itself
   * handles scroll containment.
   *
   * Changing <html> overflow can interfere
   * with Lenis autoToggle and leave smooth
   * scrolling stopped after navigation.
   */

  return {
    isScrolled,
    isVisible,
    isMobileMenuOpen,
    openMobileMenu,
    closeMobileMenu,
  };
}
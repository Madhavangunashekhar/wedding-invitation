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

  const accumulatedDelta = useRef(0);

  const lastDirection = useRef<
    "up" | "down" | null
  >(null);

  /*
   * Track scroll direction without adding another
   * native window scroll listener.
   */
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

      setIsScrolled((current) =>
        current === nextScrolled
          ? current
          : nextScrolled
      );

      /*
       * Always keep the navbar visible near the top
       * or while the mobile menu is open.
       */
      if (
        currentScrollY <= 120 ||
        isMobileMenuOpen
      ) {
        accumulatedDelta.current = 0;
        lastDirection.current = null;

        setIsVisible(true);

        return;
      }

      /*
       * Ignore tiny movement caused by trackpad
       * vibration or momentum settling.
       */
      if (Math.abs(delta) < 0.5) {
        return;
      }

      const direction =
        delta > 0 ? "down" : "up";

      /*
       * Reset accumulated movement when the
       * direction changes.
       */
      if (
        direction !==
        lastDirection.current
      ) {
        accumulatedDelta.current = delta;
      } else {
        accumulatedDelta.current += delta;
      }

      lastDirection.current = direction;

      /*
       * Hide only after enough downward movement.
       */
      if (
        accumulatedDelta.current > 20
      ) {
        setIsVisible(false);
        accumulatedDelta.current = 0;
      }

      /*
       * Show slightly faster when scrolling upward.
       */
      if (
        accumulatedDelta.current < -12
      ) {
        setIsVisible(true);
        accumulatedDelta.current = 0;
      }
    }
  );

  const openMobileMenu =
    useCallback(() => {
      setIsMobileMenuOpen(true);
      setIsVisible(true);
    }, []);

  const closeMobileMenu =
    useCallback(() => {
      setIsMobileMenuOpen(false);
    }, []);

  /*
   * Close the menu when switching to desktop.
   */
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 1024) {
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

  /*
   * Close the mobile navigation with Escape.
   */
  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    function handleKeyDown(
      event: KeyboardEvent
    ) {
      if (event.key === "Escape") {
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
   * Prevent the page behind the mobile menu
   * from scrolling.
   */
  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const previousBodyOverflow =
      document.body.style.overflow;

    const previousHtmlOverflow =
      document.documentElement.style
        .overflow;

    document.body.style.overflow =
      "hidden";

    document.documentElement.style.overflow =
      "hidden";

    return () => {
      document.body.style.overflow =
        previousBodyOverflow;

      document.documentElement.style.overflow =
        previousHtmlOverflow;
    };
  }, [isMobileMenuOpen]);

  return {
    isScrolled,
    isVisible,
    isMobileMenuOpen,
    openMobileMenu,
    closeMobileMenu,
  };
}
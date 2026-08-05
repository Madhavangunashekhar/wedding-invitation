"use client";

import { useCallback } from "react";

import { useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";

type ScrollTarget =
  | number
  | string
  | HTMLElement;

interface PageScrollOptions {
  offset?: number;
  duration?: number;
  immediate?: boolean;
  lock?: boolean;
}

export default function usePageScroll() {
  const lenis = useLenis();
  const shouldReduceMotion =
    useReducedMotion();

  const scrollTo = useCallback(
    (
      target: ScrollTarget,
      options: PageScrollOptions = {}
    ) => {
      const {
        offset = 0,
        duration = 1.05,
        lock = true,
      } = options;

      const immediate =
        options.immediate ??
        Boolean(shouldReduceMotion);

      /*
       * Preferred path: use the active
       * Lenis instance.
       */
      if (lenis) {
        lenis.scrollTo(target, {
          offset,
          duration: immediate
            ? undefined
            : duration,
          immediate,
          lock:
            immediate
              ? false
              : lock,
          force: true,
        });

        return;
      }

      /*
       * Native fallback for reduced-motion
       * mode or when Lenis is unavailable.
       */
      let targetPosition: number;

      if (typeof target === "number") {
        targetPosition = target;
      } else {
        const element =
          typeof target === "string"
            ? document.querySelector<HTMLElement>(
                target
              )
            : target;

        if (!element) {
          return;
        }

        targetPosition =
          element.getBoundingClientRect()
            .top +
          window.scrollY +
          offset;
      }

      window.scrollTo({
        top: targetPosition,
        left: 0,
        behavior:
          immediate ||
          shouldReduceMotion
            ? "auto"
            : "smooth",
      });
    },
    [lenis, shouldReduceMotion]
  );

  return {
    scrollTo,
    reduceMotion:
      Boolean(shouldReduceMotion),
  };
}
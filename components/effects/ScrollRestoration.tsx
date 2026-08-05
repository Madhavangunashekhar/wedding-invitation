"use client";

import { useEffect } from "react";

import usePageScroll from "@/hooks/usePageScroll";

export default function ScrollRestoration() {
  const { scrollTo } =
    usePageScroll();

  useEffect(() => {
    const previousRestoration =
      window.history.scrollRestoration;

    window.history.scrollRestoration =
      "manual";

    /*
     * Start every invitation visit from
     * the loading and welcome sequence.
     */
    const frameId =
      window.requestAnimationFrame(() => {
        scrollTo(0, {
          immediate: true,
          lock: false,
        });
      });

    return () => {
      window.cancelAnimationFrame(
        frameId
      );

      window.history.scrollRestoration =
        previousRestoration;
    };
  }, [scrollTo]);

  return null;
}
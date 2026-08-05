"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";

export default function ScrollRestoration() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) {
      return;
    }

    const previousRestoration =
      window.history.scrollRestoration;

    window.history.scrollRestoration =
      "manual";

    const frameId =
      window.requestAnimationFrame(() => {
        lenis.scrollTo(0, {
          immediate: true,
          force: true,
        });
      });

    return () => {
      window.cancelAnimationFrame(frameId);

      window.history.scrollRestoration =
        previousRestoration;
    };
  }, [lenis]);

  return null;
}
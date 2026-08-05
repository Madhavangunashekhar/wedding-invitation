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

import { navigationItems } from "@/data/navigation";

const sectionIds = navigationItems.map(
  (item) =>
    item.href.replace("#", "")
);

export default function useActiveSection() {
  const { scrollY } = useScroll();

  const [activeSection, setActiveSection] =
    useState(
      sectionIds[0] ?? "hero"
    );

  const sectionsRef = useRef<
    HTMLElement[]
  >([]);

  const updateActiveSection =
    useCallback(
      (currentScrollY: number) => {
        const sections =
          sectionsRef.current;

        if (
          sections.length === 0 ||
          typeof window === "undefined"
        ) {
          return;
        }

        /*
         * The active marker sits around 35% down
         * the viewport rather than exactly at
         * the top of the screen.
         */
        const viewportMarker =
          currentScrollY +
          window.innerHeight * 0.35;

        let nextSection =
          sections[0]?.id ?? "hero";

        for (const section of sections) {
          if (
            viewportMarker >=
            section.offsetTop - 1
          ) {
            nextSection = section.id;
          } else {
            break;
          }
        }

        /*
         * Ensure the final navigation item becomes
         * active when the page reaches the bottom.
         */
        const pageBottom =
          currentScrollY +
          window.innerHeight;

        const documentHeight =
          document.documentElement
            .scrollHeight;

        if (
          pageBottom >=
          documentHeight - 4
        ) {
          const finalSection =
            sections[
              sections.length - 1
            ];

          if (finalSection) {
            nextSection =
              finalSection.id;
          }
        }

        setActiveSection(
          (currentSection) =>
            currentSection ===
            nextSection
              ? currentSection
              : nextSection
        );
      },
      []
    );

  useEffect(() => {
    sectionsRef.current =
      sectionIds
        .map((id) =>
          document.getElementById(id)
        )
        .filter(
          (
            section
          ): section is HTMLElement =>
            section !== null
        );

    const frameId =
      requestAnimationFrame(() => {
        updateActiveSection(
          window.scrollY
        );
      });

    function handleResize() {
      updateActiveSection(
        window.scrollY
      );
    }

    function handleLoad() {
      updateActiveSection(
        window.scrollY
      );
    }

    window.addEventListener(
      "resize",
      handleResize
    );

    window.addEventListener(
      "load",
      handleLoad
    );

    return () => {
      cancelAnimationFrame(frameId);

      window.removeEventListener(
        "resize",
        handleResize
      );

      window.removeEventListener(
        "load",
        handleLoad
      );
    };
  }, [updateActiveSection]);

  useMotionValueEvent(
    scrollY,
    "change",
    updateActiveSection
  );

  return activeSection;
}
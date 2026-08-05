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
  (item) => item.href.replace("#", "")
);

function findSections(): HTMLElement[] {
  return sectionIds
    .map((id) =>
      document.getElementById(id)
    )
    .filter(
      (
        section
      ): section is HTMLElement =>
        section !== null
    );
}

export default function useActiveSection() {
  const { scrollY } = useScroll();

  const [activeSection, setActiveSection] =
    useState(
      sectionIds[0] ?? "hero"
    );

  const sectionsRef = useRef<
    HTMLElement[]
  >([]);

  const refreshSections =
    useCallback(() => {
      sectionsRef.current =
        findSections();
    }, []);

  const updateActiveSection =
    useCallback(
      (currentScrollY: number) => {
        if (
          typeof window ===
          "undefined"
        ) {
          return;
        }

        /*
         * Refresh the cached elements when the
         * invitation flow has mounted new sections.
         */
        if (
          sectionsRef.current.length !==
          sectionIds.length
        ) {
          refreshSections();
        }

        const sections =
          sectionsRef.current;

        if (sections.length === 0) {
          return;
        }

        /*
         * Position the active marker around
         * 35% down the visible viewport.
         */
        const viewportMarker =
          currentScrollY +
          window.innerHeight * 0.35;

        let nextSection =
          sections[0].id;

        for (const section of sections) {
          /*
           * Convert the viewport-relative position
           * into an absolute document position.
           */
          const sectionTop =
            section.getBoundingClientRect()
              .top + currentScrollY;

          if (
            viewportMarker >=
            sectionTop - 1
          ) {
            nextSection = section.id;
          } else {
            break;
          }
        }

        /*
         * Always activate the final navigation
         * item when the visitor reaches the bottom.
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
      [refreshSections]
    );

  useEffect(() => {
    refreshSections();

    const frameId =
      window.requestAnimationFrame(
        () => {
          updateActiveSection(
            window.scrollY
          );
        }
      );

    function handleLayoutChange() {
      refreshSections();

      updateActiveSection(
        window.scrollY
      );
    }

    window.addEventListener(
      "resize",
      handleLayoutChange
    );

    window.addEventListener(
      "load",
      handleLayoutChange
    );

    return () => {
      window.cancelAnimationFrame(
        frameId
      );

      window.removeEventListener(
        "resize",
        handleLayoutChange
      );

      window.removeEventListener(
        "load",
        handleLayoutChange
      );
    };
  }, [
    refreshSections,
    updateActiveSection,
  ]);

  useMotionValueEvent(
    scrollY,
    "change",
    updateActiveSection
  );

  return activeSection;
}
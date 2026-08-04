"use client";

import { useEffect, useState } from "react";

export default function useActiveSection() {
  const [activeSection, setActiveSection] =
    useState("hero");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id], main[id], footer[id]");

    function handleScroll() {
      let current = "hero";

      sections.forEach((section) => {
        const htmlSection = section as HTMLElement;

        const top = htmlSection.offsetTop - 150;
        const height = htmlSection.offsetHeight;

        if (
          window.scrollY >= top &&
          window.scrollY < top + height
        ) {
          current = htmlSection.id;
        }
      });

      setActiveSection(current);
    }

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  return activeSection;
}
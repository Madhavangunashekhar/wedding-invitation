"use client";

import { useEffect, useState } from "react";

export default function useNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  const [isVisible, setIsVisible] = useState(true);

  const [isMobileMenuOpen, setIsMobileMenuOpen] =
    useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    function handleScroll() {
      const currentScrollY = window.scrollY;

      // Navbar background
      setIsScrolled(currentScrollY > 50);

      // Hide while scrolling down
      if (currentScrollY > lastScrollY && currentScrollY > 120) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      lastScrollY = currentScrollY;
    }

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  // Close mobile menu on desktop resize
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    }

    window.addEventListener(
      "resize",
      handleResize
    );

    return () =>
      window.removeEventListener(
        "resize",
        handleResize
      );
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow =
      isMobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return {
    isScrolled,

    isVisible,

    isMobileMenuOpen,

    openMobileMenu: () =>
      setIsMobileMenuOpen(true),

    closeMobileMenu: () =>
      setIsMobileMenuOpen(false),
  };
}
"use client";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import Logo from "./Logo";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import MobileMenuButton from "./MobileMenuButton";
import useNavbar from "./useNavbar";
import useActiveSection from "./useActiveSection";

const luxuryEase = [
  0.22,
  1,
  0.36,
  1,
] as const;

export default function Navbar() {
  const reduceMotion =
    useReducedMotion();

  const activeSection =
    useActiveSection();

  const {
    isScrolled,
    isVisible,
    isMobileMenuOpen,
    openMobileMenu,
    closeMobileMenu,
  } = useNavbar();

  const showNavbar =
    isVisible ||
    isMobileMenuOpen;

  return (
    <>
      <motion.header
        initial={
          reduceMotion
            ? false
            : {
                y: -100,
                opacity: 0,
              }
        }
        animate={{
          y: showNavbar ? 0 : -110,
          opacity: 1,
        }}
        transition={
          reduceMotion
            ? {
                duration: 0,
              }
            : {
                type: "spring",
                stiffness: 260,
                damping: 30,
                mass: 0.75,
              }
        }
        className={`
          fixed
          left-0
          right-0
          top-0
          z-50
          transition-[background-color,border-color,box-shadow]
          duration-500
          ease-out
          ${
            isScrolled
              ? `
                border-b
                border-[rgba(212,175,55,0.12)]
                bg-white/70
                shadow-[0_8px_30px_rgba(0,0,0,0.055)]
                backdrop-blur-xl
                supports-[backdrop-filter]:bg-white/55
              `
              : `
                border-b
                border-transparent
                bg-transparent
                shadow-none
              `
          }
        `}
      >
        <div
          className="
            page-container
            flex
            h-20
            items-center
            justify-between
          "
        >
          {/* Logo */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: -10,
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: reduceMotion
                ? 0
                : 0.15,
              duration: reduceMotion
                ? 0
                : 0.6,
              ease: luxuryEase,
            }}
          >
            <Logo />
          </motion.div>

          {/* Desktop navigation */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: -10,
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: reduceMotion
                ? 0
                : 0.25,
              duration: reduceMotion
                ? 0
                : 0.6,
              ease: luxuryEase,
            }}
          >
            <DesktopNav
              activeSection={
                activeSection
              }
            />
          </motion.div>

          {/* Mobile menu button */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: -10,
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: reduceMotion
                ? 0
                : 0.35,
              duration: reduceMotion
                ? 0
                : 0.6,
              ease: luxuryEase,
            }}
          >
            <MobileMenuButton
              isOpen={
                isMobileMenuOpen
              }
              onClick={
                isMobileMenuOpen
                  ? closeMobileMenu
                  : openMobileMenu
              }
            />
          </motion.div>
        </div>
      </motion.header>

      <MobileNav
        isOpen={isMobileMenuOpen}
        activeSection={activeSection}
        onClose={closeMobileMenu}
      />
    </>
  );
}
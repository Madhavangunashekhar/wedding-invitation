"use client";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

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
          y:
            showNavbar
              ? 0
              : -110,
          opacity: 1,
        }}
        transition={
          reduceMotion
            ? {
                duration: 0,
              }
            : {
                type:
                  "spring",
                stiffness:
                  260,
                damping:
                  30,
                mass:
                  0.75,
              }
        }
        className={`
          fixed
          left-0
          right-0
          top-0
          z-50
          transition-all
          duration-500
          ease-out

          ${
            isScrolled
              ? `
                  border-b
                  border-[rgba(170,138,75,0.14)]
                  bg-[rgba(250,248,241,0.78)]
                  shadow-[0_10px_35px_rgba(76,65,53,0.07)]
                  backdrop-blur-2xl
                `
              : `
                  border-b
                  border-transparent
                  bg-transparent
                `
          }
        `}
      >
        {/* Soft top background */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-x-0
            top-0
            h-full
            bg-[linear-gradient(to_bottom,rgba(250,248,241,0.10),transparent)]
          "
        />

        <div
          className="
            page-container
            relative
            z-10
            flex
            h-[76px]
            items-center
            justify-end
            sm:h-20

            lg:justify-center
          "
        >
          {/* ==========================================
              Desktop Navigation
          ========================================== */}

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
              delay:
                reduceMotion
                  ? 0
                  : 0.2,
              duration:
                reduceMotion
                  ? 0
                  : 0.6,
              ease:
                luxuryEase,
            }}
          >
            <DesktopNav
              activeSection={
                activeSection
              }
            />
          </motion.div>

          {/* ==========================================
              Mobile Menu Button
          ========================================== */}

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
              delay:
                reduceMotion
                  ? 0
                  : 0.25,
              duration:
                reduceMotion
                  ? 0
                  : 0.6,
              ease:
                luxuryEase,
            }}
            className="
              lg:hidden
            "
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
        isOpen={
          isMobileMenuOpen
        }
        activeSection={
          activeSection
        }
        onClose={
          closeMobileMenu
        }
      />
    </>
  );
}
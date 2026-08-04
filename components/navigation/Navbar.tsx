"use client";

import { motion } from "framer-motion";

import Logo from "./Logo";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import MobileMenuButton from "./MobileMenuButton";
import useNavbar from "./useNavbar";

export default function Navbar() {
  const {
    isScrolled,
    isVisible,
    isMobileMenuOpen,
    openMobileMenu,
    closeMobileMenu,
  } = useNavbar();

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{
          y: isVisible ? 0 : -100,
        }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 30,
        }}
        className={`
          fixed
          top-0
          left-0
          right-0
          z-50
          transition-all
          duration-500
          ease-out
          ${
            isScrolled
              ? `
                border-b
                border-[rgba(212,175,55,0.12)]
                bg-white/65
                supports-[backdrop-filter]:bg-white/50
                backdrop-blur-xl
                shadow-[0_8px_30px_rgba(0,0,0,0.06)]
              `
              : "bg-transparent"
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
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.15,
              duration: 0.6,
            }}
          >
            <Logo />
          </motion.div>

          {/* Desktop Navigation */}

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.25,
              duration: 0.6,
            }}
          >
            <DesktopNav />
          </motion.div>

          {/* Mobile Menu Button */}

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.35,
              duration: 0.6,
            }}
          >
            <MobileMenuButton
              isOpen={isMobileMenuOpen}
              onClick={
                isMobileMenuOpen
                  ? closeMobileMenu
                  : openMobileMenu
              }
            />
          </motion.div>
        </div>
      </motion.header>

      {/* Mobile Navigation */}

      <MobileNav
        isOpen={isMobileMenuOpen}
        onClose={closeMobileMenu}
      />
    </>
  );
}
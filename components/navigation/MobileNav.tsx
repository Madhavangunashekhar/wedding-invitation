"use client";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import { navigationItems } from "@/data/navigation";

interface MobileNavProps {
  isOpen: boolean;
  activeSection: string;
  onClose: () => void;
}

const luxuryEase = [
  0.22,
  1,
  0.36,
  1,
] as const;

export default function MobileNav({
  isOpen,
  activeSection,
  onClose,
}: MobileNavProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: 0.3,
          }}
          onClick={onClose}
          className="
            fixed
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            overflow-hidden
            bg-[rgba(248,245,239,0.90)]
            px-6
            backdrop-blur-2xl
            lg:hidden
          "
        >
          {/* Decorative glow */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              left-1/2
              top-1/2
              h-[420px]
              w-[420px]
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-[var(--color-gold)]
              opacity-[0.05]
              blur-[100px]
            "
          />

          {/* Close button */}

          <motion.button
            type="button"
            aria-label="Close navigation"
            onClick={(event) => {
              event.stopPropagation();
              onClose();
            }}
            initial={{
              opacity: 0,
              rotate: -45,
            }}
            animate={{
              opacity: 1,
              rotate: 0,
            }}
            exit={{
              opacity: 0,
              rotate: 45,
            }}
            transition={{
              duration: 0.4,
              ease: luxuryEase,
            }}
            className="
              absolute
              right-6
              top-6
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              border
              border-[rgba(212,175,55,0.25)]
              bg-white/40
              text-3xl
              font-light
              leading-none
              text-gray-700
              outline-none
              backdrop-blur-md
              transition-colors
              hover:text-[var(--color-gold)]
              focus-visible:ring-2
              focus-visible:ring-[var(--color-gold)]
            "
          >
            ×
          </motion.button>

          <motion.nav
            aria-label="Mobile menu"
            initial={{
              y: 40,
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            exit={{
              y: 40,
              opacity: 0,
            }}
            transition={{
              duration: 0.65,
              ease: luxuryEase,
            }}
            onClick={(event) =>
              event.stopPropagation()
            }
            className="
              relative
              z-10
              flex
              w-full
              max-w-sm
              flex-col
              items-center
              gap-4
            "
          >
            {navigationItems.map(
              (item, index) => {
                const sectionId =
                  item.href.replace(
                    "#",
                    ""
                  );

                const active =
                  activeSection ===
                  sectionId;

                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    aria-current={
                      active
                        ? "page"
                        : undefined
                    }
                    initial={{
                      opacity: 0,
                      y: 24,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: 16,
                    }}
                    transition={{
                      delay:
                        0.08 +
                        index * 0.07,
                      duration: 0.5,
                      ease: luxuryEase,
                    }}
                    className={`
                      relative
                      w-full
                      rounded-full
                      px-6
                      py-4
                      text-center
                      text-xl
                      uppercase
                      tracking-[0.28em]
                      outline-none
                      transition-colors
                      focus-visible:ring-2
                      focus-visible:ring-[var(--color-gold)]
                      ${
                        active
                          ? `
                            text-[var(--color-gold)]
                          `
                          : `
                            text-gray-700
                            hover:text-[var(--color-gold)]
                          `
                      }
                    `}
                  >
                    {active && (
                      <motion.span
                        layoutId="mobile-active-navigation"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 30,
                        }}
                        className="
                          pointer-events-none
                          absolute
                          inset-0
                          -z-10
                          rounded-full
                          border
                          border-[rgba(212,175,55,0.16)]
                          bg-white/45
                          shadow-[0_8px_32px_rgba(212,175,55,0.10)]
                        "
                      />
                    )}

                    <span className="relative z-10">
                      {item.label}
                    </span>
                  </motion.a>
                );
              }
            )}
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
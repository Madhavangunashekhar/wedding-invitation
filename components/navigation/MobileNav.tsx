"use client";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  navigationItems,
} from "@/data/navigation";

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
          data-lenis-prevent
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
            overflow-y-auto
            overscroll-contain
            bg-[rgba(247,243,232,0.94)]
            px-6
            backdrop-blur-2xl
            lg:hidden
          "
        >
          {/* ==========================================
              Botanical Ambient Background
          ========================================== */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-0
            "
          >
            <div
              className="
                absolute
                -left-32
                -top-32
                h-[360px]
                w-[360px]
                rounded-full
                bg-[rgba(166,173,136,0.18)]
                blur-[110px]
              "
            />

            <div
              className="
                absolute
                -bottom-28
                -right-28
                h-[380px]
                w-[380px]
                rounded-full
                bg-[rgba(170,138,75,0.10)]
                blur-[120px]
              "
            />

            <div
              className="
                absolute
                left-1/2
                top-1/2
                h-[500px]
                w-[500px]
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                bg-white/20
                blur-[110px]
              "
            />
          </div>

          {/* ==========================================
              Close Button
          ========================================== */}

          <motion.button
            type="button"
            aria-label="Close navigation"
            onClick={(
              event
            ) => {
              event.stopPropagation();
              onClose();
            }}
            initial={{
              opacity: 0,
              rotate: -30,
            }}
            animate={{
              opacity: 1,
              rotate: 0,
            }}
            exit={{
              opacity: 0,
              rotate: 30,
            }}
            transition={{
              duration: 0.4,
              ease:
                luxuryEase,
            }}
            className="
              absolute
              right-6
              top-6
              z-20
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              border
              border-[rgba(170,138,75,0.25)]
              bg-[rgba(250,248,241,0.68)]
              text-3xl
              font-light
              leading-none
              text-[var(--color-brown)]
              outline-none
              shadow-[0_10px_30px_rgba(76,65,53,0.06)]
              backdrop-blur-xl
              transition-all
              duration-300
              hover:border-[var(--color-gold)]
              hover:text-[var(--color-gold-deep)]
              focus-visible:ring-2
              focus-visible:ring-[var(--color-gold)]
            "
          >
            ×
          </motion.button>

          {/* ==========================================
              Monogram
          ========================================== */}

          <div
            aria-hidden="true"
            className="
              absolute
              top-16
              left-1/2
              -translate-x-1/2
              text-[0.7rem]
              font-semibold
              uppercase
              tracking-[0.40em]
              text-[var(--color-gold-deep)]
            "
          >
            P & P
          </div>

          {/* ==========================================
              Navigation
          ========================================== */}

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
              ease:
                luxuryEase,
            }}
            onClick={(
              event
            ) =>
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
              gap-2
            "
          >
            {navigationItems.map(
              (
                item,
                index
              ) => {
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
                    key={
                      item.href
                    }
                    href={
                      item.href
                    }
                    onClick={
                      onClose
                    }
                    aria-current={
                      active
                        ? "page"
                        : undefined
                    }
                    initial={{
                      opacity:
                        0,
                      y: 24,
                    }}
                    animate={{
                      opacity:
                        1,
                      y: 0,
                    }}
                    exit={{
                      opacity:
                        0,
                      y: 16,
                    }}
                    transition={{
                      delay:
                        0.08 +
                        index *
                          0.07,
                      duration:
                        0.5,
                      ease:
                        luxuryEase,
                    }}
                    className={`
                      relative
                      isolate
                      w-full
                      rounded-full
                      px-6
                      py-3.5
                      text-center
                      text-sm
                      font-semibold
                      uppercase
                      tracking-[0.28em]
                      outline-none
                      transition-colors
                      duration-300
                      focus-visible:ring-2
                      focus-visible:ring-[var(--color-gold)]

                      ${
                        active
                          ? `
                              text-[var(--color-gold-deep)]
                            `
                          : `
                              text-[var(--color-brown)]
                              hover:text-[var(--color-gold-deep)]
                            `
                      }
                    `}
                  >
                    {active && (
                      <motion.span
                        layoutId="mobile-active-navigation"
                        transition={{
                          type:
                            "spring",
                          stiffness:
                            340,
                          damping:
                            30,
                        }}
                        className="
                          pointer-events-none
                          absolute
                          inset-0
                          -z-10
                          rounded-full
                          border
                          border-[rgba(170,138,75,0.20)]
                          bg-[rgba(250,248,241,0.60)]
                          shadow-[0_10px_32px_rgba(76,65,53,0.07)]
                          backdrop-blur-md
                        "
                      />
                    )}

                    <span
                      className="
                        relative
                        z-10
                      "
                    >
                      {
                        item.label
                      }
                    </span>
                  </motion.a>
                );
              }
            )}
          </motion.nav>

          {/* Bottom Ornament */}

          <div
            aria-hidden="true"
            className="
              absolute
              bottom-12
              left-1/2
              flex
              -translate-x-1/2
              items-center
              gap-3
            "
          >
            <span
              className="
                h-px
                w-10
                bg-gradient-to-r
                from-transparent
                to-[var(--color-gold)]
              "
            />

            <span
              className="
                h-1.5
                w-1.5
                rotate-45
                border
                border-[var(--color-gold)]
              "
            />

            <span
              className="
                h-px
                w-10
                bg-gradient-to-l
                from-transparent
                to-[var(--color-gold)]
              "
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
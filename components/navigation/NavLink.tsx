"use client";

import {
  motion,
} from "framer-motion";

interface NavLinkProps {
  href: string;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export default function NavLink({
  href,
  label,
  active = false,
  onClick,
}: NavLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-current={
        active
          ? "page"
          : undefined
      }
      className="
        group
        relative
        isolate
        rounded-full
        px-3.5
        py-2.5
        text-[0.66rem]
        font-semibold
        uppercase
        tracking-[0.19em]
        outline-none
        transition-colors
        xl:px-4
        xl:text-[0.7rem]
        focus-visible:ring-2
        focus-visible:ring-[var(--color-gold)]
        focus-visible:ring-offset-2
      "
    >
      {/* Active Background */}

      {active && (
        <motion.span
          layoutId="desktop-active-navigation"
          transition={{
            type:
              "spring",
            stiffness:
              360,
            damping:
              32,
            mass:
              0.7,
          }}
          className="
            pointer-events-none
            absolute
            inset-0
            -z-10
            rounded-full
            border
            border-[rgba(170,138,75,0.20)]
            bg-[rgba(250,248,241,0.68)]
            shadow-[0_8px_26px_rgba(76,65,53,0.07)]
            backdrop-blur-md
          "
        />
      )}

      <span
        className={`
          relative
          z-10
          transition-colors
          duration-300

          ${
            active
              ? `
                  text-[var(--color-gold-deep)]
                `
              : `
                  text-[var(--color-brown)]
                  group-hover:text-[var(--color-gold-deep)]
                `
          }
        `}
      >
        {label}
      </span>

      {/* Underline */}

      <span
        className={`
          absolute
          bottom-[5px]
          left-1/2
          h-px
          -translate-x-1/2
          bg-[var(--color-gold)]
          transition-all
          duration-300

          ${
            active
              ? `
                  w-5
                  opacity-70
                `
              : `
                  w-0
                  opacity-0
                  group-hover:w-5
                  group-hover:opacity-60
                `
          }
        `}
      />
    </a>
  );
}
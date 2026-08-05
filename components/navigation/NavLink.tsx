"use client";

import { motion } from "framer-motion";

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
        active ? "page" : undefined
      }
      className="
        group
        relative
        isolate
        rounded-full
        px-4
        py-2.5
        text-sm
        uppercase
        tracking-[0.22em]
        outline-none
        transition-colors
        focus-visible:ring-2
        focus-visible:ring-[var(--color-gold)]
        focus-visible:ring-offset-2
      "
    >
      {/* Active pill */}

      {active && (
        <motion.span
          layoutId="desktop-active-navigation"
          transition={{
            type: "spring",
            stiffness: 360,
            damping: 32,
            mass: 0.7,
          }}
          className="
            pointer-events-none
            absolute
            inset-0
            -z-10
            rounded-full
            border
            border-[rgba(212,175,55,0.16)]
            bg-[rgba(212,175,55,0.10)]
            shadow-[0_6px_24px_rgba(212,175,55,0.08)]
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
              ? "text-[var(--color-gold)]"
              : `
                text-gray-700
                group-hover:text-[var(--color-gold)]
              `
          }
        `}
      >
        {label}
      </span>

      {/* Hover underline */}

      <span
        className={`
          absolute
          bottom-1
          left-1/2
          h-px
          -translate-x-1/2
          bg-[var(--color-gold)]
          transition-all
          duration-300
          ${
            active
              ? "w-5 opacity-70"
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
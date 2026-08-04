"use client";

import { motion } from "framer-motion";

interface NavLinkProps {
  href: string;
  label: string;
  active?: boolean;
}

export default function NavLink({
  href,
  label,
  active = false,
}: NavLinkProps) {
  return (
    <a
      href={href}
      className="
        relative
        px-4
        py-2
        text-sm
        uppercase
        tracking-[0.25em]
        transition-colors
      "
    >
      {active && (
        <motion.div
          layoutId="active-nav"
          className="
            absolute
            inset-0
            rounded-full
            bg-[rgba(212,175,55,0.12)]
          "
          transition={{
            type: "spring",
            stiffness: 350,
            damping: 30,
          }}
        />
      )}

      <span
        className={`
          relative
          z-10
          transition-colors
          duration-500
          ease-out
          ${
            active
              ? "text-[var(--color-gold)]"
              : "text-gray-700 hover:text-[var(--color-gold)]"
          }
        `}
      >
        {label}
      </span>
    </a>
  );
}
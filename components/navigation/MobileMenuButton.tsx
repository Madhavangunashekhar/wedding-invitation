"use client";

import {
  Menu,
  X,
} from "lucide-react";

interface MobileMenuButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

export default function MobileMenuButton({
  isOpen,
  onClick,
}: MobileMenuButtonProps) {
  return (
    <button
      type="button"
      aria-label={
        isOpen
          ? "Close Menu"
          : "Open Menu"
      }
      onClick={onClick}
      className="
        flex
        h-11
        w-11
        items-center
        justify-center
        rounded-full
        border
        border-[rgba(170,138,75,0.28)]
        bg-[rgba(250,248,241,0.72)]
        text-[var(--color-gold-deep)]
        shadow-[0_8px_25px_rgba(76,65,53,0.06)]
        backdrop-blur-xl
        outline-none
        transition-all
        duration-300
        hover:scale-105
        hover:border-[var(--color-gold)]
        hover:bg-[rgba(250,248,241,0.92)]
        focus-visible:ring-2
        focus-visible:ring-[var(--color-gold)]
        lg:hidden
      "
    >
      {isOpen ? (
        <X
          size={21}
          strokeWidth={1.7}
        />
      ) : (
        <Menu
          size={21}
          strokeWidth={1.7}
        />
      )}
    </button>
  );
}
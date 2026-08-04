"use client";

import { Menu, X } from "lucide-react";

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
        isOpen ? "Close Menu" : "Open Menu"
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
        border-[rgba(212,175,55,0.25)]
        bg-white/70
        text-[var(--color-gold)]
        backdrop-blur-xl
        transition-all
        duration-300
        hover:scale-105
        hover:border-[var(--color-gold)]
        lg:hidden
      "
    >
      {isOpen ? (
        <X size={22} />
      ) : (
        <Menu size={22} />
      )}
    </button>
  );
}
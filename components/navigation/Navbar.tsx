"use client";

import { wedding } from "@/data/wedding";
import NavLink from "./NavLink";

export default function Navbar() {
  return (
    <header
      className="
        fixed
        inset-x-0
        top-0
        z-50
        border-b
        border-white/20
        bg-white/70
        backdrop-blur-xl
      "
    >
      <div className="page-container flex h-20 items-center justify-between">

        {/* Logo */}

        <div
          className="flex items-center gap-3"
          style={{
            fontFamily: "var(--font-display)",
          }}
        >
          <span className="text-2xl text-[var(--color-gold)]">
            {wedding.groom.firstName.charAt(0)}
          </span>

          <span className="text-lg text-[var(--color-gold)]">
            ✝
          </span>

          <span className="text-2xl text-[var(--color-gold)]">
            {wedding.bride.firstName.charAt(0)}
          </span>
        </div>

        {/* Navigation */}

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink href="#hero" label="Home" />
          <NavLink href="#details" label="Wedding" />
          <NavLink href="#timeline" label="Timeline" />
          <NavLink href="#countdown" label="Countdown" />
        </nav>

      </div>
    </header>
  );
}
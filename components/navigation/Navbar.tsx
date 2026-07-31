"use client";

import NavLink from "./NavLink";

export default function Navbar() {
  return (
    <header
      className="
        fixed
        top-0
        left-0
        right-0
        z-50
        border-b
        border-white/20
        bg-white/60
        backdrop-blur-xl
      "
    >
      <div className="page-container flex h-20 items-center justify-between">
        <div
          className="text-2xl"
          style={{
            fontFamily: "var(--font-script)",
          }}
        >
          P ❤ P
        </div>

        <nav className="hidden gap-8 md:flex">
          <NavLink href="#hero" label="Home" />
          <NavLink href="#details" label="Details" />
          <NavLink href="#timeline" label="Timeline" />
          <NavLink href="#venue" label="Venue" />
          <NavLink href="#contact" label="Contact" />
        </nav>
      </div>
    </header>
  );
}
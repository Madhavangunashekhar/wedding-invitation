"use client";

import NavLink from "./NavLink";

import useActiveSection from "./useActiveSection";

import { navigationItems } from "@/data/navigation";

export default function DesktopNav() {
  const activeSection =
    useActiveSection();

  return (
    <nav
      className="
        hidden
        items-center
        gap-10
        lg:flex
      "
    >
      {navigationItems.map((item) => (
        <NavLink
          key={item.href}
          href={item.href}
          label={item.label}
          active={
            activeSection ===
            item.href.replace("#", "")
          }
        />
      ))}
    </nav>
  );
}
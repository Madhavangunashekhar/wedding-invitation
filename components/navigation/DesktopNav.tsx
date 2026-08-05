"use client";

import { LayoutGroup } from "framer-motion";

import { navigationItems } from "@/data/navigation";

import NavLink from "./NavLink";

interface DesktopNavProps {
  activeSection: string;
}

export default function DesktopNav({
  activeSection,
}: DesktopNavProps) {
  return (
    <LayoutGroup id="desktop-navigation">
      <nav
        aria-label="Primary navigation"
        className="
          hidden
          items-center
          gap-1
          lg:flex
          xl:gap-2
        "
      >
        {navigationItems.map((item) => {
          const sectionId =
            item.href.replace("#", "");

          return (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              active={
                activeSection ===
                sectionId
              }
            />
          );
        })}
      </nav>
    </LayoutGroup>
  );
}
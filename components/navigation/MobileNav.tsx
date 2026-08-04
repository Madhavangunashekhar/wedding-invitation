"use client";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import { navigationItems } from "@/data/navigation";
import useActiveSection from "./useActiveSection";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({
  isOpen,
  onClose,
}: MobileNavProps) {
  const activeSection =
    useActiveSection();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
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
          className="
            fixed
            inset-0
            z-[100]
            flex
            items-center
            justify-center
            bg-[rgba(248,245,239,0.85)]
            backdrop-blur-2xl
            lg:hidden
          "
        >
          <motion.nav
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
              duration: 0.55,
              ease:"easeOut"
            }}
            className="
              flex
              flex-col
              items-center
              gap-10
            "
          >
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`
                  text-2xl
                  uppercase
                  tracking-[0.3em]
                  transition-colors
                  duration-300
                  ${
                    activeSection ===
                    item.href.replace("#", "")
                      ? "text-[var(--color-gold)]"
                      : "text-gray-700 hover:text-[var(--color-gold)]"
                  }
                `}
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
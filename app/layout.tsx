import type { Metadata } from "next";

import "lenis/dist/lenis.css";
import "./globals.css";

import SmoothScroll from "@/components/providers/SmoothScroll";
import MotionProvider from "@/components/providers/MotionProvider";

import ScrollProgress from "@/components/effects/ScrollProgress";
import ScrollRestoration from "@/components/effects/ScrollRestoration";
import BackToTop from "@/components/effects/BackToTop";

import {
  playfair,
  poppins,
  cinzel,
  greatVibes,
  cormorant,
} from "@/lib/fonts";

export const metadata: Metadata = {
  title:
    "Pooja & Prasanna | Wedding Invitation",

  description:
    "Wedding invitation of Pooja M and Prasanna Kumar S on September 4, 2026.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`
          ${playfair.variable}
          ${poppins.variable}
          ${cinzel.variable}
          ${greatVibes.variable}
          ${cormorant.variable}
          antialiased
        `}
      >
        <MotionProvider>
          <SmoothScroll>
            <ScrollRestoration />

            <ScrollProgress />

            <BackToTop />

            {children}
          </SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
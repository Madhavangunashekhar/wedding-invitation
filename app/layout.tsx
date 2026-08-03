import type { Metadata } from "next";
import LenisProvider from "@/lib/lenis";
import "./globals.css";

import {
  playfair,
  poppins,
  cinzel,
  greatVibes,
  cormorant,
} from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Wedding Invitation",
  description: "Luxury Christian Wedding Invitation",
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
  <LenisProvider />

  {children}
</body>
    </html>
  );
}
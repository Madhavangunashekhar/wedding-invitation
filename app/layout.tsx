import type {
  Metadata,
  Viewport,
} from "next";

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
  raleway,
  pinyonScript,
} from "@/lib/fonts";

import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: siteConfig.url,

  title: {
    default: siteConfig.title,

    template:
      `%s | ${siteConfig.name}`,
  },

  description:
    siteConfig.description,

  applicationName:
    siteConfig.title,


  appleWebApp: {
    capable: true,

    title:
      siteConfig.shortName,

    statusBarStyle:
      "default",
  },

  keywords: [
    ...siteConfig.keywords,
  ],

  authors: [
    {
      name: siteConfig.name,
    },
  ],

  creator:
    siteConfig.name,

  publisher:
    siteConfig.name,

  category:
    "Wedding Invitation",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",

    locale:
      siteConfig.locale,

    url: "/",

    siteName:
      siteConfig.title,

    title:
      siteConfig.title,

    description:
      siteConfig.description,
  },

  twitter: {
    card: "summary_large_image",

    title:
      siteConfig.title,

    description:
      siteConfig.description,
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,

      "max-image-preview":
        "large",

      "max-snippet": -1,

      "max-video-preview": -1,
    },
  },

  manifest:
    "/manifest.webmanifest",

  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",

  initialScale: 1,

  viewportFit: "cover",

  colorScheme: "light",

  themeColor:
    siteConfig.themeColor,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={siteConfig.language}>
      <body
        className={`
            ${playfair.variable}
            ${poppins.variable}
            ${cinzel.variable}
            ${greatVibes.variable}
            ${cormorant.variable}
            ${raleway.variable}
            ${pinyonScript.variable}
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
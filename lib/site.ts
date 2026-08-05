import { wedding } from "@/data/wedding";

const LOCAL_URL =
  "http://localhost:3000";

function resolveSiteUrl(): URL {
  const configuredUrl =
    process.env.SITE_URL;

  const vercelProductionUrl =
    process.env
      .VERCEL_PROJECT_PRODUCTION_URL;

  const resolvedUrl =
    configuredUrl ??
    (vercelProductionUrl
      ? `https://${vercelProductionUrl}`
      : LOCAL_URL);

  try {
    return new URL(resolvedUrl);
  } catch {
    return new URL(LOCAL_URL);
  }
}

const coupleName =
  `${wedding.bride.firstName} & ${wedding.groom.firstName}`;

export const siteConfig = {
  name: coupleName,

  shortName:
    `${wedding.bride.firstName} & ${wedding.groom.firstName}`,

  title:
    `${coupleName} | Wedding Invitation`,

  description:
    "Join Pooja M. and Prasanna Kumar S. as they celebrate their wedding on September 4, 2026, in KGF, Karnataka.",

  url: resolveSiteUrl(),

  locale: "en_IN",

  language: "en",

  themeColor: "#f5efe6",

  backgroundColor: "#fffaf3",

  keywords: [
    "Pooja and Prasanna wedding",
    "Pooja M wedding",
    "Prasanna Kumar S wedding",
    "wedding invitation",
    "Christian wedding invitation",
    "KGF wedding",
    "Karnataka wedding",
    "September 2026 wedding",
  ],
} as const;
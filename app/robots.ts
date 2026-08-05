import type {
  MetadataRoute,
} from "next";

import { siteConfig } from "@/lib/site";

export default function robots():
  MetadataRoute.Robots {
  const siteUrl =
    siteConfig.url.origin;

  return {
    rules: {
      userAgent: "*",

      allow: "/",
    },

    sitemap:
      `${siteUrl}/sitemap.xml`,

    host:
      siteUrl,
  };
}
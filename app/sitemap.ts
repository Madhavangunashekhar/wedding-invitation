import type {
  MetadataRoute,
} from "next";

import { siteConfig } from "@/lib/site";

export default function sitemap():
  MetadataRoute.Sitemap {
  return [
    {
      url:
        siteConfig.url.origin,

      changeFrequency:
        "monthly",

      priority: 1,
    },
  ];
}
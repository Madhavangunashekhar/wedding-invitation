import type {
  MetadataRoute,
} from "next";

import { siteConfig } from "@/lib/site";

export default function manifest():
  MetadataRoute.Manifest {
  return {
    id: "/",

    name:
      siteConfig.title,

    short_name:
      siteConfig.shortName,

    description:
      siteConfig.description,

    start_url: "/",

    scope: "/",

    display: "standalone",

    orientation:
      "portrait-primary",

    background_color:
      siteConfig.backgroundColor,

    theme_color:
      siteConfig.themeColor,

    lang:
      siteConfig.language,

    categories: [
      "lifestyle",
      "social",
    ],
  };
}
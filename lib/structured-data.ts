import { wedding } from "@/data/wedding";
import { siteConfig } from "@/lib/site";

import type {
  Person,
  Venue,
} from "@/types/wedding";

function getFullName(
  person: Person
): string {
  return [
    person.firstName,
    person.lastName,
  ]
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

function getAbsoluteUrl(
  path: string
): string {
  return new URL(
    path,
    siteConfig.url
  ).toString();
}

function createPlace(
  venue: Venue
) {
  return {
    "@type": "Place",

    name:
      venue.name,

    address: {
      "@type":
        "PostalAddress",

      streetAddress:
        venue.address,

      addressLocality:
        venue.city,

      addressRegion:
        "Karnataka",

      addressCountry:
        "IN",
    },
  } as const;
}

const groomName =
  getFullName(
    wedding.groom
  );

const brideName =
  getFullName(
    wedding.bride
  );

const homeUrl =
  getAbsoluteUrl("/");

const imageUrl =
  getAbsoluteUrl(
    "/opengraph-image"
  );

const websiteId =
  getAbsoluteUrl(
    "/#website"
  );

const groomId =
  getAbsoluteUrl(
    "/#groom"
  );

const brideId =
  getAbsoluteUrl(
    "/#bride"
  );

const ceremonyId =
  getAbsoluteUrl(
    "/#wedding-ceremony"
  );

const receptionId =
  getAbsoluteUrl(
    "/#wedding-reception"
  );

export const weddingStructuredData = {
  "@context":
    "https://schema.org",

  "@graph": [
    {
      "@type":
        "WebSite",

      "@id":
        websiteId,

      url:
        homeUrl,

      name:
        siteConfig.title,

      alternateName:
        siteConfig.shortName,

      description:
        siteConfig.description,

      inLanguage:
        "en-IN",

      about: [
        {
          "@id":
            ceremonyId,
        },

        {
          "@id":
            receptionId,
        },
      ],
    },

    {
      "@type":
        "Person",

      "@id":
        groomId,

      name:
        groomName,
    },

    {
      "@type":
        "Person",

      "@id":
        brideId,

      name:
        brideName,
    },

    {
      "@type":
        "SocialEvent",

      "@id":
        ceremonyId,

      name:
        `${groomName} and ${brideName} Wedding Ceremony`,

      description:
        `The wedding ceremony of ${groomName} and ${brideName}.`,

      startDate:
        wedding.weddingDate,

      eventStatus:
        "https://schema.org/EventScheduled",

      eventAttendanceMode:
        "https://schema.org/OfflineEventAttendanceMode",

      url:
        homeUrl,

      image:
        imageUrl,

      mainEntityOfPage:
        homeUrl,

      about: [
        {
          "@id":
            groomId,
        },

        {
          "@id":
            brideId,
        },
      ],

      location:
        createPlace(
          wedding.ceremony
        ),
    },

    {
      "@type":
        "SocialEvent",

      "@id":
        receptionId,

      name:
        `${groomName} and ${brideName} Wedding Reception`,

      description:
        `The wedding reception celebrating ${groomName} and ${brideName}.`,

      startDate:
        wedding.receptionDate,

      eventStatus:
        "https://schema.org/EventScheduled",

      eventAttendanceMode:
        "https://schema.org/OfflineEventAttendanceMode",

      url:
        homeUrl,

      image:
        imageUrl,

      mainEntityOfPage:
        homeUrl,

      about: [
        {
          "@id":
            groomId,
        },

        {
          "@id":
            brideId,
        },
      ],

      location:
        createPlace(
          wedding.reception
        ),
    },
  ],
} as const;
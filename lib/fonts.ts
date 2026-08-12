import {
  Playfair_Display,
  Poppins,
  Great_Vibes,
  Cinzel,
  Cormorant_Garamond,
  Raleway,
  Pinyon_Script,
} from "next/font/google";

export const playfair =
  Playfair_Display({
    subsets: ["latin"],
    variable:
      "--font-playfair",
    display: "swap",
  });

export const poppins =
  Poppins({
    subsets: ["latin"],
    variable:
      "--font-poppins",
    display: "swap",
    weight: [
      "300",
      "400",
      "500",
      "600",
      "700",
    ],
  });

export const cinzel =
  Cinzel({
    subsets: ["latin"],
    variable:
      "--font-cinzel",
    display: "swap",
    weight: [
      "400",
      "500",
      "600",
      "700",
    ],
  });

export const greatVibes =
  Great_Vibes({
    subsets: ["latin"],
    variable:
      "--font-script",
    display: "swap",
    weight: "400",
  });

export const cormorant =
  Cormorant_Garamond({
    subsets: ["latin"],
    variable:
      "--font-editorial",
    display: "swap",
    weight: [
      "400",
      "500",
      "600",
      "700",
    ],
  });

export const raleway =
  Raleway({
    subsets: ["latin"],
    variable:
      "--font-raleway",
    display: "swap",
    weight: [
      "400",
      "500",
      "600",
      "700",
    ],
  });

export const pinyonScript =
  Pinyon_Script({
    subsets: ["latin"],
    variable:
      "--font-pinyon",
    display: "swap",
    weight: "400",
  });
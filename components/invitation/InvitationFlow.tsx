"use client";

import { useState } from "react";

import LuxuryLoader from "../loader/LuxuryLoader";
import WelcomeScreen from "./WelcomeScreen";
import Envelope from "./Envelope";
import Hero from "../hero/Hero";

type Stage =
  | "loading"
  | "welcome"
  | "envelope"
  | "hero";

export default function InvitationFlow() {
  const [stage, setStage] =
    useState<Stage>("loading");

  switch (stage) {
    case "loading":
      return (
        <LuxuryLoader
          onComplete={() =>
            setStage("welcome")
          }
        />
      );

    case "welcome":
      return (
        <WelcomeScreen
          onOpen={() =>
            setStage("envelope")
          }
        />
      );

    case "envelope":
      return (
        <Envelope
          onComplete={() =>
            setStage("hero")
          }
        />
      );

    case "hero":
      return <Hero />;

    default:
      return null;
  }
}
"use client";

import { useEffect, useState } from "react";

export type InvitationStage =
  | "loading"
  | "welcome"
  | "hero";

export function useInvitation() {
  const [stage, setStage] =
    useState<InvitationStage>("loading");

  useEffect(() => {
    const timer = setTimeout(() => {
      setStage("welcome");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return {
    stage,
    setStage,
  };
}
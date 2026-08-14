"use client";

import {
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import MusicToggle from "@/components/ui/MusicToggle";
import Hero from "@/components/hero/Hero";

import WelcomeScreen from "@/components/invitation/WelcomeScreen";

import useWeddingMusic from "@/hooks/useWeddingMusic";

type Stage =
  | "welcome"
  | "hero";

export default function InvitationFlow() {
  const [
    stage,
    setStage,
  ] = useState<Stage>(
    "welcome"
  );

  const {
    startMusic,
    isMuted,
    toggleMute,
  } = useWeddingMusic();

  function handleOpenInvitation() {
    /*
     * Starting music here is important.
     *
     * If autoplay was blocked when
     * the page first loaded, this
     * function is being called directly
     * from the guest's wax-seal tap,
     * so the browser should allow audio.
     */
    startMusic();

    setStage("hero");
  }

  return (
    <AnimatePresence
      mode="wait"
      initial={false}
    >
      {stage ===
        "welcome" && (
        <motion.div
          key="welcome"
          initial={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
            scale: 1.035,
            filter:
              "blur(5px)",
          }}
          transition={{
            duration: 0.9,
            ease: [
              0.16,
              1,
              0.3,
              1,
            ],
          }}
        >
          <WelcomeScreen
            onOpen={
              handleOpenInvitation
            }
          />
        </motion.div>
      )}

      {stage ===
        "hero" && (
        <motion.div
          key="hero"
          initial={{
            opacity: 0,
            scale: 1.01,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1,
            ease: [
              0.16,
              1,
              0.3,
              1,
            ],
          }}
        >
          <Hero />
          <MusicToggle
            isMuted={isMuted}
            onToggle={toggleMute}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
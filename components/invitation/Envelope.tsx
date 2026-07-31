"use client";

import { useState } from "react";

import { motion } from "framer-motion";

import WaxSeal from "./WaxSeal";
import InvitationCard from "./InvitationCard";

import styles from "./Envelope.module.css";

interface Props {
  onComplete: () => void;
}

export default function Envelope({
  onComplete,
}: Props) {
  const [opened, setOpened] =
    useState(false);

  function handleOpen() {
    setOpened(true);

    setTimeout(() => {
      onComplete();
    }, 2500);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--background-primary)] px-6">
      <div className={styles.wrapper}>
        <div className={styles.envelope}>
          <motion.div
            className={styles.flap}
            animate={{
              rotateX: opened ? -180 : 0,
            }}
            transition={{
              duration: 1.2,
            }}
          />

          <motion.div
            animate={{
              y: opened ? -180 : 0,
            }}
            transition={{
              delay: .8,
              duration: 1.3,
            }}
          >
            <InvitationCard />
          </motion.div>

          {!opened && (
            <WaxSeal onOpen={handleOpen} />
          )}
        </div>
      </div>
    </main>
  );
}
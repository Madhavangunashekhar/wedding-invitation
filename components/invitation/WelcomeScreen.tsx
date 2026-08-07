"use client";

import { motion } from "framer-motion";

import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { wedding } from "@/data/wedding";

interface Props {
  onOpen: () => void;
}

export default function WelcomeScreen({ onOpen }: Props) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--background-primary)] px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <Card className="max-w-3xl px-14 py-20 text-center">

          <p className="mb-4 uppercase tracking-[0.4rem] text-sm text-gray-500">
            Together With Their Families
          </p>

          <div
            className="mb-8 text-7xl"
            style={{
              fontFamily: "var(--font-script)",
            }}
          >
            {wedding.groom.firstName}
          </div>

          <div className="mb-8 text-2xl text-[var(--color-gold)]">
            &
          </div>

          <div
            className="mb-8 text-7xl"
            style={{
              fontFamily: "var(--font-script)",
            }}
          >
            {wedding.bride.firstName}
          </div>

          <div className="luxury-divider" />

          <p className="mx-auto mb-12 max-w-xl leading-8 text-gray-600">
            Joyfully invite you to celebrate the beginning
            of their forever as they exchange wedding vows
            in the presence of God, family, and friends.
          </p>

          <Button onClick={onOpen}>
            Open Invitation
          </Button>

        </Card>
      </motion.div>
    </main>
  );
}
"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

import Monogram from "@/components/ui/Monogram";
import { wedding } from "@/data/wedding";

import styles from "./LuxuryLoader.module.css";

interface LuxuryLoaderProps {
  onComplete: () => void;
}

export default function LuxuryLoader({
  onComplete,
}: LuxuryLoaderProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.section
      className={styles.loader}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        className={styles.content}
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          delay: 0.4,
          duration: 1,
        }}
      >
        <div className={styles.cross}>✠</div>

        <Monogram />

        <div className={styles.date}>
          {wedding.wedding.date}
        </div>
      </motion.div>
    </motion.section>
  );
}
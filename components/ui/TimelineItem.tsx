"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface TimelineItemProps {
  icon: ReactNode;
  title: string;
  time?: string;
  description?: string;
}

export default function TimelineItem({
  icon,
  title,
  time,
  description,
}: TimelineItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative flex gap-8"
    >
      {/* Left Column */}

      <div className="flex w-16 flex-col items-center">

        <div
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            border-2
            border-[var(--color-gold)]
            bg-white
            text-[var(--color-gold)]
            shadow-lg
          "
        >
          {icon}
        </div>

        <div
          className="
            mt-2
            h-full
            w-px
            bg-[var(--color-gold)]
          "
        />
      </div>

      {/* Right */}

      <div className="pb-16">

        {time && (
          <p className="mb-2 uppercase tracking-[0.25em] text-sm text-gray-500">
            {time}
          </p>
        )}

        <h3 className="text-2xl font-semibold">
          {title}
        </h3>

        {description && (
          <p className="mt-3 max-w-xl leading-8 text-gray-600">
            {description}
          </p>
        )}

      </div>
    </motion.div>
  );
}
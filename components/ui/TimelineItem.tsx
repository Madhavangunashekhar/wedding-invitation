"use client";

import { ReactNode } from "react";

import { TimelineItem as TimelineData } from "@/types/timeline";

interface TimelineItemProps
  extends Omit<TimelineData, "icon"> {
  icon: ReactNode;
}

export default function TimelineItem({
  icon,
  title,
  time,
  description,
}: TimelineItemProps) {
  return (
    <div className="relative flex gap-8">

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

      {/* Right Content */}

      <div className="pb-16">

        {time && (
          <p className="mb-2 text-sm uppercase tracking-[0.25em] text-gray-500">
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

    </div>
  );
}
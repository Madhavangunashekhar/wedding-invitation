"use client";

import FadeUp from "@/components/animations/FadeUp";
import { timeline } from "@/data/timeline";
import TimelineItem from "@/components/ui/TimelineItem";

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="scroll-mt-24 bg-white py-28"
    >
      <div className="page-container max-w-4xl">

        {/* Heading */}

        <FadeUp>
          <div className="mb-24 text-center">

            <p className="uppercase tracking-[0.4em] text-gray-500">
              Wedding Timeline
            </p>

            <h2
              className="mt-6 text-6xl"
              style={{
                fontFamily: "var(--font-script)",
              }}
            >
              Our Special Day
            </h2>

            <div className="luxury-divider" />

          </div>
        </FadeUp>

        {/* Timeline Items */}

        {timeline.map((item, index) => {
          const Icon = item.icon;

          return (
            <FadeUp
              key={item.title}
              delay={0.15 * (index + 1)}
            >
              <TimelineItem
                icon={<Icon size={22} />}
                title={item.title}
                time={item.time}
                description={item.description}
              />
            </FadeUp>
          );
        })}

      </div>
    </section>
  );
}
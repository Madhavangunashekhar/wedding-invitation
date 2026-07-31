"use client";

import {
  Church,
  Cross,
  Heart,
  Users,
  Utensils,
} from "lucide-react";

import TimelineItem from "@/components/ui/TimelineItem";

export default function Timeline() {
  return (
    <section
      id="timeline"
      className="bg-white py-28"
    >
      <div className="page-container max-w-4xl">

        {/* Heading */}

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

        {/* Timeline */}

        <TimelineItem
          icon={<Users size={22} />}
          title="Guests Arrival"
          time="8:30 AM"
          description="Family and friends gather to celebrate this blessed union."
        />

        <TimelineItem
          icon={<Church size={22} />}
          title="Wedding Ceremony"
          time="9:00 AM"
          description="Traditional Christian wedding ceremony at CSI St. Andrew's Church."
        />

        <TimelineItem
          icon={<Cross size={22} />}
          title="Prayer & Blessings"
          description="A sacred moment of prayer seeking God's blessings for the newlyweds."
        />

        <TimelineItem
          icon={<Heart size={22} />}
          title="Reception"
          time="12:30 PM"
          description="Celebrate with the couple at Mazad Grand Mahal."
        />

        <TimelineItem
          icon={<Utensils size={22} />}
          title="Lunch & Fellowship"
          description="Join us for lunch and joyful fellowship with family and friends."
        />

      </div>
    </section>
  );
}
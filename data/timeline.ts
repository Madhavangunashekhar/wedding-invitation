import {
  Church,
  Cross,
  Heart,
  Users,
  Utensils,
} from "lucide-react";

import { TimelineItem } from "@/types/timeline";

export const timeline: TimelineItem[] = [
  {
    icon: Users,
    title: "Guests Arrival",
    time: "8:30 AM",
    description:
      "Family and friends gather to celebrate this blessed union.",
  },

  {
    icon: Church,
    title: "Wedding Ceremony",
    time: "9:00 AM",
    description:
      "Traditional Christian wedding ceremony at CSI St. Andrew's Church.",
  },

  {
    icon: Cross,
    title: "Prayer & Blessings",
    description:
      "A sacred moment of prayer seeking God's blessings for the newlyweds.",
  },

  {
    icon: Heart,
    title: "Reception",
    time: "12:30 PM",
    description:
      "Celebrate with the couple at Mazad Grand Mahal.",
  },

  {
    icon: Utensils,
    title: "Lunch & Fellowship",
    description:
      "Join us for lunch and joyful fellowship with family and friends.",
  },
];
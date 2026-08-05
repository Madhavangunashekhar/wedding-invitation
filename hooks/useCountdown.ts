"use client";

import {
  useEffect,
  useState,
} from "react";

import { wedding } from "@/data/wedding";
import {
  getTimeLeft,
  type TimeLeft,
} from "@/lib/countdown";

const EMPTY_TIME: TimeLeft = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
};

export default function useCountdown() {
  const [timeLeft, setTimeLeft] =
    useState<TimeLeft>(EMPTY_TIME);

  useEffect(() => {
    function updateCountdown() {
      setTimeLeft(
        getTimeLeft(wedding.weddingDate)
      );
    }

    updateCountdown();

    const timer = window.setInterval(
      updateCountdown,
      1000
    );

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  return timeLeft;
}
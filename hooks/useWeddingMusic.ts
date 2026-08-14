"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { weddingMusic } from "@/data/music";

const LAST_TRACK_STORAGE_KEY =
  "wedding-last-music-track";

const TARGET_VOLUME = 0.35;
const FADE_DURATION_MS = 2000;
const FADE_STEPS = 20;

function chooseTrackIndex(): number {
  const trackCount =
    weddingMusic.length;

  if (trackCount === 0) {
    return -1;
  }

  if (trackCount === 1) {
    return 0;
  }

  let previousIndex = -1;

  try {
    const savedIndex =
      window.localStorage.getItem(
        LAST_TRACK_STORAGE_KEY
      );

    if (savedIndex !== null) {
      const parsedIndex =
        Number.parseInt(
          savedIndex,
          10
        );

      if (
        Number.isInteger(
          parsedIndex
        ) &&
        parsedIndex >= 0 &&
        parsedIndex <
          trackCount
      ) {
        previousIndex =
          parsedIndex;
      }
    }
  } catch {
    /*
     * localStorage may be unavailable
     * in restricted/private browsers.
     */
  }

  const availableIndexes =
    weddingMusic
      .map((_, index) => index)
      .filter(
        (index) =>
          index !==
          previousIndex
      );

  const randomPosition =
    Math.floor(
      Math.random() *
        availableIndexes.length
    );

  const selectedIndex =
    availableIndexes[
      randomPosition
    ] ?? 0;

  try {
    window.localStorage.setItem(
      LAST_TRACK_STORAGE_KEY,
      String(selectedIndex)
    );
  } catch {
    /*
     * Music still works even if
     * localStorage is unavailable.
     */
  }

  return selectedIndex;
}

export default function useWeddingMusic() {
  const audioRef =
    useRef<HTMLAudioElement | null>(
      null
    );

  const fadeIntervalRef =
    useRef<number | null>(
      null
    );

  const selectedTrackRef =
    useRef<number | null>(
      null
    );

  const [
    isMuted,
    setIsMuted,
  ] = useState(false);

  const clearFade =
    useCallback(() => {
      if (
        fadeIntervalRef.current !==
        null
      ) {
        window.clearInterval(
          fadeIntervalRef.current
        );

        fadeIntervalRef.current =
          null;
      }
    }, []);

  const fadeIn =
    useCallback(
      (
        audio: HTMLAudioElement
      ) => {
        clearFade();

        audio.volume = 0;

        let currentStep = 0;

        const intervalDuration =
          FADE_DURATION_MS /
          FADE_STEPS;

        fadeIntervalRef.current =
          window.setInterval(
            () => {
              currentStep += 1;

              const progress =
                currentStep /
                FADE_STEPS;

              audio.volume =
                Math.min(
                  TARGET_VOLUME,
                  TARGET_VOLUME *
                    progress
                );

              if (
                currentStep >=
                FADE_STEPS
              ) {
                clearFade();

                audio.volume =
                  TARGET_VOLUME;
              }
            },
            intervalDuration
          );
      },
      [clearFade]
    );

  const startMusic =
    useCallback(() => {
      const audio =
        audioRef.current;

      if (!audio) {
        return;
      }

      /*
       * Music is already playing.
       */
      if (!audio.paused) {
        return;
      }

      void audio
        .play()
        .then(() => {
          /*
           * Only fade in when audio
           * is not currently muted.
           */
          if (!audio.muted) {
            fadeIn(audio);
          }
        })
        .catch(() => {
          /*
           * Browser may block playback
           * until a valid user gesture.
           */
        });
    }, [fadeIn]);

  const toggleMute =
    useCallback(() => {
      const audio =
        audioRef.current;

      if (!audio) {
        return;
      }

      const nextMuted =
        !audio.muted;

      audio.muted =
        nextMuted;

      setIsMuted(
        nextMuted
      );

      /*
       * Stop any active fade while
       * muting.
       */
      if (nextMuted) {
        clearFade();

        return;
      }

      /*
       * If music is already playing,
       * restore normal volume.
       */
      if (!audio.paused) {
        audio.volume =
          TARGET_VOLUME;

        return;
      }

      /*
       * If audio somehow became paused,
       * try to resume it when unmuted.
       */
      void audio
        .play()
        .then(() => {
          fadeIn(audio);
        })
        .catch(() => {
          /*
           * Browser may reject playback.
           */
        });
    }, [
      clearFade,
      fadeIn,
    ]);

  useEffect(() => {
    if (
      weddingMusic.length ===
      0
    ) {
      return;
    }

    /*
     * Select only once for this page
     * visit, including React dev-mode
     * effect re-runs.
     */
    if (
      selectedTrackRef.current ===
      null
    ) {
      selectedTrackRef.current =
        chooseTrackIndex();
    }

    const selectedIndex =
      selectedTrackRef.current;

    if (selectedIndex < 0) {
      return;
    }

    const selectedTrack =
      weddingMusic[
        selectedIndex
      ];

    if (!selectedTrack) {
      return;
    }

    const audio =
      new Audio(
        selectedTrack
      );

    audio.preload = "auto";
    audio.loop = true;
    audio.volume = 0;
    audio.muted = false;

    audioRef.current =
      audio;

    setIsMuted(false);

    /*
     * Attempt autoplay when the page
     * initially loads.
     *
     * Most mobile browsers will block
     * audible autoplay. In that case,
     * startMusic() will run from the
     * wax-seal click.
     */
    void audio
      .play()
      .then(() => {
        fadeIn(audio);
      })
      .catch(() => {
        /*
         * Expected when autoplay with
         * sound is not permitted.
         */
      });

    return () => {
      clearFade();

      audio.pause();

      audio.removeAttribute(
        "src"
      );

      audio.load();

      audioRef.current =
        null;
    };
  }, [
    clearFade,
    fadeIn,
  ]);

  return {
    startMusic,
    isMuted,
    toggleMute,
  };
}
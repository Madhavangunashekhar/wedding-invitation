"use client";

import {
  Volume2,
  VolumeX,
} from "lucide-react";

interface MusicToggleProps {
  isMuted: boolean;
  onToggle: () => void;
}

export default function MusicToggle({
  isMuted,
  onToggle,
}: MusicToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={
        isMuted
          ? "Turn music on"
          : "Mute music"
      }
      title={
        isMuted
          ? "Turn music on"
          : "Mute music"
      }
      className="
        fixed
        bottom-[calc(20px+env(safe-area-inset-bottom,0px))]
        right-5
        z-[90]

        flex
        h-11
        w-11
        items-center
        justify-center

        rounded-full

        border
        border-[rgba(170,138,75,0.30)]

        bg-[rgba(250,248,242,0.78)]

        text-[var(--color-gold-deep)]

        shadow-[0_8px_30px_rgba(76,65,53,0.10)]

        backdrop-blur-xl

        transition-all
        duration-300

        hover:border-[var(--color-gold)]
        hover:bg-[rgba(250,248,242,0.95)]

        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[var(--color-gold)]
      "
    >
      {isMuted ? (
        <VolumeX
          size={18}
          strokeWidth={1.6}
        />
      ) : (
        <Volume2
          size={18}
          strokeWidth={1.6}
        />
      )}
    </button>
  );
}
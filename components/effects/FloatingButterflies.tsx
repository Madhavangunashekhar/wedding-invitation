"use client";

import {
  useReducedMotion,
} from "framer-motion";

interface ButterflyProps {
  className: string;
  width: number;
  height: number;
  animationClass: string;
  wingDuration: string;
}

function Butterfly({
  className,
  width,
  height,
  animationClass,
  wingDuration,
}: ButterflyProps) {
  return (
    <div
      className={`
        absolute
        ${className}
        ${animationClass}
        will-change-transform
        drop-shadow-[0_1px_4px_rgba(168,104,32,0.28)]
      `}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 40 28"
        fill="none"
        aria-hidden="true"
      >
        {/* Left wing */}

        <g
          className="butterfly-wing-left"
          style={{
            animationDuration:
              wingDuration,
          }}
        >
          <path
            d="
              M20 13
              C17 7, 9 2, 3 5
              C-1 8, 2 14, 8 16
              C13 18, 18 15, 20 13Z
            "
            fill="#FBE8BC"
            opacity="0.82"
          />

          <path
            d="
              M20 15
              C15 15, 6 18, 5 22
              C4 25, 11 26, 16 23
              C19 21, 20 18, 20 15Z
            "
            fill="#F5D090"
            opacity="0.68"
          />
        </g>

        {/* Right wing */}

        <g
          className="butterfly-wing-right"
          style={{
            animationDuration:
              wingDuration,
          }}
        >
          <path
            d="
              M20 13
              C23 7, 31 2, 37 5
              C41 8, 38 14, 32 16
              C27 18, 22 15, 20 13Z
            "
            fill="#FBE8BC"
            opacity="0.82"
          />

          <path
            d="
              M20 15
              C25 15, 34 18, 35 22
              C36 25, 29 26, 24 23
              C21 21, 20 18, 20 15Z
            "
            fill="#F5D090"
            opacity="0.68"
          />
        </g>

        {/* Body */}

        <ellipse
          cx="20"
          cy="16"
          rx="1.3"
          ry="5.5"
          fill="#A86820"
          opacity="0.72"
        />

        <circle
          cx="20"
          cy="10"
          r="1.4"
          fill="#A86820"
          opacity="0.72"
        />

        {/* Antennae */}

        <path
          d="M19.3 9 C17.5 6,15 3,13 1"
          stroke="#A86820"
          strokeWidth="0.7"
          fill="none"
          opacity="0.5"
        />

        <path
          d="M20.7 9 C22.5 6,25 3,27 1"
          stroke="#A86820"
          strokeWidth="0.7"
          fill="none"
          opacity="0.5"
        />
      </svg>
    </div>
  );
}

export default function FloatingButterflies() {
  const reduceMotion =
    useReducedMotion();

  if (reduceMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute
        inset-0
        z-[6]
        overflow-hidden
      "
    >
      <Butterfly
        className="
          left-[8%]
          top-[18%]
          opacity-[0.78]
        "
        width={17}
        height={12}
        animationClass="butterfly-flight-one"
        wingDuration="0.46s"
      />

      <Butterfly
        className="
          left-[76%]
          top-[15%]
          opacity-[0.82]
        "
        width={20}
        height={14}
        animationClass="butterfly-flight-two"
        wingDuration="0.52s"
      />
    </div>
  );
}
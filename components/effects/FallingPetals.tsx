"use client";

import {
  useReducedMotion,
} from "framer-motion";

const petals = [
  {
    left: "13%",
    width: 9,
    height: 14,
    drift: "7px",
    rotate: "180deg",
    duration: "6.5s",
    delay: "0s",
    color: "#FFFFFF",
  },
  {
    left: "80%",
    width: 12,
    height: 19,
    drift: "-18px",
    rotate: "-157deg",
    duration: "7.2s",
    delay: "0.55s",
    color: "#B8C9A0",
  },
  {
    left: "52%",
    width: 15,
    height: 24,
    drift: "29px",
    rotate: "226deg",
    duration: "7.9s",
    delay: "1.1s",
    color: "#FDF6E3",
  },
  {
    left: "24%",
    width: 18,
    height: 29,
    drift: "-40px",
    rotate: "-111deg",
    duration: "8.6s",
    delay: "1.65s",
    color: "#D4E0C4",
  },
  {
    left: "91%",
    width: 9,
    height: 14,
    drift: "7px",
    rotate: "272deg",
    duration: "9.3s",
    delay: "2.2s",
    color: "#F5EDD0",
  },
  {
    left: "63%",
    width: 12,
    height: 19,
    drift: "-18px",
    rotate: "-65deg",
    duration: "10s",
    delay: "2.75s",
    color: "#FFFFFF",
  },
  {
    left: "35%",
    width: 15,
    height: 24,
    drift: "29px",
    rotate: "318deg",
    duration: "6.5s",
    delay: "3.3s",
    color: "#B8C9A0",
  },
  {
    left: "7%",
    width: 18,
    height: 29,
    drift: "-40px",
    rotate: "-159deg",
    duration: "7.2s",
    delay: "3.85s",
    color: "#FDF6E3",
  },
  {
    left: "74%",
    width: 9,
    height: 14,
    drift: "7px",
    rotate: "224deg",
    duration: "7.9s",
    delay: "4.4s",
    color: "#D4E0C4",
  },
  {
    left: "46%",
    width: 12,
    height: 19,
    drift: "-18px",
    rotate: "-113deg",
    duration: "8.6s",
    delay: "4.95s",
    color: "#F5EDD0",
  },
  {
    left: "18%",
    width: 15,
    height: 24,
    drift: "29px",
    rotate: "270deg",
    duration: "9.3s",
    delay: "5.5s",
    color: "#FFFFFF",
  },
  {
    left: "85%",
    width: 18,
    height: 29,
    drift: "-40px",
    rotate: "-67deg",
    duration: "10s",
    delay: "6.05s",
    color: "#B8C9A0",
  },
];

export default function FallingPetals() {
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
        z-[5]
        overflow-hidden
      "
    >
      {petals.map(
        (
          petal,
          index
        ) => (
          <span
            key={index}
            className="
              botanical-petal
              absolute
              top-[-40px]
              block
              opacity-0
            "
            style={
              {
                left:
                  petal.left,

                width:
                  petal.width,

                height:
                  petal.height,

                "--petal-drift":
                  petal.drift,

                "--petal-rotate":
                  petal.rotate,

                animationDuration:
                  petal.duration,

                animationDelay:
                  petal.delay,
              } as React.CSSProperties
            }
          >
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 20 32"
              fill="none"
            >
              <path
                d="
                  M 10 1
                  C 16 5, 18 13, 15 22
                  C 13 28, 10 32, 10 32
                  C 10 32, 7 28, 5 22
                  C 2 13, 4 5, 10 1
                  Z
                "
                fill={
                  petal.color
                }
                opacity="0.78"
              />

              <path
                d="
                  M 10 3
                  Q 10 15, 10 30
                "
                stroke="rgba(170,138,75,0.14)"
                strokeWidth="0.6"
                fill="none"
              />
            </svg>
          </span>
        )
      )}
    </div>
  );
}
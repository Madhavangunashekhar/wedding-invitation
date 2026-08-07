import { ImageResponse } from "next/og";

import { wedding } from "@/data/wedding";

const colors = {
  background: "#fffaf3",
  backgroundDeep: "#ead8bb",
  gold: "#b38a3e",
  goldSoft: "rgba(179, 138, 62, 0.40)",
  goldLight: "rgba(179, 138, 62, 0.18)",
  brown: "#4d392c",
  white: "rgba(255, 255, 255, 0.58)",
} as const;

export function createWeddingAppIcon(
  iconSize: number
) {
  const groomInitial =
    wedding.groom.firstName
      .charAt(0)
      .toUpperCase();

  const brideInitial =
    wedding.bride.firstName
      .charAt(0)
      .toUpperCase();

  const outerInset =
    Math.round(iconSize * 0.055);

  const innerInset =
    Math.round(iconSize * 0.095);

  const initialFontSize =
    Math.round(iconSize * 0.235);

  const initialGap =
    Math.round(iconSize * 0.055);

  const crossWidth =
    Math.round(iconSize * 0.055);

  const crossHeight =
    Math.round(iconSize * 0.17);

  const crossThickness =
    Math.max(
      2,
      Math.round(iconSize * 0.012)
    );

  const cornerRadius =
    Math.round(iconSize * 0.22);

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          borderRadius: cornerRadius,
          color: colors.brown,
          background:
            `linear-gradient(145deg, ${colors.background} 0%, #f7eddd 48%, ${colors.backgroundDeep} 100%)`,
        }}
      >
        {/* Top-left decorative glow */}

        <div
          style={{
            position: "absolute",
            display: "flex",
            width:
              Math.round(
                iconSize * 0.62
              ),
            height:
              Math.round(
                iconSize * 0.62
              ),
            top:
              Math.round(
                iconSize * -0.31
              ),
            left:
              Math.round(
                iconSize * -0.25
              ),
            borderRadius: 9999,
            background:
              "rgba(179, 138, 62, 0.11)",
          }}
        />

        {/* Bottom-right decorative glow */}

        <div
          style={{
            position: "absolute",
            display: "flex",
            width:
              Math.round(
                iconSize * 0.72
              ),
            height:
              Math.round(
                iconSize * 0.72
              ),
            right:
              Math.round(
                iconSize * -0.31
              ),
            bottom:
              Math.round(
                iconSize * -0.37
              ),
            borderRadius: 9999,
            background:
              "rgba(179, 138, 62, 0.13)",
          }}
        />

        {/* Outer border */}

        <div
          style={{
            position: "absolute",
            display: "flex",
            top: outerInset,
            right: outerInset,
            bottom: outerInset,
            left: outerInset,
            border:
              `${Math.max(
                1,
                Math.round(
                  iconSize * 0.005
                )
              )}px solid ${colors.goldSoft}`,
            borderRadius:
              Math.round(
                iconSize * 0.18
              ),
          }}
        />

        {/* Inner border */}

        <div
          style={{
            position: "absolute",
            display: "flex",
            top: innerInset,
            right: innerInset,
            bottom: innerInset,
            left: innerInset,
            border:
              `${Math.max(
                1,
                Math.round(
                  iconSize * 0.003
                )
              )}px solid ${colors.goldLight}`,
            borderRadius:
              Math.round(
                iconSize * 0.145
              ),
          }}
        />

        {/* Central glass panel */}

        <div
          style={{
            position: "absolute",
            display: "flex",
            width: "66%",
            height: "66%",
            borderRadius: 9999,
            border:
              `${Math.max(
                1,
                Math.round(
                  iconSize * 0.003
                )
              )}px solid ${colors.goldLight}`,
            background:
              colors.white,
          }}
        />

        {/* Groom-first monogram */}

        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: colors.gold,
          }}
        >
          {/* Groom initial */}

          <span
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent:
                "center",
              fontSize:
                initialFontSize,
              fontWeight: 700,
              lineHeight: 1,
            }}
          >
            {groomInitial}
          </span>

          {/* CSS-drawn Christian cross */}

          <span
            style={{
              position: "relative",
              display: "flex",
              width: crossWidth,
              height: crossHeight,
              marginLeft:
                initialGap,
              marginRight:
                initialGap,
              alignItems: "center",
              justifyContent:
                "center",
            }}
          >
            {/* Vertical line */}

            <span
              style={{
                position:
                  "absolute",
                display: "flex",
                width:
                  crossThickness,
                height:
                  crossHeight,
                borderRadius: 9999,
                background:
                  colors.gold,
              }}
            />

            {/* Horizontal line */}

            <span
              style={{
                position:
                  "absolute",
                display: "flex",
                width:
                  crossWidth,
                height:
                  crossThickness,
                top:
                  Math.round(
                    crossHeight * 0.3
                  ),
                borderRadius: 9999,
                background:
                  colors.gold,
              }}
            />
          </span>

          {/* Bride initial */}

          <span
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent:
                "center",
              fontSize:
                initialFontSize,
              fontWeight: 700,
              lineHeight: 1,
            }}
          >
            {brideInitial}
          </span>
        </div>

        {/* Bottom decorative line */}

        <div
          style={{
            position: "absolute",
            display: "flex",
            width: "28%",
            height:
              Math.max(
                1,
                Math.round(
                  iconSize * 0.004
                )
              ),
            bottom: "21%",
            background:
              `linear-gradient(90deg, transparent, ${colors.gold}, transparent)`,
          }}
        />
      </div>
    ),
    {
      width: iconSize,
      height: iconSize,
    }
  );
}
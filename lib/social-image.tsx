import { ImageResponse } from "next/og";

import { wedding } from "@/data/wedding";
import { siteConfig } from "@/lib/site";

export const socialImageSize = {
  width: 1200,
  height: 630,
};

export const socialImageAlt =
  `${siteConfig.name} wedding invitation for September 4, 2026`;

const colors = {
  background: "#fffaf3",
  backgroundMiddle: "#f8f0e4",
  backgroundDeep: "#f1e4cf",
  gold: "#b38a3e",
  goldSoft: "rgba(179, 138, 62, 0.35)",
  goldLight: "rgba(179, 138, 62, 0.16)",
  brown: "#4d392c",
  muted: "#786457",
  translucentWhite:
    "rgba(255, 255, 255, 0.60)",
} as const;

function formatWeddingDate(): string {
  return new Intl.DateTimeFormat(
    "en-IN",
    {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    }
  )
    .format(
      new Date(
        wedding.weddingDate
      )
    )
    .toUpperCase();
}

export function createWeddingSocialImage() {
    const groomName =
        wedding.groom.firstName;

    const brideName =
        wedding.bride.firstName;

    const groomInitial =
        groomName.charAt(0).toUpperCase();

    const brideInitial =
        brideName.charAt(0).toUpperCase();

    const weddingDate =
        formatWeddingDate();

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
          color: colors.brown,
          background:
            `linear-gradient(135deg, ${colors.background} 0%, ${colors.backgroundMiddle} 48%, ${colors.backgroundDeep} 100%)`,
        }}
      >
        {/* Top-left background glow */}

        <div
          style={{
            position: "absolute",
            display: "flex",
            width: 430,
            height: 430,
            top: -220,
            left: -160,
            borderRadius: 9999,
            background:
              "rgba(179, 138, 62, 0.10)",
          }}
        />

        {/* Bottom-right background glow */}

        <div
          style={{
            position: "absolute",
            display: "flex",
            width: 500,
            height: 500,
            right: -220,
            bottom: -290,
            borderRadius: 9999,
            background:
              "rgba(179, 138, 62, 0.11)",
          }}
        />

        {/* Top-right background glow */}

        <div
          style={{
            position: "absolute",
            display: "flex",
            width: 260,
            height: 260,
            top: -130,
            right: 80,
            borderRadius: 9999,
            background:
              "rgba(255, 255, 255, 0.35)",
          }}
        />

        {/* Outer border */}

        <div
          style={{
            position: "absolute",
            display: "flex",
            top: 26,
            right: 26,
            bottom: 26,
            left: 26,
            border:
              `2px solid ${colors.goldSoft}`,
            borderRadius: 28,
          }}
        />

        {/* Inner border */}

        <div
          style={{
            position: "absolute",
            display: "flex",
            top: 42,
            right: 42,
            bottom: 42,
            left: 42,
            border:
              `1px solid ${colors.goldLight}`,
            borderRadius: 20,
          }}
        />

        {/* Top-left decorative ornament */}

        <div
          style={{
            position: "absolute",
            display: "flex",
            width: 110,
            height: 110,
            top: 58,
            left: 58,
            alignItems: "center",
            justifyContent: "center",
            border:
              `1px solid ${colors.goldSoft}`,
            borderRadius: 9999,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 18,
              height: 18,
              border:
                `2px solid ${colors.gold}`,
              transform:
                "rotate(45deg)",
            }}
          />
        </div>

        {/* Bottom-right decorative ornament */}

        <div
          style={{
            position: "absolute",
            display: "flex",
            width: 110,
            height: 110,
            right: 58,
            bottom: 58,
            alignItems: "center",
            justifyContent: "center",
            border:
              `1px solid ${colors.goldSoft}`,
            borderRadius: 9999,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 18,
              height: 18,
              border:
                `2px solid ${colors.gold}`,
              transform:
                "rotate(45deg)",
            }}
          />
        </div>

        {/* Main invitation content */}

        <div
          style={{
            position: "relative",
            display: "flex",
            width: "100%",
            height: "100%",
            boxSizing: "border-box",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding:
              "68px 120px 64px",
          }}
        >
          {/* Dynamic wedding monogram */}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: colors.gold,
              fontSize: 30,
              fontWeight: 600,
              letterSpacing: "0.12em",
            }}
          >
            <span
              style={{
                display: "flex",
              }}
            >
              {groomInitial}
            </span>

            {/* CSS-drawn Christian cross */}

            <span
              style={{
                position: "relative",
                display: "flex",
                width: 22,
                height: 30,
                margin:
                  "0 18px 0 14px",
                alignItems: "center",
                justifyContent:
                  "center",
              }}
            >
              <span
                style={{
                  position:
                    "absolute",
                  display: "flex",
                  width: 3,
                  height: 30,
                  borderRadius: 9999,
                  background:
                    colors.gold,
                }}
              />

              <span
                style={{
                  position:
                    "absolute",
                  display: "flex",
                  width: 20,
                  height: 3,
                  top: 9,
                  borderRadius: 9999,
                  background:
                    colors.gold,
                }}
              />
            </span>

            <span
              style={{
                display: "flex",
              }}
            >
              {brideInitial}
            </span>
          </div>

          {/* Invitation label */}

          <div
            style={{
              display: "flex",
              marginTop: 22,
              color: colors.muted,
              fontSize: 19,
              fontWeight: 500,
              letterSpacing: "0.36em",
              textTransform:
                "uppercase",
            }}
          >
            Wedding Invitation
          </div>

          {/* Couple names */}

          <div
            style={{
              display: "flex",
              marginTop: 32,
              alignItems: "center",
              justifyContent:
                "center",
              lineHeight: 1,
            }}
          >
            <span
              style={{
                display: "flex",
                color: colors.brown,
                fontSize: 88,
                fontWeight: 600,
                letterSpacing:
                  "-0.035em",
              }}
            >
              {groomName}
            </span>

            <span
              style={{
                display: "flex",
                margin:
                  "6px 30px 0",
                color: colors.gold,
                fontSize: 48,
                fontWeight: 400,
              }}
            >
              &amp;
            </span>

            <span
              style={{
                display: "flex",
                color: colors.brown,
                fontSize: 88,
                fontWeight: 600,
                letterSpacing:
                  "-0.035em",
              }}
            >
              {brideName}
            </span>
          </div>

          {/* Gold divider */}

          <div
            style={{
              display: "flex",
              width: 430,
              height: 1,
              marginTop: 36,
              background:
                `linear-gradient(90deg, transparent, ${colors.gold}, transparent)`,
            }}
          />

          {/* Wedding date */}

          <div
            style={{
              display: "flex",
              marginTop: 27,
              color: colors.brown,
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: "0.14em",
            }}
          >
            {weddingDate}
          </div>

          {/* Ceremony location */}

          <div
            style={{
              display: "flex",
              marginTop: 18,
              alignItems: "center",
              justifyContent:
                "center",
              color: colors.muted,
              fontSize: 20,
              letterSpacing: "0.06em",
            }}
          >
            <span
              style={{
                display: "flex",
              }}
            >
              {wedding.ceremony.name}
            </span>

            {/* CSS-drawn separator dot */}

            <span
              style={{
                display: "flex",
                width: 6,
                height: 6,
                margin: "0 16px",
                borderRadius: 9999,
                background:
                  colors.gold,
              }}
            />

            <span
              style={{
                display: "flex",
              }}
            >
              {wedding.ceremony.city}
              , Karnataka
            </span>
          </div>

          {/* Ceremony time badge */}

          <div
            style={{
              display: "flex",
              marginTop: 28,
              padding: "12px 28px",
              alignItems: "center",
              justifyContent:
                "center",
              border:
                `1px solid ${colors.goldSoft}`,
              borderRadius: 9999,
              color: colors.brown,
              background:
                colors.translucentWhite,
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: "0.14em",
            }}
          >
            <span
              style={{
                display: "flex",
              }}
            >
              CEREMONY
            </span>

            <span
              style={{
                display: "flex",
                width: 5,
                height: 5,
                margin: "0 14px",
                borderRadius: 9999,
                background:
                  colors.gold,
              }}
            />

            <span
              style={{
                display: "flex",
              }}
            >
              {wedding.ceremony.time}
            </span>
          </div>
        </div>
      </div>
    ),
    socialImageSize
  );
}
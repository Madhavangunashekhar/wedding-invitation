"use client";

import {
  Church,
  Clock3,
  Heart,
  MapPin,
  Navigation,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import FadeUp from "@/components/animations/FadeUp";

import {
  wedding,
} from "@/data/wedding";

interface VenueCardProps {
  type: "ceremony" | "reception";
  title: string;
  venueName: string;
  address: string;
  city: string;
  time: string;
}

function VenueCard({
  type,
  title,
  venueName,
  address,
  city,
  time,
}: VenueCardProps) {
  const reduceMotion =
    useReducedMotion();

  const fullAddress =
    `${venueName}, ${address}, ${city}, Karnataka`;

  const encodedAddress =
    encodeURIComponent(
      fullAddress
    );

  const mapEmbedUrl =
    `https://www.google.com/maps?q=${encodedAddress}&output=embed`;

  const googleMapsUrl =
    `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;

  const Icon =
    type === "ceremony"
      ? Church
      : Heart;

  return (
    <motion.article
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -5,
            }
      }
      transition={{
        duration: 0.3,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-[32px]
        border
        border-[rgba(170,138,75,0.20)]
        bg-[rgba(252,250,243,0.78)]
        shadow-[0_24px_75px_rgba(76,65,53,0.08)]
        backdrop-blur-xl
        transition-all
        duration-500
        hover:border-[rgba(170,138,75,0.34)]
        hover:shadow-[0_30px_90px_rgba(86,96,67,0.13)]
      "
    >
      {/* ==========================================
          Ambient Decoration
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-24
          -top-24
          h-64
          w-64
          rounded-full
          bg-[rgba(166,173,136,0.12)]
          blur-[90px]
          transition-all
          duration-700
          group-hover:bg-[rgba(166,173,136,0.18)]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -bottom-24
          -left-20
          h-56
          w-56
          rounded-full
          bg-[rgba(170,138,75,0.08)]
          blur-[80px]
        "
      />

      {/* ==========================================
          Venue Information
      ========================================== */}

      <div
        className="
          relative
          z-10
          px-6
          pb-7
          pt-8
          text-center
          sm:px-8
          sm:pb-9
          sm:pt-10
        "
      >
        {/* Icon */}

        <div
          className="
            mx-auto
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-full
            border
            border-[rgba(170,138,75,0.25)]
            bg-[rgba(247,243,232,0.80)]
            text-[var(--color-gold)]
            shadow-[0_12px_35px_rgba(170,138,75,0.11)]
          "
        >
          <Icon
            size={28}
            strokeWidth={1.5}
          />
        </div>

        {/* Venue Type */}

        <p
          className="
            mt-6
            text-[0.64rem]
            font-semibold
            uppercase
            tracking-[0.32em]
            text-[var(--color-olive)]
          "
        >
          {title}
        </p>

        {/* Venue Name */}

        <h3
          className="
            mx-auto
            mt-3
            max-w-md
            text-2xl
            font-medium
            leading-snug
            text-[var(--color-brown)]
            sm:text-3xl
          "
          style={{
            fontFamily:
              "var(--font-heading)",
          }}
        >
          {venueName}
        </h3>

        {/* Divider */}

        <div
          className="
            mx-auto
            my-6
            h-px
            w-14
            bg-[rgba(170,138,75,0.35)]
          "
        />

        {/* Address */}

        <div
          className="
            flex
            items-start
            justify-center
            gap-3
          "
        >
          <MapPin
            size={18}
            strokeWidth={1.6}
            className="
              mt-1
              shrink-0
              text-[var(--color-gold)]
            "
          />

          <p
            className="
              max-w-sm
              text-sm
              leading-6
              text-[var(--text-secondary)]
              sm:text-base
            "
          >
            {address},
            <br />
            {city}, Karnataka
          </p>
        </div>

        {/* Time */}

        <div
          className="
            mt-4
            flex
            items-center
            justify-center
            gap-3
          "
        >
          <Clock3
            size={18}
            strokeWidth={1.6}
            className="
              text-[var(--color-gold)]
            "
          />

          <p
            className="
              text-sm
              font-semibold
              tracking-[0.08em]
              text-[var(--color-brown)]
              sm:text-base
            "
          >
            {time}
          </p>
        </div>
      </div>

      {/* ==========================================
          Google Map
      ========================================== */}

      <div
        className="
          relative
          mx-4
          mb-4
          overflow-hidden
          rounded-[24px]
          border
          border-[rgba(170,138,75,0.16)]
          bg-[var(--background-secondary)]
          sm:mx-5
          sm:mb-5
        "
      >
        <iframe
          src={mapEmbedUrl}
          title={`${venueName} map`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="
            h-[300px]
            w-full
            border-0
            sm:h-[340px]
          "
        />
      </div>

      {/* ==========================================
          Google Maps Button
      ========================================== */}

      <div
        className="
          relative
          z-10
          flex
          justify-center
          px-6
          pb-8
          pt-3
          sm:pb-10
        "
      >
        <motion.a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={
            reduceMotion
              ? undefined
              : {
                  y: -3,
                  scale: 1.02,
                }
          }
          whileTap={{
            scale:
              reduceMotion
                ? 1
                : 0.97,
          }}
          className="
            inline-flex
            items-center
            justify-center
            gap-3
            rounded-full
            border
            border-[rgba(170,138,75,0.42)]
            bg-[rgba(250,248,241,0.76)]
            px-6
            py-3.5
            text-[0.65rem]
            font-semibold
            uppercase
            tracking-[0.22em]
            text-[var(--color-gold-deep)]
            shadow-[0_12px_35px_rgba(76,65,53,0.07)]
            backdrop-blur-xl
            transition-all
            duration-300
            hover:border-[var(--color-gold)]
            hover:bg-[rgba(250,248,241,0.94)]
            sm:text-[0.7rem]
          "
        >
          <Navigation
            size={16}
            strokeWidth={1.7}
          />

          Open in Google Maps
        </motion.a>
      </div>
    </motion.article>
  );
}

export default function Venue() {
  return (
    <section
      id="venue"
      className="
        relative
        scroll-mt-24
        overflow-hidden
        bg-[var(--gradient-pearl)]
        py-24
        sm:py-28
        lg:py-32
      "
    >
      {/* ==========================================
          Botanical Background
      ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
        "
      >
        {/* Sage */}

        <div
          className="
            absolute
            -left-40
            top-[10%]
            h-[500px]
            w-[500px]
            rounded-full
            bg-[rgba(166,173,136,0.13)]
            blur-[145px]
          "
        />

        {/* Champagne */}

        <div
          className="
            absolute
            -right-40
            top-[42%]
            h-[520px]
            w-[520px]
            rounded-full
            bg-[rgba(170,138,75,0.08)]
            blur-[155px]
          "
        />

        {/* Bottom Sage */}

        <div
          className="
            absolute
            -bottom-48
            left-[30%]
            h-[540px]
            w-[540px]
            rounded-full
            bg-[rgba(133,141,105,0.09)]
            blur-[160px]
          "
        />
      </div>

      <div
        className="
          page-container
          relative
          z-10
        "
      >
        {/* ==========================================
            Heading
        ========================================== */}

        <FadeUp>
          <div
            className="
              mx-auto
              max-w-3xl
              text-center
            "
          >
            {/* Location Icon */}

            <div
              className="
                mx-auto
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-full
                border
                border-[rgba(170,138,75,0.28)]
                bg-[rgba(250,248,241,0.72)]
                text-[var(--color-gold)]
                shadow-[0_12px_35px_rgba(170,138,75,0.09)]
              "
            >
              <MapPin
                size={24}
                strokeWidth={1.5}
              />
            </div>

            <p
              className="
                mt-7
                text-[0.68rem]
                font-medium
                uppercase
                tracking-[0.40em]
                text-[var(--color-olive-deep)]
                sm:text-xs
                sm:tracking-[0.50em]
              "
            >
              Wedding Venue
            </p>

            <h2
              className="
                mt-6
                text-5xl
                leading-tight
                text-[var(--color-brown)]
                sm:text-6xl
                md:text-7xl
              "
              style={{
                fontFamily:
                  "var(--font-script)",
              }}
            >
              Join Us
            </h2>

            <p
              className="
                mx-auto
                mt-6
                max-w-xl
                text-sm
                leading-7
                text-[var(--text-secondary)]
                sm:text-base
              "
            >
              Join us at these
              beautiful locations
              as we celebrate our
              wedding day together.
            </p>

            {/* Divider */}

            <div
              className="
                mx-auto
                mt-8
                flex
                items-center
                justify-center
                gap-4
              "
            >
              <span
                className="
                  h-px
                  w-16
                  bg-gradient-to-r
                  from-transparent
                  to-[var(--color-gold)]
                  sm:w-24
                "
              />

              <span
                className="
                  h-1.5
                  w-1.5
                  rotate-45
                  border
                  border-[var(--color-gold)]
                "
              />

              <span
                className="
                  h-px
                  w-16
                  bg-gradient-to-l
                  from-transparent
                  to-[var(--color-gold)]
                  sm:w-24
                "
              />
            </div>
          </div>
        </FadeUp>

        {/* ==========================================
            Venue Cards
        ========================================== */}

        <div
          className="
            mx-auto
            mt-16
            grid
            max-w-6xl
            gap-8
            lg:mt-20
            lg:grid-cols-2
          "
        >
          <FadeUp
            delay={0.15}
          >
            <VenueCard
              type="ceremony"
              title="Wedding Ceremony"
              venueName={
                wedding
                  .ceremony
                  .name
              }
              address={
                wedding
                  .ceremony
                  .address
              }
              city={
                wedding
                  .ceremony
                  .city
              }
              time={
                wedding
                  .ceremony
                  .time
              }
            />
          </FadeUp>

          <FadeUp
            delay={0.3}
          >
            <VenueCard
              type="reception"
              title="Wedding Reception"
              venueName={
                wedding
                  .reception
                  .name
              }
              address={
                wedding
                  .reception
                  .address
              }
              city={
                wedding
                  .reception
                  .city
              }
              time={
                wedding
                  .reception
                  .time
              }
            />
          </FadeUp>
        </div>

        {/* ==========================================
            Closing Message
        ========================================== */}

        <FadeUp
          delay={0.5}
        >
          <div
            className="
              mx-auto
              mt-16
              max-w-2xl
              text-center
              sm:mt-20
            "
          >
            {/* Cross */}

            <div
              aria-hidden="true"
              className="
                relative
                mx-auto
                flex
                h-8
                w-6
                items-center
                justify-center
              "
            >
              <span
                className="
                  absolute
                  h-8
                  w-[1.5px]
                  rounded-full
                  bg-[var(--color-gold)]
                "
              />

              <span
                className="
                  absolute
                  top-[9px]
                  h-[1.5px]
                  w-5
                  rounded-full
                  bg-[var(--color-gold)]
                "
              />
            </div>

            <p
              className="
                mt-6
                text-lg
                italic
                leading-8
                text-[var(--color-brown)]
                sm:text-xl
              "
              style={{
                fontFamily:
                  "var(--font-editorial)",
              }}
            >
              Your presence
              will make our
              celebration even
              more special.
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
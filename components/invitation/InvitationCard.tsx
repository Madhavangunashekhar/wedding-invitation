import { wedding } from "@/data/wedding";

export default function InvitationCard() {
  return (
    <div
      className="
      absolute
      left-1/2
      top-12
      w-[88%]
      max-w-xl
      -translate-x-1/2
      rounded-3xl
      bg-white
      p-12
      text-center
      shadow-2xl
      "
    >
      <p className="mb-4 tracking-[0.35em] uppercase text-sm">
        Wedding Invitation
      </p>

      <h2
        className="mb-4 text-5xl"
        style={{ fontFamily: "var(--font-script)" }}
      >
        {wedding.bride.firstName}
      </h2>

      <p className="text-xl">&</p>

      <h2
        className="mt-4 text-5xl"
        style={{ fontFamily: "var(--font-script)" }}
      >
        {wedding.groom.firstName}
      </h2>

      <p className="mt-10">
        September 4, 2026
      </p>
    </div>
  );
}
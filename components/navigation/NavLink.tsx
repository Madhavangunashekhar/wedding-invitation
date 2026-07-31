"use client";

interface NavLinkProps {
  href: string;
  label: string;
}

export default function NavLink({
  href,
  label,
}: NavLinkProps) {
  return (
    <a
      href={href}
      className="
        relative
        px-3
        py-2
        text-sm
        uppercase
        tracking-[0.25em]
        text-gray-700
        transition
        duration-300
        hover:text-[var(--color-gold)]
      "
    >
      {label}
    </a>
  );
}
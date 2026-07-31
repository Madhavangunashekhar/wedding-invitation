import { ReactNode } from "react";
import clsx from "clsx";

interface InfoCardProps {
  children: ReactNode;
  className?: string;
}

export default function InfoCard({
  children,
  className,
}: InfoCardProps) {
  return (
    <div
      className={clsx(
        `
        luxury-card
        p-8
        md:p-10
        transition-all
        duration-500
        hover:-translate-y-1
        hover:shadow-2xl
        `,
        className
      )}
    >
      {children}
    </div>
  );
}
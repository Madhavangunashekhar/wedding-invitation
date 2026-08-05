import type {
  ButtonHTMLAttributes,
} from "react";

import { cn } from "@/utils/cn";

type IconButtonProps =
  ButtonHTMLAttributes<HTMLButtonElement>;

export default function IconButton({
  className,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      {...props}
      className={cn(
        `
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-full
          bg-white
          shadow-lg
        `,
        className
      )}
    />
  );
}
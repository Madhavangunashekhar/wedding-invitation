import { ButtonHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {}

export default function IconButton({
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        "flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg",
        className
      )}
    />
  );
}
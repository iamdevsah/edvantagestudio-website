import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "mint";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide",
        variant === "default" &&
          "border border-accent/20 bg-accent/10 text-primary",
        variant === "outline" &&
          "border border-gray-200 bg-white/60 text-muted backdrop-blur-sm",
        variant === "mint" &&
          "border border-mint/40 bg-mint/20 text-primary",
        className
      )}
      {...props}
    />
  );
}

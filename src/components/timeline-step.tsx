"use client";

import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export interface TimelineStepProps {
  step: number;
  title: string;
  description: string;
  icon: LucideIcon;
  className?: string;
  variant?: "default" | "compact";
}

export function TimelineStep({
  step,
  title,
  description,
  icon: Icon,
  className,
  variant = "default",
}: TimelineStepProps) {
  if (variant === "compact") {
    return (
      <article
        className={cn(
          "group relative flex gap-3 overflow-hidden rounded-2xl border border-white/80 bg-white/85 p-3.5 shadow-sm shadow-primary/5 backdrop-blur-xl transition-all duration-300 ease-out",
          "hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-md hover:shadow-primary/10",
          className,
        )}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-white/90 to-transparent" />

        <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gray-100/80 bg-gradient-to-br from-white to-gray-50/80 shadow-sm transition-colors duration-300 group-hover:border-primary/15 group-hover:from-primary/5 group-hover:to-accent/5">
          <Icon className="h-4 w-4 text-primary transition-colors duration-300 group-hover:text-accent" />
        </div>

        <div className="relative min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold leading-snug tracking-tight text-foreground">
              {title}
            </h3>
            <span className="shrink-0 text-[10px] font-semibold tracking-widest text-muted/70">
              {String(step).padStart(2, "0")}
            </span>
          </div>
          <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-muted">
            {description}
          </p>
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-3xl border border-white/80 bg-white/80 p-5 shadow-sm shadow-primary/5 backdrop-blur-xl transition-all duration-300 ease-out sm:p-6",
        "hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/10",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white to-transparent" />
      <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-accent/5 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gray-100/80 bg-gradient-to-br from-white to-gray-50/80 shadow-sm transition-colors duration-300 group-hover:border-primary/15 group-hover:from-primary/5 group-hover:to-accent/5">
            <Icon className="h-5 w-5 text-primary transition-colors duration-300 group-hover:text-accent" />
          </div>
          <span className="text-xs font-semibold tracking-widest text-muted/80">
            {String(step).padStart(2, "0")}
          </span>
        </div>

        <h3 className="mt-4 text-lg font-semibold tracking-tight text-foreground">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
      </div>
    </article>
  );
}

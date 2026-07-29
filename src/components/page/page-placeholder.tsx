"use client";

import { fadeUpInView } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export interface PagePlaceholderProps {
  title?: string;
  description?: string;
  className?: string;
}

export function PagePlaceholder({
  title = "Content Coming Soon",
  description = "This section is part of the Edvantage marketing site architecture. Detailed content will be added in a future phase.",
  className,
}: PagePlaceholderProps) {
  return (
    <section className={cn("bg-background py-12 sm:py-16", className)}>
      <motion.div
        {...fadeUpInView(0.1)}
        className="mx-auto max-w-[1280px] px-4 sm:px-6"
      >
        <div className="rounded-3xl border border-dashed border-gray-200/80 bg-surface/50 px-6 py-16 text-center sm:px-10 sm:py-20">
          <div className="mx-auto mb-6 h-1 w-12 rounded-full bg-gradient-to-r from-primary to-accent" />
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        </div>
      </motion.div>
    </section>
  );
}

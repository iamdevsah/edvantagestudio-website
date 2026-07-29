"use client";

import type { Program } from "@/content/programs";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface ProgramListingCardProps {
  program: Program;
  className?: string;
}

export function ProgramListingCard({ program, className }: ProgramListingCardProps) {
  return (
    <Link
      href={`/programs/${program.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-gray-100/80 bg-white/85 p-6 shadow-sm shadow-primary/[0.04] backdrop-blur-xl transition-all duration-300 ease-out sm:p-7",
        "hover:-translate-y-1.5 hover:border-primary/15 hover:shadow-lg hover:shadow-primary/10",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.02] via-white to-accent/[0.04]" />

      <div className="relative flex flex-1 flex-col">
        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          {program.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {program.heroDescription}
        </p>

        <ul className="mt-4 space-y-2">
          {program.benefits.slice(0, 2).map((benefit) => (
            <li
              key={benefit}
              className="flex items-start gap-2 text-xs leading-relaxed text-muted"
            >
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {benefit}
            </li>
          ))}
        </ul>

        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-primary transition-colors duration-300 group-hover:text-accent">
          Learn More
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

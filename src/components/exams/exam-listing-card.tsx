"use client";

import type { Exam } from "@/content/exams";
import { formatDestinationSlugs } from "@/lib/content-utils";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface ExamListingCardProps {
  exam: Exam;
  className?: string;
}

export function ExamListingCard({ exam, className }: ExamListingCardProps) {
  const destinations = formatDestinationSlugs(exam.acceptedDestinations);

  return (
    <Link
      href={`/exams/${exam.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-gray-100/80 bg-white p-6 shadow-sm shadow-primary/5 transition-all duration-300 ease-out sm:p-7",
        "hover:-translate-y-1.5 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/10",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-white to-accent/[0.05] opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/5 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex flex-1 flex-col">
        <h3 className="text-xl font-semibold tracking-tight text-foreground">
          {exam.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {exam.cardDescription}
        </p>

        <div className="mt-5">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted/80">
            Accepted Destinations
          </p>
          <p className="mt-1.5 text-sm font-medium text-foreground/85">
            {destinations}
          </p>
        </div>

        <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-medium text-primary transition-colors duration-300 group-hover:text-accent">
          Explore
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

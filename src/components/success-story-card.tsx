"use client";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

function AvatarPlaceholder({
  initials,
  className,
}: {
  initials: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-primary to-accent font-semibold text-white shadow-md shadow-primary/15",
        className,
      )}
    >
      {initials}
    </div>
  );
}

interface FeaturedStoryProps {
  name: string;
  country: string;
  exam: string;
  result: string;
  story: string;
  tags: string[];
}

export function FeaturedStoryCard({
  name,
  country,
  exam,
  result,
  story,
  tags,
}: FeaturedStoryProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-gray-100/80 bg-white/85 p-7 shadow-sm shadow-primary/[0.04] backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-primary/15 hover:shadow-lg hover:shadow-primary/10 sm:p-8 lg:p-10">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-white/70 to-accent/[0.05]" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/[0.05] blur-3xl transition-opacity duration-300 opacity-60 group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/95 to-transparent" />

      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
        <AvatarPlaceholder
          initials={initials}
          className="h-16 w-16 text-lg sm:h-20 sm:w-20 sm:text-xl"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {name}
            </h3>
            <span className="text-sm text-muted">{country}</span>
          </div>

          <div className="mt-4 flex flex-wrap gap-4 sm:gap-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">
                Exam
              </p>
              <p className="mt-0.5 text-sm font-medium text-foreground">
                {exam}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">
                Result
              </p>
              <p className="mt-0.5 text-sm font-semibold text-primary">
                {result}
              </p>
            </div>
          </div>
        </div>
      </div>

      <blockquote className="relative mt-8 border-l-2 border-accent/30 pl-5">
        <p className="text-base leading-relaxed text-foreground/90 sm:text-lg">
          &ldquo;{story}&rdquo;
        </p>
      </blockquote>

      <div className="relative mt-8 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge key={tag} variant="outline">
            {tag}
          </Badge>
        ))}
      </div>

      <div className="relative mt-8">
        <Link
          href="/#success-stories"
          className={cn(buttonVariants({ variant: "secondary" }))}
        >
          Read Success Story
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}

export interface CompactStoryProps {
  name: string;
  country: string;
  exam: string;
  result: string;
  quote: string;
}

export function CompactStoryCard({
  name,
  country,
  exam,
  result,
  quote,
}: CompactStoryProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-gray-100/80 bg-white/85 p-5 shadow-sm shadow-primary/[0.04] backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-primary/15 hover:shadow-lg hover:shadow-primary/10 sm:p-6">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.02] via-white/80 to-accent/[0.04]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/95 to-transparent" />

      <div className="relative flex items-start gap-4">
        <AvatarPlaceholder initials={initials} className="h-11 w-11 text-xs" />

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <h4 className="font-semibold tracking-tight text-foreground">
                {name}
              </h4>
              <p className="text-xs text-muted">{country}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">
                {exam}
              </p>
              <p className="text-sm font-semibold text-primary">{result}</p>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-muted">
            &ldquo;{quote}&rdquo;
          </p>
        </div>
      </div>
    </article>
  );
}

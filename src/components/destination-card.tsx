"use client";

import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface DestinationCardProps {
  country: string;
  tags: string[];
  exams: string[];
  href?: string;
  accent: {
    gradient: string;
    glow: string;
    border: string;
    tag: string;
    illustration: string;
  };
  illustration: ReactNode;
}

export function DestinationCard({
  country,
  tags,
  exams,
  href = "#",
  accent,
  illustration,
}: DestinationCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-gray-100/80 bg-white p-5 shadow-sm shadow-primary/5 transition-all duration-300 ease-out sm:p-6",
        "hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/10",
        accent.border,
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2",
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-60 transition-opacity duration-300 group-hover:opacity-100",
          accent.gradient,
        )}
      />
      <div
        className={cn(
          "pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full blur-3xl transition-all duration-300 opacity-0 group-hover:opacity-100",
          accent.glow,
        )}
      />

      <div className="pointer-events-none absolute right-4 top-4 opacity-40 transition-opacity duration-300 group-hover:opacity-70">
        {illustration}
      </div>

      <div className="relative flex flex-1 flex-col">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-xl border border-white/80 bg-white/70 shadow-sm backdrop-blur-sm",
            )}
          >
            <MapPin className="h-3.5 w-3.5 text-primary/70" />
          </div>
          <h3 className="text-lg font-semibold tracking-tight text-foreground">
            {country}
          </h3>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[10px] font-medium leading-none backdrop-blur-sm",
                accent.tag,
              )}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted/80">
            Popular Exams
          </p>
          <p className="mt-1.5 text-sm font-medium text-foreground/90">
            {exams.join(" · ")}
          </p>
        </div>

        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-primary transition-colors duration-300 group-hover:text-accent">
          Learn More
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

function CanadaIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 64"
      fill="none"
      className={cn("h-16 w-20", className)}
      aria-hidden
    >
      <path
        d="M8 48 L24 20 L32 36 L40 12 L48 36 L56 24 L72 48"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="40" cy="12" r="2" fill="currentColor" />
      <path
        d="M4 52 H76"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

function AustraliaIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 64"
      fill="none"
      className={cn("h-16 w-20", className)}
      aria-hidden
    >
      <path
        d="M56 16 A16 16 0 1 1 40 32"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M8 48 Q24 40 40 44 T72 48"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M4 52 H76"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  );
}

function UsIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 64"
      fill="none"
      className={cn("h-16 w-20", className)}
      aria-hidden
    >
      <rect
        x="8"
        y="12"
        width="64"
        height="40"
        rx="4"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.5"
      />
      <path
        d="M8 22 H72 M8 32 H72 M8 42 H72"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.35"
      />
      <circle cx="20" cy="20" r="1.5" fill="currentColor" opacity="0.6" />
      <circle cx="28" cy="20" r="1.5" fill="currentColor" opacity="0.4" />
      <circle cx="36" cy="20" r="1.5" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

function UkIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 64"
      fill="none"
      className={cn("h-16 w-20", className)}
      aria-hidden
    >
      <path
        d="M40 8 L48 28 L68 28 L52 40 L58 58 L40 46 L22 58 L28 40 L12 28 L32 28 Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
        opacity="0.45"
      />
      <path
        d="M40 14 V50 M22 32 H58"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.3"
      />
    </svg>
  );
}

function NzIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 64"
      fill="none"
      className={cn("h-16 w-20", className)}
      aria-hidden
    >
      <path
        d="M48 8 Q56 24 44 40 Q36 52 28 56 Q40 44 52 28 Q60 16 48 8"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="20" cy="18" r="1.2" fill="currentColor" opacity="0.5" />
      <circle cx="26" cy="14" r="1" fill="currentColor" opacity="0.35" />
      <circle cx="16" cy="24" r="0.8" fill="currentColor" opacity="0.4" />
      <path
        d="M4 52 H76"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}

export const destinationIllustrations = {
  Canada: CanadaIllustration,
  Australia: AustraliaIllustration,
  "United States": UsIllustration,
  "United Kingdom": UkIllustration,
  "New Zealand": NzIllustration,
};

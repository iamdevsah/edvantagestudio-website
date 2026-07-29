"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BentoCardProps {
  title: string;
  description: string;
  visual: ReactNode;
  className?: string;
}

export function BentoCard({
  title,
  description,
  visual,
  className,
}: BentoCardProps) {
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-gray-100/80 bg-white/80 p-6 shadow-sm shadow-primary/[0.04] backdrop-blur-xl transition-all duration-300 ease-out sm:p-7",
        "hover:-translate-y-1.5 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/10",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-white/60 to-accent/[0.05] opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/[0.06] blur-3xl transition-opacity duration-300 opacity-0 group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/95 to-transparent" />

      <div className="relative mb-6 flex min-h-[140px] flex-1 items-center justify-center sm:min-h-[160px]">
        {visual}
      </div>

      <div className="relative mt-auto">
        <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
      </div>
    </article>
  );
}

export function StudyPlanVisual() {
  const steps = ["Assess", "Plan", "Practice", "Target"];
  return (
    <div className="w-full max-w-sm px-2">
      <div className="rounded-2xl border border-gray-100/80 bg-white/70 p-4 shadow-sm backdrop-blur-sm">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-muted">
            Your Roadmap
          </span>
          <span className="rounded-full bg-mint/30 px-2 py-0.5 text-[10px] font-medium text-primary">
            Week 6
          </span>
        </div>
        <div className="relative flex items-center justify-between">
          <div className="absolute left-3 right-3 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-primary/20 via-accent/50 to-accent/30" />
          {steps.map((step, i) => (
            <div key={step} className="relative flex flex-col items-center gap-1.5">
              <div
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-[9px] font-bold shadow-sm transition-transform duration-300 group-hover:scale-110",
                  i < 3
                    ? "bg-gradient-to-br from-primary to-accent text-white"
                    : "bg-white text-primary ring-2 ring-accent/30",
                )}
              >
                {i + 1}
              </div>
              <span className="text-[9px] font-medium text-muted">{step}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 rounded-lg bg-gray-50/80 px-2.5 py-1.5">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-100">
              <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-primary to-accent" />
            </div>
            <span className="text-[10px] font-semibold text-primary">68%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AnalyticsVisual() {
  const bars = [40, 55, 48, 62, 58, 72, 68, 82];
  return (
    <div className="flex w-full max-w-lg flex-col gap-3 px-2 sm:flex-row sm:items-center sm:gap-6">
      <div className="flex-1 rounded-2xl border border-gray-100/80 bg-white/70 p-4 shadow-sm backdrop-blur-sm">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">
              Mock Score Trend
            </p>
            <p className="mt-1 text-2xl font-semibold text-foreground">Band 7.5</p>
          </div>
          <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-semibold text-accent">
            +12%
          </span>
        </div>
        <div className="flex h-16 items-end gap-1">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm bg-gradient-to-t from-primary/20 to-accent/40 transition-all duration-300 group-hover:from-primary/30 group-hover:to-accent/60"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
      <div className="flex gap-2 sm:flex-col">
        {[
          { label: "Reading", value: "8.0" },
          { label: "Writing", value: "7.0" },
          { label: "Speaking", value: "7.5" },
        ].map((item) => (
          <div
            key={item.label}
            className="flex-1 rounded-xl border border-gray-100/80 bg-white/60 px-3 py-2 text-center backdrop-blur-sm sm:text-left"
          >
            <p className="text-[9px] text-muted">{item.label}</p>
            <p className="text-sm font-semibold text-foreground">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function InstructorsVisual() {
  const mentors = ["SK", "AM", "RJ"];
  return (
    <div className="flex flex-col items-center gap-4">
      <span className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
        Live Session
      </span>
      <div className="flex -space-x-3">
        {mentors.map((initials, i) => (
          <div
            key={initials}
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-full border-2 border-white text-xs font-semibold text-white shadow-md transition-transform duration-300 group-hover:-translate-y-1",
              i === 0 && "bg-gradient-to-br from-primary to-primary/80",
              i === 1 && "bg-gradient-to-br from-accent to-accent/80 group-hover:delay-75",
              i === 2 && "bg-gradient-to-br from-primary/80 to-accent group-hover:delay-150",
            )}
          >
            {initials}
          </div>
        ))}
      </div>
      <p className="text-[10px] text-muted">3 expert mentors available</p>
    </div>
  );
}

export function FlexibleLearningVisual() {
  return (
    <div className="flex items-end gap-3 sm:gap-4">
      <div className="flex h-20 w-28 flex-col items-center justify-end rounded-xl border border-gray-100/80 bg-white/70 p-2 shadow-sm backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1">
        <div className="mb-1 h-12 w-full rounded-md bg-gradient-to-b from-gray-100 to-gray-50" />
        <div className="h-1 w-8 rounded-full bg-gray-200" />
      </div>
      <div className="flex h-16 w-14 flex-col items-center justify-end rounded-lg border border-gray-100/80 bg-white/70 p-1.5 shadow-sm backdrop-blur-sm transition-transform duration-300 delay-75 group-hover:-translate-y-1.5">
        <div className="mb-1 h-10 w-full rounded-md bg-gradient-to-b from-gray-100 to-gray-50" />
        <div className="h-0.5 w-4 rounded-full bg-gray-200" />
      </div>
      <div className="flex h-14 w-10 flex-col items-center justify-end rounded-md border border-gray-100/80 bg-white/70 p-1 shadow-sm backdrop-blur-sm transition-transform duration-300 delay-150 group-hover:-translate-y-2">
        <div className="mb-1 h-8 w-full rounded bg-gradient-to-b from-gray-100 to-gray-50" />
        <div className="h-0.5 w-3 rounded-full bg-gray-200" />
      </div>
    </div>
  );
}

export function SupportVisual() {
  return (
    <div className="relative w-full max-w-[220px] space-y-2.5">
      <div className="relative ml-0 rounded-2xl rounded-bl-md border border-gray-100/80 bg-white/80 px-3 py-2 shadow-sm backdrop-blur-sm">
        <p className="text-[11px] text-muted">How can I improve my writing score?</p>
      </div>
      <div className="relative ml-6 rounded-2xl rounded-br-md border border-primary/10 bg-primary/[0.04] px-3 py-2 shadow-sm">
        <p className="text-[11px] text-foreground/80">
          Let&apos;s review your latest essay together.
        </p>
        <span className="absolute -right-1 -top-1 flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/40 opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-accent" />
        </span>
      </div>
    </div>
  );
}

export function ProgressVisual() {
  return (
    <div className="flex items-center gap-6">
      <div className="relative flex h-24 w-24 items-center justify-center">
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 96 96">
          <circle
            cx="48"
            cy="48"
            r="40"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            className="text-gray-100"
          />
          <circle
            cx="48"
            cy="48"
            r="40"
            fill="none"
            stroke="url(#progressGradient)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 40}`}
            strokeDashoffset={`${2 * Math.PI * 40 * (1 - 0.78)}`}
            className="transition-all duration-500 group-hover:stroke-[7]"
          />
          <defs>
            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2D0975" />
              <stop offset="100%" stopColor="#6C63FF" />
            </linearGradient>
          </defs>
        </svg>
        <div className="text-center">
          <p className="text-xl font-semibold text-foreground">78%</p>
          <p className="text-[9px] text-muted">Complete</p>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {["Module 4 Done", "Mock Test Passed"].map((badge) => (
          <span
            key={badge}
            className="rounded-full border border-mint/40 bg-mint/20 px-2.5 py-1 text-[10px] font-medium text-primary"
          >
            {badge}
          </span>
        ))}
      </div>
    </div>
  );
}

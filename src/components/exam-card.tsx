"use client";

import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface ExamCardProps {
  title: string;
  subtitle: string;
  badge: string;
  icon: LucideIcon;
  href?: string;
  featured?: boolean;
}

export function ExamCard({
  title,
  subtitle,
  badge,
  icon: Icon,
  href = "#",
  featured = false,
}: ExamCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-gray-100/80 bg-white p-6 shadow-sm shadow-primary/5 transition-all duration-300 ease-out",
        "hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:ring-offset-2"
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white via-white/80 to-transparent" />
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/5 blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-60" />

      <div className="relative flex items-start justify-between gap-4">
        <div
          className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gray-100/80 bg-gradient-to-br from-white to-gray-50/80 shadow-sm transition-colors duration-300",
            "group-hover:border-primary/15 group-hover:from-primary/5 group-hover:to-accent/5"
          )}
        >
          <Icon className="h-5 w-5 text-primary transition-colors duration-300 group-hover:text-accent" />
        </div>
        <Badge variant={featured ? "default" : "outline"}>{badge}</Badge>
      </div>

      <div className="relative mt-6 flex flex-1 flex-col">
        <h3 className="text-xl font-semibold tracking-tight text-foreground">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{subtitle}</p>

        <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-medium text-primary transition-colors duration-300 group-hover:text-accent">
          Explore
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

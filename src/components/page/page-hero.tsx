"use client";

import { Badge } from "@/components/ui/badge";
import { fadeUpInView } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";

export interface PageHeroProps {
  badge: string;
  title: string;
  description: string;
  breadcrumbs?: { label: string; href: string }[];
  align?: "center" | "left";
  children?: ReactNode;
  className?: string;
}

export function PageHero({
  badge,
  title,
  description,
  breadcrumbs,
  align = "left",
  children,
  className,
}: PageHeroProps) {
  const centered = align === "center";

  return (
    <section
      className={cn(
        "relative overflow-hidden bg-background pt-8 pb-14 sm:pt-10 sm:pb-16 lg:pb-20",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(108,99,255,0.1)_0%,transparent_70%)]" />
        <div className="absolute -bottom-32 -left-32 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(183,217,215,0.28)_0%,transparent_70%)]" />
      </div>

      <div
        className={cn(
          "relative mx-auto max-w-[1280px] px-4 sm:px-6",
          centered && "text-center",
        )}
      >
        {breadcrumbs && breadcrumbs.length > 0 && (
          <motion.nav
            {...fadeUpInView(0)}
            aria-label="Breadcrumb"
            className={cn(
              "mb-6 flex flex-wrap items-center gap-2 text-sm text-muted",
              centered && "justify-center",
            )}
          >
            {breadcrumbs.map((crumb, index) => (
              <span key={crumb.href} className="flex items-center gap-2">
                {index > 0 && <span aria-hidden>/</span>}
                <Link
                  href={crumb.href}
                  className="transition-colors hover:text-foreground"
                >
                  {crumb.label}
                </Link>
              </span>
            ))}
          </motion.nav>
        )}

        <motion.div
          {...fadeUpInView(breadcrumbs ? 0.06 : 0)}
          className={cn("max-w-3xl", centered && "mx-auto")}
        >
          <Badge variant="outline" className="text-[0.65rem] uppercase tracking-[0.2em]">
            {badge}
          </Badge>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.1]">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}

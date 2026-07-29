"use client";

import type { Destination, DestinationHeroStat } from "@/content/destinations";
import type { DestinationSlug } from "@/content/destinations";
import { destinationVisualConfig } from "@/components/destinations/landing/destination-visual-config";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { destinationIllustrations } from "@/components/destination-card";
import { fadeUpInView } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface DestinationLandingHeroProps {
  destination: Destination & { landing: NonNullable<Destination["landing"]> };
}

function HeroTagsVisual({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-gray-100/80 bg-white/80 px-3 py-1.5 text-xs font-medium text-foreground shadow-sm backdrop-blur-sm"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function HeroStatsVisual({ stats }: { stats: DestinationHeroStat[] }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-gray-100/80 bg-surface/80 p-4"
        >
          <p className="text-[10px] font-semibold uppercase tracking-widest text-muted">
            {stat.label}
          </p>
          <p className="mt-1 text-sm font-medium text-foreground">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}

export function DestinationLandingHero({ destination }: DestinationLandingHeroProps) {
  const { landing } = destination;
  const visualType = landing.heroVisual?.type ?? "tags";
  const config = destinationVisualConfig[destination.slug as DestinationSlug];
  const tags = landing.heroVisual?.tags ?? config?.tags ?? [];
  const Illustration =
    destinationIllustrations[
      destination.country as keyof typeof destinationIllustrations
    ];
  const showVisual = visualType !== "none";

  return (
    <section className="relative overflow-hidden bg-background pb-14 pt-8 sm:pb-16 sm:pt-10 lg:pb-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(108,99,255,0.12)_0%,transparent_70%)]" />
        <div className="absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(183,217,215,0.28)_0%,transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6">
        <motion.nav
          {...fadeUpInView(0)}
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted"
        >
          <Link href="/destinations" className="transition-colors hover:text-foreground">
            Destinations
          </Link>
          <span aria-hidden>/</span>
          <span className="text-foreground">{destination.country}</span>
        </motion.nav>

        <div
          className={cn(
            "grid items-center gap-12",
            showVisual && "lg:grid-cols-2 lg:gap-16",
          )}
        >
          <motion.div
            {...fadeUpInView(0.06)}
            className={cn("max-w-xl", !showVisual && "mx-auto text-center")}
          >
            <Badge variant="outline" className="text-[0.65rem] uppercase tracking-[0.2em]">
              Study in {destination.country}
            </Badge>
            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.1]">
              {destination.heroTitle}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {destination.heroDescription}
            </p>
            <div
              className={cn(
                "mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4",
                !showVisual && "sm:justify-center",
              )}
            >
              <Link
                href={landing.heroCta.primaryHref}
                className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
              >
                {landing.heroCta.primaryLabel}
              </Link>
              <Link
                href={landing.heroCta.secondaryHref}
                className={cn(
                  buttonVariants({ variant: "secondary", size: "lg" }),
                  "w-full sm:w-auto",
                )}
              >
                {landing.heroCta.secondaryLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {showVisual && (
            <motion.div {...fadeUpInView(0.12)} className="relative">
              <div className="rounded-3xl border border-gray-100/80 bg-white/70 p-6 shadow-sm backdrop-blur-xl sm:p-8">
                {Illustration && (
                  <div className="mb-6 flex justify-end opacity-60">
                    <Illustration className={config?.accent.illustration} />
                  </div>
                )}
                {visualType === "stats" && landing.heroVisual?.stats?.length ? (
                  <HeroStatsVisual stats={landing.heroVisual.stats} />
                ) : (
                  <HeroTagsVisual tags={tags} />
                )}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

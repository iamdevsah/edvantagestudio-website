import { destinationMap } from "@/content/destinations";
import type { DestinationSlug } from "@/content/destinations";

export function formatDestinationSlugs(slugs: string[]): string {
  return slugs
    .map((slug) => destinationMap[slug as DestinationSlug]?.country ?? slug)
    .join(", ");
}

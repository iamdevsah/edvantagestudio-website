import type { Destination, DestinationSlug } from "./types";
import {
  australia,
  canada,
  newZealand,
  unitedKingdom,
  unitedStates,
} from "./data";

export type {
  Destination,
  DestinationAdmissionHighlight,
  DestinationHeroStat,
  DestinationHeroVisual,
  DestinationHeroVisualType,
  DestinationJourneyStep,
  DestinationLandingContent,
  DestinationSlug,
  DestinationUniversity,
} from "./types";
export { hasDestinationLanding } from "./types";
export { destinationsListing } from "./listing";
export {
  australia,
  canada,
  newZealand,
  unitedKingdom,
  unitedStates,
} from "./data";

export const destinations: Destination[] = [
  canada,
  australia,
  unitedStates,
  unitedKingdom,
  newZealand,
];

export const destinationMap: Record<DestinationSlug, Destination> = {
  canada,
  australia,
  "united-states": unitedStates,
  "united-kingdom": unitedKingdom,
  "new-zealand": newZealand,
};

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinationMap[slug as DestinationSlug];
}

export function getAllDestinationSlugs(): DestinationSlug[] {
  return destinations.map((d) => d.slug as DestinationSlug);
}

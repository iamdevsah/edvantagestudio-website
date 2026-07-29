import type { ListingPageContent } from "../shared/types";
import { defaultCta } from "../shared/defaults";

export const destinationsListing: ListingPageContent = {
  slug: "destinations",
  heroTitle: "Your Future Starts With the Right Destination.",
  heroDescription:
    "Explore examination requirements and preparation pathways for leading study abroad and immigration destinations worldwide.",
  metaTitle: "Destinations",
  metaDescription:
    "Prepare for the examinations required by Canada, Australia, the United States, the United Kingdom, New Zealand, and more.",
  overview:
    "Each destination has unique examination and language requirements. Find the right preparation path for your global ambitions.",
  cta: {
    ...defaultCta,
  },
};

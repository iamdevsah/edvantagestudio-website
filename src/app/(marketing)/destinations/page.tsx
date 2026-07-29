import { MarketingPage } from "@/components/layout/marketing-page";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Destinations",
  "Prepare for the examinations required by leading study abroad and immigration destinations worldwide.",
  { path: "/destinations" },
);

export default function DestinationsPage() {
  return (
    <MarketingPage
      seo={{
        path: "/destinations",
        title: "Destinations",
        description:
          "Prepare for the examinations required by leading study abroad and immigration destinations worldwide.",
      }}
      hero={{
        badge: "DESTINATIONS",
        title: "Your Future Starts With the Right Destination.",
        description:
          "Explore examination requirements and preparation pathways for Canada, Australia, the United States, the United Kingdom, New Zealand, and more.",
        align: "center",
      }}
      placeholder={{
        title: "Destination Guides",
        description:
          "Country-specific exam requirements and preparation guidance will be expanded here.",
      }}
    />
  );
}

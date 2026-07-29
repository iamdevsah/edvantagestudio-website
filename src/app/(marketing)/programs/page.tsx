import { MarketingPage } from "@/components/layout/marketing-page";
import { ProgramsPageView } from "@/components/programs/programs-page-view";
import { programs, programsListing } from "@/content/programs";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  programsListing.metaTitle,
  programsListing.metaDescription,
  { path: "/programs" },
);

export default function ProgramsPage() {
  return (
    <MarketingPage
      seo={{
        path: "/programs",
        title: programsListing.metaTitle,
        description: programsListing.metaDescription,
      }}
      hero={{
        badge: "PROGRAMS",
        title: programsListing.heroTitle,
        description: programsListing.heroDescription,
        align: "center",
      }}
      cta={programsListing.cta}
    >
      <ProgramsPageView listing={programsListing} programs={programs} />
    </MarketingPage>
  );
}

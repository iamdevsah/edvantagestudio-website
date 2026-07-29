import { MarketingPage } from "@/components/layout/marketing-page";
import { ResourcesPageView } from "@/components/resources/resources-page-view";
import { resourcesPageContent } from "@/content/resources/data";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  resourcesPageContent.metaTitle,
  resourcesPageContent.metaDescription,
  { path: "/resources" },
);

export default function ResourcesPage() {
  return (
    <MarketingPage
      seo={{
        path: "/resources",
        title: resourcesPageContent.metaTitle,
        description: resourcesPageContent.metaDescription,
      }}
      hero={{
        badge: resourcesPageContent.badge,
        title: resourcesPageContent.heroTitle,
        description: resourcesPageContent.heroDescription,
        align: "center",
      }}
      cta={resourcesPageContent.cta}
    >
      <ResourcesPageView content={resourcesPageContent} />
    </MarketingPage>
  );
}

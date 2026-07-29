import { AboutPageView } from "@/components/about/about-page-view";
import { MarketingPage } from "@/components/layout/marketing-page";
import { aboutPageContent } from "@/content/about/data";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  aboutPageContent.metaTitle,
  aboutPageContent.metaDescription,
  { path: "/about" },
);

export default function AboutPage() {
  return (
    <MarketingPage
      seo={{
        path: "/about",
        title: aboutPageContent.metaTitle,
        description: aboutPageContent.metaDescription,
      }}
      hero={{
        badge: aboutPageContent.badge,
        title: aboutPageContent.heroTitle,
        description: aboutPageContent.heroDescription,
        align: "center",
      }}
      cta={aboutPageContent.cta}
    >
      <AboutPageView content={aboutPageContent} />
    </MarketingPage>
  );
}

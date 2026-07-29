import { ContactPageView } from "@/components/contact/contact-page-view";
import { MarketingPage } from "@/components/layout/marketing-page";
import { contactPageContent } from "@/content/contact/data";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  contactPageContent.metaTitle,
  contactPageContent.metaDescription,
  { path: "/contact" },
);

export default function ContactPage() {
  return (
    <MarketingPage
      seo={{
        path: "/contact",
        title: contactPageContent.metaTitle,
        description: contactPageContent.metaDescription,
        faq: contactPageContent.faq,
      }}
      hero={{
        badge: contactPageContent.badge,
        title: contactPageContent.heroTitle,
        description: contactPageContent.heroDescription,
        align: "center",
      }}
      cta={contactPageContent.cta}
    >
      <ContactPageView content={contactPageContent} />
    </MarketingPage>
  );
}

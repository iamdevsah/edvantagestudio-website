import type { FaqItem } from "@/content/shared/types";
import { organizationJsonLd, siteName, siteUrl } from "@/lib/site-config";

interface PageJsonLdProps {
  path: string;
  name: string;
  description: string;
  breadcrumbs?: { label: string; href: string }[];
  faq?: FaqItem[];
}

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function PageJsonLd({
  path,
  name,
  description,
  breadcrumbs,
  faq,
}: PageJsonLdProps) {
  const pageUrl = `${siteUrl}${path}`;

  const breadcrumbList =
    breadcrumbs && breadcrumbs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: breadcrumbs.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.label,
            item: `${siteUrl}${crumb.href}`,
          })),
        }
      : null;

  const faqPage =
    faq && faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${name} | ${siteName}`,
    description,
    url: pageUrl,
    publisher: organizationJsonLd,
  };

  return (
    <>
      {breadcrumbList && <JsonLdScript data={breadcrumbList} />}
      {faqPage && <JsonLdScript data={faqPage} />}
      <JsonLdScript data={webPage} />
    </>
  );
}

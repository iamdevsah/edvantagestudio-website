import type { Program } from "@/content/programs";
import type { FaqItem } from "@/content/shared/types";
import { organizationJsonLd, siteUrl } from "@/lib/site-config";

interface ProgramLandingJsonLdProps {
  program: Program;
  path: string;
  breadcrumbs: { label: string; href: string }[];
  faq: FaqItem[];
}

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ProgramLandingJsonLd({
  program,
  path,
  breadcrumbs,
  faq,
}: ProgramLandingJsonLdProps) {
  const pageUrl = `${siteUrl}${path}`;

  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: `${siteUrl}${crumb.href}`,
    })),
  };

  const faqPage =
    faq.length > 0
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

  return (
    <>
      <JsonLdScript data={breadcrumbList} />
      {faqPage && <JsonLdScript data={faqPage} />}
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: `${program.title} | Edvantage`,
          description: program.metaDescription,
          url: pageUrl,
          publisher: organizationJsonLd,
        }}
      />
    </>
  );
}

import { MarketingPage } from "@/components/layout/marketing-page";
import type { PageCtaProps } from "@/components/page/page-cta";
import type { PagePlaceholderProps } from "@/components/page/page-placeholder";
import type { ReactNode } from "react";

export interface DestinationPageLayoutProps {
  country: string;
  title: string;
  description: string;
  placeholder?: PagePlaceholderProps;
  cta?: PageCtaProps;
  children?: ReactNode;
}

export function DestinationPageLayout({
  country,
  title,
  description,
  placeholder,
  cta,
  children,
}: DestinationPageLayoutProps) {
  const slug = country.toLowerCase().replace(/\s+/g, "-");

  return (
    <MarketingPage
      seo={{
        path: `/destinations/${slug}`,
        title: country,
        description,
      }}
      hero={{
        badge: "DESTINATIONS",
        title,
        description,
        breadcrumbs: [
          { label: "Home", href: "/" },
          { label: "Destinations", href: "/destinations" },
          { label: country, href: `/destinations/${slug}` },
        ],
      }}
      placeholder={
        placeholder ?? {
          title: `Study in ${country}`,
          description: `Exam requirements, immigration pathways, and preparation guidance for ${country} will be expanded in this section.`,
        }
      }
      cta={
        cta ?? {
          title: `Prepare for Your ${country} Journey.`,
        }
      }
    >
      {children}
    </MarketingPage>
  );
}

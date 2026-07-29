import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PageCta } from "@/components/page/page-cta";
import { PageHero } from "@/components/page/page-hero";
import { PageJsonLd } from "@/components/page/page-json-ld";
import { PagePlaceholder } from "@/components/page/page-placeholder";
import type { FaqItem } from "@/content/shared/types";
import type { PageCtaProps } from "@/components/page/page-cta";
import type { PageHeroProps } from "@/components/page/page-hero";
import type { PagePlaceholderProps } from "@/components/page/page-placeholder";
import type { ReactNode } from "react";

export interface MarketingPageSeoProps {
  path: string;
  title: string;
  description: string;
  faq?: FaqItem[];
}

export interface MarketingPageProps {
  hero: PageHeroProps;
  placeholder?: PagePlaceholderProps;
  cta?: PageCtaProps | false;
  children?: ReactNode;
  seo?: MarketingPageSeoProps;
}

export function MarketingPage({
  hero,
  placeholder,
  cta,
  children,
  seo,
}: MarketingPageProps) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      {seo && (
        <PageJsonLd
          path={seo.path}
          name={seo.title}
          description={seo.description}
          breadcrumbs={hero.breadcrumbs}
          faq={seo.faq}
        />
      )}
      <Navbar />
      <main>
        <PageHero {...hero} />
        {children ?? <PagePlaceholder {...placeholder} />}
        {cta !== false && <PageCta {...(cta ?? {})} />}
      </main>
      <Footer />
    </div>
  );
}

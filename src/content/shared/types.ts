export interface FaqItem {
  question: string;
  answer: string;
}

export interface CtaContent {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export interface ListingPageContent {
  slug: string;
  heroTitle: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  overview: string;
  cta: CtaContent;
}

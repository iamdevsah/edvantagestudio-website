import type { CtaContent } from "./types";
import { defaultCta } from "./defaults";

export interface StaticPageContent {
  slug: string;
  badge: string;
  heroTitle: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  placeholderTitle: string;
  placeholderDescription: string;
  cta?: CtaContent | false;
}

export const aboutPage: StaticPageContent = {
  slug: "about",
  badge: "ABOUT",
  heroTitle: "Empowering Learners to Achieve Global Ambitions.",
  heroDescription:
    "Edvantage provides expert-led online preparation for internationally recognized examinations, combining structured programs with personalized support.",
  metaTitle: "About",
  metaDescription:
    "Learn about Edvantage and our mission to help learners achieve examination success worldwide.",
  placeholderTitle: "About Edvantage",
  placeholderDescription:
    "Learn about our mission, values, and commitment to examination preparation excellence.",
};

export const contactPage: StaticPageContent = {
  slug: "contact",
  badge: "CONTACT",
  heroTitle: "We're Here to Help You Get Started.",
  heroDescription:
    "Speak with our advisors about program options, examination requirements, and the preparation path that's right for you.",
  metaTitle: "Contact",
  metaDescription:
    "Get in touch with Edvantage for program guidance and enrollment support.",
  placeholderTitle: "Contact Edvantage",
  placeholderDescription:
    "Reach our advisory team for program guidance and enrollment support.",
  cta: {
    title: "Ready to Begin Your Preparation?",
    description: defaultCta.description,
    primaryLabel: "Explore Programs",
    primaryHref: "/programs",
    secondaryLabel: "Talk to an Advisor",
    secondaryHref: "/contact",
  },
};

export const resourcesPage: StaticPageContent = {
  slug: "resources",
  badge: "RESOURCES",
  heroTitle: "Guides, Insights, and Preparation Resources.",
  heroDescription:
    "Explore expert articles, study tips, and examination guidance to support your preparation journey.",
  metaTitle: "Resources",
  metaDescription:
    "Guides, articles, and preparation resources from the Edvantage team.",
  placeholderTitle: "Resource Library",
  placeholderDescription:
    "Browse preparation guides, study tips, and examination resources from Edvantage.",
};

export const privacyPolicyPage: StaticPageContent = {
  slug: "privacy-policy",
  badge: "LEGAL",
  heroTitle: "Privacy Policy",
  heroDescription:
    "How Edvantage collects, uses, and protects your personal information.",
  metaTitle: "Privacy Policy",
  metaDescription: "Edvantage privacy policy and data protection practices.",
  placeholderTitle: "Privacy Policy Content",
  placeholderDescription: "Full privacy policy text will be published here.",
  cta: false,
};

export const termsPage: StaticPageContent = {
  slug: "terms",
  badge: "LEGAL",
  heroTitle: "Terms of Service",
  heroDescription:
    "Terms and conditions governing the use of Edvantage programs and services.",
  metaTitle: "Terms of Service",
  metaDescription: "Edvantage terms of service and usage conditions.",
  placeholderTitle: "Terms of Service Content",
  placeholderDescription: "Full terms of service text will be published here.",
  cta: false,
};

export const staticPages = {
  about: aboutPage,
  contact: contactPage,
  resources: resourcesPage,
  "privacy-policy": privacyPolicyPage,
  terms: termsPage,
} as const;

export type StaticPageSlug = keyof typeof staticPages;

export function getStaticPageBySlug(slug: string): StaticPageContent | undefined {
  return staticPages[slug as StaticPageSlug];
}

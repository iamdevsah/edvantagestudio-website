export const siteName = "Edvantage";

export const siteLogo = {
  src: "/logo.png",
  alt: "Edvantage",
  width: 500,
  height: 140,
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.edvantage.com";

export interface CompanyEntity {
  name: string;
  jurisdiction: string;
  addressLines: readonly string[];
  companyNumber?: string;
  ein?: string;
}

export const companyEntities = [
  {
    name: "Edvantage Ventures LLC",
    jurisdiction: "Delaware, USA",
    addressLines: [
      "8 The Green, Suite A",
      "Dover, DE 19901",
      "USA",
    ],
    ein: "99-3019104",
  },
  {
    name: "Edvantage Venture Inc.",
    jurisdiction: "Ontario, Canada",
    addressLines: [
      "347 College St.",
      "Toronto, Ontario M5T 2V8",
      "Canada",
    ],
    companyNumber: "1001684832",
  },
] as const satisfies readonly CompanyEntity[];

export function formatCompanyEntityContact(entity: CompanyEntity): string {
  const details = [...entity.addressLines];
  if (entity.companyNumber) {
    details.push(`Company Number: ${entity.companyNumber}`);
  }
  if (entity.ein) {
    details.push(`EIN / Tax ID: ${entity.ein}`);
  }
  return `${entity.name} (${entity.jurisdiction}) — ${details.join(", ")}`;
}

export const companyContactList = companyEntities.map(formatCompanyEntityContact);

export const companyLegal = {
  name: companyEntities[0].name,
  supportEmail: "support@edvantagestudio.com",
  phoneNumber: "+1 (717) 931-7933",
  phoneHref: "tel:+17179317933",
  copyright: "© 2026 Edvantage Ventures LLC. All rights reserved.",
  disclaimer:
    "Edvantage provides educational support services and is not affiliated with examination authorities, universities, immigration authorities, or government agencies.",
} as const;

export const organizationJsonLd = {
  "@type": "Organization",
  name: siteName,
  legalName: companyLegal.name,
  address: {
    "@type": "PostalAddress",
    streetAddress: companyEntities[0].addressLines[0],
    addressLocality: "Dover",
    addressRegion: "DE",
    postalCode: "19901",
    addressCountry: "US",
  },
  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}${siteLogo.src}`,
  },
} as const;

export const footerNav = {
  programs: [
    { label: "All Programs", href: "/programs" },
    { label: "Live Classes", href: "/programs/live" },
    { label: "Self-Paced", href: "/programs/self-paced" },
    { label: "One-on-One", href: "/programs/one-on-one" },
  ],
  exams: [
    { label: "All Exams", href: "/exams" },
    { label: "IELTS", href: "/exams/ielts" },
    { label: "TOEFL", href: "/exams/toefl" },
    { label: "GRE", href: "/exams/gre" },
    { label: "GMAT", href: "/exams/gmat" },
    { label: "PTE", href: "/exams/pte" },
    { label: "NAATI CCL", href: "/exams/naati-ccl" },
  ],
  destinations: [
    { label: "All Destinations", href: "/destinations" },
    { label: "Canada", href: "/destinations/canada" },
    { label: "Australia", href: "/destinations/australia" },
    { label: "United States", href: "/destinations/united-states" },
    { label: "United Kingdom", href: "/destinations/united-kingdom" },
    { label: "New Zealand", href: "/destinations/new-zealand" },
  ],
  resources: [
    { label: "Resource Library", href: "/resources" },
    { label: "Exam Preparation", href: "/exams" },
    { label: "Program Guides", href: "/programs" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
  ],
} as const;

export const navLinks = [
  { label: "Programs", href: "/programs" },
  { label: "Exams", href: "/exams" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

import { siteLogo, siteName, siteUrl } from "@/lib/site-config";
import type { Metadata } from "next";

export interface PageMetadataOptions {
  path?: string;
}

const logoUrl = `${siteUrl}${siteLogo.src}`;

export function createPageMetadata(
  title: string,
  description?: string,
  options?: PageMetadataOptions,
): Metadata {
  const pageTitle = `${title} | ${siteName}`;
  const pageDescription =
    description ??
    "Expert-led online preparation for globally recognized examinations with Edvantage.";
  const canonicalUrl = options?.path ? `${siteUrl}${options.path}` : undefined;

  return {
    title: pageTitle,
    description: pageDescription,
    ...(canonicalUrl && {
      alternates: {
        canonical: canonicalUrl,
      },
    }),
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      ...(canonicalUrl && { url: canonicalUrl }),
      siteName,
      type: "website",
      images: [
        {
          url: logoUrl,
          alt: siteLogo.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [logoUrl],
    },
  };
}

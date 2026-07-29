import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { siteLogo, siteName, siteUrl } from "@/lib/site-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const logoUrl = `${siteUrl}${siteLogo.src}`;

export const metadata: Metadata = {
  title: `${siteName} | Online Test Preparation`,
  description:
    "Expert-led online preparation and educational support for IELTS, TOEFL, GRE, GMAT, PTE, NAATI CCL, and more.",
  icons: {
    icon: siteLogo.src,
    apple: siteLogo.src,
  },
  openGraph: {
    title: `${siteName} | Online Test Preparation`,
    description:
      "Expert-led online preparation and educational support for IELTS, TOEFL, GRE, GMAT, PTE, NAATI CCL, and more.",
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
    title: `${siteName} | Online Test Preparation`,
    description:
      "Expert-led online preparation and educational support for IELTS, TOEFL, GRE, GMAT, PTE, NAATI CCL, and more.",
    images: [logoUrl],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} font-sans`}>{children}</body>
    </html>
  );
}

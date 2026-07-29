import { DestinationLandingJsonLd } from "@/components/destinations/landing/destination-landing-json-ld";
import { DestinationLandingPageView } from "@/components/destinations/landing/destination-landing-page-view";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { getDestinationBySlug, hasDestinationLanding, unitedKingdom } from "@/content/destinations";
import { examMap } from "@/content/exams";
import type { ExamSlug } from "@/content/exams";
import { getProgramBySlug } from "@/content/programs";
import { getStoriesForDestination } from "@/content/shared/success-stories";
import { createPageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";

const destinationPath = "/destinations/united-kingdom";

export const metadata = createPageMetadata(
  unitedKingdom.metaTitle,
  unitedKingdom.metaDescription,
  { path: destinationPath },
);

export default function UnitedKingdomDestinationPage() {
  const destination = getDestinationBySlug("united-kingdom");

  if (!destination || !hasDestinationLanding(destination)) {
    notFound();
  }

  const exams = destination.acceptedExams
    .map((slug) => examMap[slug as ExamSlug])
    .filter((exam): exam is NonNullable<typeof exam> => exam !== undefined);

  const programs = destination.recommendedPrograms
    .map((slug) => getProgramBySlug(slug))
    .filter((program): program is NonNullable<typeof program> => program !== undefined);

  const stories = getStoriesForDestination(destination.country);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Destinations", href: "/destinations" },
    { label: destination.country, href: destinationPath },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <DestinationLandingJsonLd
        destination={destination}
        path={destinationPath}
        breadcrumbs={breadcrumbs}
        faq={destination.faq}
      />
      <Navbar />
      <main>
        <DestinationLandingPageView
          destination={destination}
          exams={exams}
          programs={programs}
          stories={stories}
        />
      </main>
      <Footer />
    </div>
  );
}

import { ExamLandingJsonLd } from "@/components/exams/landing/exam-landing-json-ld";
import { ExamLandingPageView } from "@/components/exams/landing/exam-landing-page-view";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { getDestinationBySlug } from "@/content/destinations";
import { getExamBySlug, hasExamLanding, naatiCcl } from "@/content/exams";
import { getProgramBySlug } from "@/content/programs";
import { getStoriesForExam } from "@/content/shared/success-stories";
import { createPageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";

const examPath = "/exams/naati-ccl";

export const metadata = createPageMetadata(
  naatiCcl.metaTitle,
  naatiCcl.metaDescription,
  { path: examPath },
);

export default function NaatiCclExamPage() {
  const exam = getExamBySlug("naati-ccl");

  if (!exam || !hasExamLanding(exam)) {
    notFound();
  }

  const programs = exam.relatedPrograms
    .map((slug) => getProgramBySlug(slug))
    .filter((program): program is NonNullable<typeof program> => program !== undefined);

  const destinations = exam.acceptedDestinations
    .map((slug) => getDestinationBySlug(slug))
    .filter(
      (destination): destination is NonNullable<typeof destination> =>
        destination !== undefined,
    );

  const stories = getStoriesForExam(exam.title);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Exams", href: "/exams" },
    { label: exam.title, href: examPath },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <ExamLandingJsonLd
        exam={exam}
        path={examPath}
        breadcrumbs={breadcrumbs}
        faq={exam.faq}
      />
      <Navbar />
      <main>
        <ExamLandingPageView
          exam={exam}
          programs={programs}
          destinations={destinations}
          stories={stories}
        />
      </main>
      <Footer />
    </div>
  );
}

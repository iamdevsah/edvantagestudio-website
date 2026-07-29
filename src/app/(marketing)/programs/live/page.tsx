import { ProgramLandingJsonLd } from "@/components/programs/landing/program-landing-json-ld";
import { ProgramLandingPageView } from "@/components/programs/landing/program-landing-page-view";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { examMap } from "@/content/exams";
import type { ExamSlug } from "@/content/exams";
import { getProgramBySlug, hasProgramLanding, live } from "@/content/programs";
import { getProgramSuccessStories } from "@/content/shared/success-stories";
import { createPageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";

const programPath = "/programs/live";

export const metadata = createPageMetadata(
  live.metaTitle,
  live.metaDescription,
  { path: programPath },
);

export default function LiveProgramPage() {
  const program = getProgramBySlug("live");

  if (!program || !hasProgramLanding(program)) {
    notFound();
  }

  const exams = program.relatedExams
    .map((slug) => examMap[slug as ExamSlug])
    .filter((exam): exam is NonNullable<typeof exam> => exam !== undefined);

  const stories = getProgramSuccessStories();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Programs", href: "/programs" },
    { label: program.title, href: programPath },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <ProgramLandingJsonLd
        program={program}
        path={programPath}
        breadcrumbs={breadcrumbs}
        faq={program.faq}
      />
      <Navbar />
      <main>
        <ProgramLandingPageView
          program={program}
          exams={exams}
          stories={stories}
        />
      </main>
      <Footer />
    </div>
  );
}

import { CtaSection } from "@/components/cta-section";
import { DestinationSection } from "@/components/destination-section";
import { ExamSection } from "@/components/exam-section";
import { FaqSection } from "@/components/faq-section";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { LearningPathSection } from "@/components/learning-path-section";
import { Navbar } from "@/components/navbar";
import { PageJsonLd } from "@/components/page/page-json-ld";
import { StudentSuccessSection } from "@/components/student-success-section";
import { SuccessStoriesSection } from "@/components/success-stories-section";
import { createPageMetadata } from "@/lib/metadata";

const homeDescription =
  "Expert-led online preparation and educational support for IELTS, TOEFL, GRE, GMAT, PTE, NAATI CCL, and more.";

export const metadata = createPageMetadata(
  "Online Test Preparation",
  homeDescription,
  { path: "/" },
);

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <PageJsonLd
        path="/"
        name="Online Test Preparation"
        description={homeDescription}
      />
      <Navbar />
      <main>
        <Hero />
        <ExamSection />
        <LearningPathSection />
        <DestinationSection />
        <StudentSuccessSection />
        <SuccessStoriesSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}

import { ExamsPageView } from "@/components/exams/exams-page-view";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { PageJsonLd } from "@/components/page/page-json-ld";
import { exams, examsListing } from "@/content/exams";
import { programs } from "@/content/programs";
import { compactStories } from "@/content/shared/success-stories";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  examsListing.metaTitle,
  examsListing.metaDescription,
  { path: "/exams" },
);

export default function ExamsPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <PageJsonLd
        path="/exams"
        name={examsListing.metaTitle}
        description={examsListing.metaDescription}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Exams", href: "/exams" },
        ]}
        faq={examsListing.faq}
      />
      <Navbar />
      <main>
        <ExamsPageView
          listing={examsListing}
          exams={exams}
          programs={programs}
          stories={compactStories}
        />
      </main>
      <Footer />
    </div>
  );
}

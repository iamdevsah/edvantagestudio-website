import { ProgramPageLayout } from "@/components/layout/program-page-layout";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Self-Paced Learning",
  "Study on your own schedule with comprehensive materials, practice resources, and progress tracking.",
  { path: "/programs/self-paced" },
);

export default function ProgramPage() {
  return (
    <ProgramPageLayout
      program="Self-Paced Learning"
      slug="self-paced"
      title="Self-Paced Learning for Examination Success."
      description="Study on your own schedule with comprehensive materials, practice resources, and progress tracking."
    />
  );
}

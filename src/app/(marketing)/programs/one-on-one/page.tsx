import { ProgramPageLayout } from "@/components/layout/program-page-layout";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "One-on-One Coaching",
  "Receive personalized instruction tailored to your strengths, weaknesses, and target examination score.",
  { path: "/programs/one-on-one" },
);

export default function ProgramPage() {
  return (
    <ProgramPageLayout
      program="One-on-One Coaching"
      slug="one-on-one"
      title="One-on-One Coaching for Examination Success."
      description="Receive personalized instruction tailored to your strengths, weaknesses, and target examination score."
    />
  );
}

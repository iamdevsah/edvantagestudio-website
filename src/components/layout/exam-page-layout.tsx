import { MarketingPage } from "@/components/layout/marketing-page";
import type { PageCtaProps } from "@/components/page/page-cta";
import type { PagePlaceholderProps } from "@/components/page/page-placeholder";
import type { ReactNode } from "react";

export interface ExamPageLayoutProps {
  exam: string;
  slug: string;
  title: string;
  description: string;
  placeholder?: PagePlaceholderProps;
  cta?: PageCtaProps;
  children?: ReactNode;
}

export function ExamPageLayout({
  exam,
  slug,
  title,
  description,
  placeholder,
  cta,
  children,
}: ExamPageLayoutProps) {
  return (
    <MarketingPage
      hero={{
        badge: exam.toUpperCase(),
        title,
        description,
        breadcrumbs: [
          { label: "Home", href: "/" },
          { label: "Exams", href: "/exams" },
          { label: exam, href: `/exams/${slug}` },
        ],
      }}
      placeholder={
        placeholder ?? {
          title: `${exam} Preparation Content`,
          description: `Detailed ${exam} program information, curriculum, schedules, and enrollment options will be published here.`,
        }
      }
      cta={
        cta ?? {
          primaryLabel: "Explore Programs",
          primaryHref: "/programs",
          secondaryLabel: "Talk to an Advisor",
          secondaryHref: "/contact",
        }
      }
    >
      {children}
    </MarketingPage>
  );
}

import { MarketingPage } from "@/components/layout/marketing-page";
import type { PageCtaProps } from "@/components/page/page-cta";
import type { PagePlaceholderProps } from "@/components/page/page-placeholder";
import type { ReactNode } from "react";

export interface ProgramPageLayoutProps {
  program: string;
  slug: string;
  title: string;
  description: string;
  placeholder?: PagePlaceholderProps;
  cta?: PageCtaProps;
  children?: ReactNode;
}

export function ProgramPageLayout({
  program,
  slug,
  title,
  description,
  placeholder,
  cta,
  children,
}: ProgramPageLayoutProps) {
  return (
    <MarketingPage
      seo={{
        path: `/programs/${slug}`,
        title: program,
        description,
      }}
      hero={{
        badge: "PROGRAMS",
        title,
        description,
        breadcrumbs: [
          { label: "Home", href: "/" },
          { label: "Programs", href: "/programs" },
          { label: program, href: `/programs/${slug}` },
        ],
      }}
      placeholder={
        placeholder ?? {
          title: `${program} Program Details`,
          description: `Curriculum structure, enrollment process, and learning outcomes for our ${program.toLowerCase()} program will be added here.`,
        }
      }
      cta={cta}
    >
      {children}
    </MarketingPage>
  );
}

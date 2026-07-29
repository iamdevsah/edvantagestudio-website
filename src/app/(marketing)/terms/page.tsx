import { MarketingPage } from "@/components/layout/marketing-page";
import { termsOfServiceContent } from "@/content/legal/terms";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  termsOfServiceContent.metaTitle,
  termsOfServiceContent.metaDescription,
  { path: "/terms" },
);

export default function TermsPage() {
  return (
    <MarketingPage
      seo={{
        path: "/terms",
        title: termsOfServiceContent.metaTitle,
        description: termsOfServiceContent.metaDescription,
      }}
      hero={{
        badge: "LEGAL",
        title: "Terms of Service",
        description: termsOfServiceContent.heroDescription,
        align: "center",
      }}
      cta={false}
    >
      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm text-muted">
              Last Updated: {termsOfServiceContent.lastUpdated}
            </p>
            <div className="mt-8 space-y-4">
              {termsOfServiceContent.introduction.map((paragraph, index) => (
                <p
                  key={`intro-${index}`}
                  className="text-sm leading-relaxed text-muted sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-12 space-y-10">
              {termsOfServiceContent.sections.map((section) => (
                <article key={section.title}>
                  <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                    {section.title}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((paragraph, index) => (
                      <p
                        key={`${section.title}-p-${index}`}
                        className="text-sm leading-relaxed text-muted sm:text-base"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  {section.list && (
                    <ul className="mt-4 list-disc space-y-2 pl-5">
                      {section.list.map((item, index) => (
                        <li
                          key={`${section.title}-li-${index}`}
                          className="text-sm leading-relaxed text-muted sm:text-base"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MarketingPage>
  );
}

import { Logo } from "@/components/logo";
import Link from "next/link";
import { companyEntities, companyLegal, footerNav } from "@/lib/site-config";

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold tracking-tight text-foreground">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-surface">
      <div className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-2 sm:col-span-3 lg:col-span-4">
            <Logo imageClassName="h-9" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Expert-led online preparation for globally recognized examinations
              and international education pathways.
            </p>
            <div className="mt-6 space-y-4">
              {companyEntities.map((entity) => (
                <div key={entity.name}>
                  <p className="text-sm font-medium text-foreground">{entity.name}</p>
                  <div className="mt-1 space-y-0.5 text-sm leading-relaxed text-muted">
                    {entity.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              ))}
              <div className="flex flex-col gap-1.5 text-sm">
                <Link
                  href={`mailto:${companyLegal.supportEmail}`}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {companyLegal.supportEmail}
                </Link>
                <Link
                  href={companyLegal.phoneHref}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {companyLegal.phoneNumber}
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <FooterColumn title="Programs" links={footerNav.programs} />
          </div>
          <div className="lg:col-span-2">
            <FooterColumn title="Exams" links={footerNav.exams} />
          </div>
          <div className="lg:col-span-2">
            <FooterColumn title="Study Destinations" links={footerNav.destinations} />
          </div>
          <div className="lg:col-span-1">
            <FooterColumn title="Resources" links={footerNav.resources} />
          </div>
          <div className="lg:col-span-1">
            <FooterColumn title="Company" links={footerNav.company} />
          </div>
        </div>

        <p className="mt-12 max-w-4xl text-xs leading-relaxed text-muted sm:text-sm">
          {companyLegal.disclaimer}
        </p>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-gray-100 pt-8 sm:flex-row">
          <p className="text-sm text-muted">{companyLegal.copyright}</p>
          <div className="flex gap-6">
            {footerNav.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

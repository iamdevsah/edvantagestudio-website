"use client";

import { FaqAccordion } from "@/components/faq-accordion";
import { ProgramSectionHeader } from "@/components/programs/landing/program-section-header";
import type { ContactPageContent } from "@/content/contact/data";
import { Button } from "@/components/ui/button";
import { fadeUpInView } from "@/lib/motion";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, Mail, Phone } from "lucide-react";
import Link from "next/link";

interface ContactPageViewProps {
  content: ContactPageContent;
}

export function ContactPageView({ content }: ContactPageViewProps) {
  return (
    <>
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)}>
            <ProgramSectionHeader
              badge={content.contactInfo.badge}
              title={content.contactInfo.title}
              description={content.contactInfo.description}
              align="center"
              className="mx-auto"
            />
          </motion.div>
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {content.contactInfo.channels.map((channel, index) => (
              <motion.div
                key={channel.label}
                {...fadeUpInView(0.08 + index * 0.06)}
                className="rounded-3xl border border-gray-100/80 bg-white/85 p-6 shadow-sm backdrop-blur-xl sm:p-7"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/5 text-primary">
                  {channel.label === "Advisor Hours" ? (
                    <Clock className="h-5 w-5" />
                  ) : channel.label.includes("Phone") ? (
                    <Phone className="h-5 w-5" />
                  ) : (
                    <Mail className="h-5 w-5" />
                  )}
                </div>
                <h3 className="mt-4 font-semibold text-foreground">{channel.label}</h3>
                {channel.href ? (
                  <Link
                    href={channel.href}
                    className="mt-2 block text-sm font-medium text-primary transition-colors hover:text-accent"
                  >
                    {channel.value}
                  </Link>
                ) : (
                  <p className="mt-2 text-sm font-medium text-foreground">
                    {channel.value}
                  </p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {channel.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
            <motion.div {...fadeUpInView(0)}>
              <ProgramSectionHeader
                badge={content.contactForm.badge}
                title={content.contactForm.title}
                description={content.contactForm.description}
              />
              <p className="mt-6 text-sm leading-relaxed text-muted">
                {content.contactForm.note}
              </p>
              <div className="mt-8 space-y-4">
                {content.contactForm.entities.map((entity) => (
                  <div
                    key={entity.name}
                    className="rounded-3xl border border-gray-100/80 bg-surface p-6 sm:p-7"
                  >
                    <p className="text-sm font-semibold text-foreground">
                      {entity.name}
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-muted">
                      Registered Office · {entity.jurisdiction}
                    </p>
                    <div className="mt-2 space-y-0.5 text-sm leading-relaxed text-muted">
                      {entity.addressLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                    {"companyNumber" in entity && entity.companyNumber && (
                      <p className="mt-3 text-sm text-muted">
                        Company Number:{" "}
                        <span className="text-foreground">{entity.companyNumber}</span>
                      </p>
                    )}
                    {"ein" in entity && entity.ein && (
                      <p className="mt-1 text-sm text-muted">
                        EIN / Tax ID:{" "}
                        <span className="text-foreground">{entity.ein}</span>
                      </p>
                    )}
                  </div>
                ))}
                <p className="text-sm">
                  <Link
                    href={`mailto:${content.contactForm.email}`}
                    className="font-medium text-primary transition-colors hover:text-accent"
                  >
                    {content.contactForm.email}
                  </Link>
                </p>
              </div>
            </motion.div>

            <motion.div
              {...fadeUpInView(0.12)}
              className="rounded-3xl border border-gray-100/80 bg-white/85 p-6 shadow-sm backdrop-blur-xl sm:p-8"
            >
              <form className="space-y-5" aria-label="Contact form">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-first-name"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      First Name
                    </label>
                    <input
                      id="contact-first-name"
                      type="text"
                      placeholder="Your first name"
                      disabled
                      className="h-11 w-full rounded-2xl border border-gray-200 bg-surface/50 px-4 text-sm text-muted"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-last-name"
                      className="mb-2 block text-sm font-medium text-foreground"
                    >
                      Last Name
                    </label>
                    <input
                      id="contact-last-name"
                      type="text"
                      placeholder="Your last name"
                      disabled
                      className="h-11 w-full rounded-2xl border border-gray-200 bg-surface/50 px-4 text-sm text-muted"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    disabled
                    className="h-11 w-full rounded-2xl border border-gray-200 bg-surface/50 px-4 text-sm text-muted"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-exam"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Target Examination
                  </label>
                  <input
                    id="contact-exam"
                    type="text"
                    placeholder="e.g. IELTS, GRE, GMAT"
                    disabled
                    className="h-11 w-full rounded-2xl border border-gray-200 bg-surface/50 px-4 text-sm text-muted"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Tell us about your goals and timeline"
                    disabled
                    className="w-full rounded-2xl border border-gray-200 bg-surface/50 px-4 py-3 text-sm text-muted"
                  />
                </div>
                <Button type="button" disabled className="w-full sm:w-auto">
                  Send Message
                </Button>
                <p className="text-xs leading-relaxed text-muted">
                  Form submissions will be enabled soon. For immediate assistance,
                  email{" "}
                  <Link
                    href={`mailto:${content.contactForm.email}`}
                    className="font-medium text-primary transition-colors hover:text-accent"
                  >
                    {content.contactForm.email}
                  </Link>
                  .
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
            <motion.div {...fadeUpInView(0)}>
              <ProgramSectionHeader
                badge={content.responseExpectations.badge}
                title={content.responseExpectations.title}
                description={content.responseExpectations.description}
              />
            </motion.div>
            <ul className="space-y-4">
              {content.responseExpectations.items.map((item, index) => (
                <motion.li
                  key={item}
                  {...fadeUpInView(0.08 + index * 0.06)}
                  className="flex items-start gap-4 rounded-2xl border border-gray-100/80 bg-white/80 p-5 shadow-sm backdrop-blur-sm"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-primary">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <p className="pt-1.5 text-sm leading-relaxed text-foreground">{item}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <motion.div {...fadeUpInView(0)} className="mx-auto max-w-2xl text-center">
            <ProgramSectionHeader
              badge="SUPPORT"
              title="Frequently Asked Questions"
              description="Common questions about contacting Edvantage and what to expect from our advisory team."
              align="center"
              className="mx-auto"
            />
          </motion.div>
          <motion.div {...fadeUpInView(0.12)} className="mx-auto mt-10 max-w-3xl">
            <FaqAccordion items={content.faq} />
          </motion.div>
        </div>
      </section>
    </>
  );
}

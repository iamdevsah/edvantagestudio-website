"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Briefcase,
  Globe,
  GraduationCap,
  Languages,
  Monitor,
  BookOpen,
} from "lucide-react";
import { ExamCard } from "@/components/exam-card";
import { buttonVariants } from "@/components/ui/button";
import { fadeUpInView } from "@/lib/motion";
import { cn } from "@/lib/utils";

const exams = [
  {
    title: "IELTS",
    slug: "ielts",
    subtitle: "English Language",
    badge: "Popular",
    icon: Globe,
    featured: true,
  },
  {
    title: "TOEFL",
    slug: "toefl",
    subtitle: "Academic English",
    badge: "Language Test",
    icon: BookOpen,
  },
  {
    title: "GRE",
    slug: "gre",
    subtitle: "Graduate Admission",
    badge: "Higher Education",
    icon: GraduationCap,
  },
  {
    title: "GMAT",
    slug: "gmat",
    subtitle: "Business School",
    badge: "MBA",
    icon: Briefcase,
  },
  {
    title: "PTE",
    slug: "pte",
    subtitle: "Computer-based English Test",
    badge: "Fast Results",
    icon: Monitor,
  },
  {
    title: "NAATI CCL",
    slug: "naati-ccl",
    subtitle: "Community Language Credential",
    badge: "Australia",
    icon: Languages,
  },
];

export function ExamSection() {
  return (
    <section id="exams" className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <motion.div
          {...fadeUpInView(0)}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Choose Your Exam. Start Your Journey.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Whether you&apos;re planning to study abroad, advance your career,
            or achieve professional certification, Edvantage provides structured
            preparation for internationally recognized examinations.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-6">
          {exams.map((exam, index) => (
            <motion.div
              key={exam.title}
              {...fadeUpInView(0.08 + index * 0.06)}
              className="h-full"
            >
              <ExamCard {...exam} href={`/exams/${exam.slug}`} />
            </motion.div>
          ))}
        </div>

        <motion.div
          {...fadeUpInView(0.5)}
          id="programs"
          className="mt-16 flex flex-col items-center gap-4 text-center sm:mt-20"
        >
          <p className="text-base text-muted">
            Looking for another examination?
          </p>
          <Link
            href="/programs"
            className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
          >
            Explore Programs
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

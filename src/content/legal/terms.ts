import { companyContactList, companyLegal } from "@/lib/site-config";
import type { LegalPageContent } from "./privacy-policy";

export const termsOfServiceContent: LegalPageContent = {
  metaTitle: "Terms of Service",
  metaDescription:
    "Terms and conditions governing the use of Edvantage educational support services and website.",
  heroDescription:
    "Terms and conditions governing the use of Edvantage educational support services and website.",
  lastUpdated: "March 9, 2026",
  introduction: [
    `These Terms of Service ("Terms") govern your access to and use of the website, programs, and educational support services provided by ${companyLegal.name} ("Edvantage," "we," "us," or "our"). By accessing our website, enrolling in a program, or using our services, you agree to these Terms.`,
    "If you do not agree to these Terms, you must not use our website or services. We may update these Terms from time to time, and your continued use after changes become effective constitutes acceptance of the revised Terms.",
  ],
  sections: [
    {
      title: "Use of Services",
      paragraphs: [
        "Edvantage provides online test preparation and educational support services for internationally recognized examinations. Our services include program information, advisory support, instructional content, and related educational resources delivered online.",
        "You may use our website and services only for lawful purposes and in accordance with these Terms. We reserve the right to modify, suspend, or discontinue any part of our services at any time.",
      ],
    },
    {
      title: "Eligibility",
      paragraphs: [
        "You must be at least 18 years old, or the age of majority in your jurisdiction, to enroll in paid programs or enter into a binding agreement with us. If you are using our services on behalf of an organization, you represent that you have authority to bind that organization to these Terms.",
      ],
    },
    {
      title: "User Responsibilities",
      paragraphs: [
        "You are responsible for providing accurate information when contacting us, creating an account, or enrolling in a program. You agree to use our services in a respectful and lawful manner.",
      ],
      list: [
        "Provide truthful and complete enrollment and contact information",
        "Maintain the confidentiality of any account credentials",
        "Use course materials and resources only for personal educational purposes unless otherwise authorized",
        "Refrain from sharing, copying, distributing, or reselling proprietary content without permission",
        "Refrain from interfering with the security, integrity, or performance of our website or services",
        "Comply with applicable laws and examination authority rules when preparing for examinations",
      ],
    },
    {
      title: "Intellectual Property",
      paragraphs: [
        "All content on our website and within our programs — including text, graphics, logos, curriculum materials, videos, assessments, software, and design elements — is owned by Edvantage or its licensors and is protected by intellectual property laws.",
        "We grant you a limited, non-exclusive, non-transferable license to access and use materials solely for your personal preparation during an active enrollment period. No rights are granted except as expressly stated in these Terms.",
      ],
    },
    {
      title: "Payments and Refunds",
      paragraphs: [
        "Fees, payment schedules, and program inclusions are described at the time of enrollment or in applicable program agreements. By submitting payment, you authorize us or our payment processors to charge the specified amount using your selected payment method.",
        "Refund eligibility, cancellation terms, and any applicable deadlines depend on the specific program purchased and will be communicated during enrollment or in program-specific terms. Unless otherwise stated in writing, the following general principles apply:",
      ],
      list: [
        "Refund requests must be submitted in writing to our support team within the timeframe specified for your program",
        "Partial refunds may be considered for unused portions of a program where permitted by program terms",
        "No refunds are provided for completed sessions, delivered materials, or services already rendered",
        "Administrative fees or third-party charges may be non-refundable where applicable",
        "We reserve the right to refuse service or cancel enrollment in cases of misuse, fraud, or violation of these Terms",
      ],
    },
    {
      title: "Educational Disclaimer",
      paragraphs: [
        "Edvantage provides educational support services designed to help learners prepare for internationally recognized examinations. We do not guarantee specific examination scores, admission outcomes, visa approvals, or employment results.",
        `${companyLegal.disclaimer} Examination requirements, formats, and policies are determined by the relevant authorities and may change without notice. You are responsible for verifying current requirements with official sources.`,
      ],
    },
    {
      title: "Limitation of Liability",
      paragraphs: [
        "To the fullest extent permitted by applicable law, Edvantage and its officers, directors, employees, contractors, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our website or services.",
        "Our total liability for any claim arising out of or relating to these Terms or our services shall not exceed the amount you paid to Edvantage for the specific program giving rise to the claim during the twelve (12) months preceding the event, or one hundred U.S. dollars (USD $100), whichever is greater.",
        "Some jurisdictions do not allow certain limitations of liability, so some of the above limitations may not apply to you.",
      ],
    },
    {
      title: "Indemnification",
      paragraphs: [
        "You agree to indemnify and hold harmless Edvantage and its affiliates from any claims, damages, losses, liabilities, and expenses (including reasonable legal fees) arising from your misuse of our services, violation of these Terms, or infringement of any third-party rights.",
      ],
    },
    {
      title: "Termination",
      paragraphs: [
        "We may suspend or terminate your access to our website or services if you violate these Terms or engage in conduct that we reasonably believe is harmful to Edvantage, other learners, or third parties. You may discontinue use of our services at any time, subject to applicable enrollment and payment terms.",
      ],
    },
    {
      title: "Governing Law",
      paragraphs: [
        "These Terms are governed by and construed in accordance with the laws of the State of Delaware, United States, without regard to conflict of law principles. Any dispute arising under these Terms shall be subject to the exclusive jurisdiction of the state and federal courts located in Delaware, unless otherwise required by applicable law.",
      ],
    },
    {
      title: "Changes to These Terms",
      paragraphs: [
        "We may revise these Terms at any time by posting an updated version on this page with a new \"Last Updated\" date. Material changes may also be communicated through our website or by email where appropriate. Your continued use of our services after changes take effect constitutes acceptance of the revised Terms.",
      ],
    },
    {
      title: "Contact Information",
      paragraphs: [
        `If you have questions about these Terms, contact us at ${companyLegal.supportEmail} or by mail at one of our registered offices:`,
      ],
      list: companyContactList,
    },
  ],
};

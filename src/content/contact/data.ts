import { companyEntities, companyLegal } from "@/lib/site-config";
import { defaultCta } from "../shared/defaults";
import type { CtaContent, FaqItem } from "../shared/types";

export interface ContactChannel {
  label: string;
  value: string;
  href?: string;
  description: string;
}

export interface ContactPageContent {
  slug: string;
  badge: string;
  heroTitle: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
  contactInfo: {
    badge: string;
    title: string;
    description: string;
    channels: ContactChannel[];
  };
  contactForm: {
    badge: string;
    title: string;
    description: string;
    note: string;
    entities: typeof companyEntities;
    email: string;
  };
  responseExpectations: {
    badge: string;
    title: string;
    description: string;
    items: string[];
  };
  faq: FaqItem[];
  cta: CtaContent;
}

export const contactPageContent: ContactPageContent = {
  slug: "contact",
  badge: "CONTACT",
  heroTitle: "We're Here to Help You Get Started.",
  heroDescription:
    "Speak with our advisors about program options, examination requirements, and the preparation path that's right for you.",
  metaTitle: "Contact",
  metaDescription:
    "Get in touch with Edvantage for program guidance and enrollment support.",
  contactInfo: {
    badge: "GET IN TOUCH",
    title: "Contact Information",
    description:
      "Reach out by email or through the form below. Our team responds to every inquiry with personalized guidance on programs, examinations, and enrollment.",
    channels: [
      {
        label: "Phone / WhatsApp",
        value: companyLegal.phoneNumber,
        href: companyLegal.phoneHref,
        description:
          "Call or message our advisory team directly for program guidance and assistance.",
      },
      {
        label: "General Support",
        value: companyLegal.supportEmail,
        href: `mailto:${companyLegal.supportEmail}`,
        description:
          "Questions about programs, examinations, enrollment, or getting started with Edvantage.",
      },
      {
        label: "Advisor Hours",
        value: "Monday – Friday, 9:00 AM – 6:00 PM (UTC)",
        description:
          "Our advisors are available during business hours across major time zones. Messages received outside these hours are answered on the next business day.",
      },
    ],
  },
  contactForm: {
    badge: "SEND A MESSAGE",
    title: "Contact Form",
    description:
      "Share your examination goals, target timeline, and any questions about our programs. An Edvantage advisor will follow up with personalized recommendations.",
    note: `Online form submissions are reviewed by our advisory team. For immediate assistance, call ${companyLegal.phoneNumber} or email ${companyLegal.supportEmail} directly.`,
    entities: companyEntities,
    email: companyLegal.supportEmail,
  },
  responseExpectations: {
    badge: "WHAT TO EXPECT",
    title: "Response Expectations",
    description:
      "We aim to make every interaction clear, helpful, and action-oriented.",
    items: [
      "Initial responses within one business day for all inquiries",
      "Personalized program recommendations based on your exam, timeline, and learning preferences",
      "Clear guidance on examination requirements for your study, work, or immigration goals",
      "Transparent information on program formats, schedules, and enrollment steps",
      "Follow-up support until you are ready to begin your preparation journey",
    ],
  },
  faq: [
    {
      question: "How quickly will I receive a response?",
      answer:
        "Our team responds to all inquiries within one business day. Messages received on weekends or holidays are answered on the next business day.",
    },
    {
      question: "What information should I include in my message?",
      answer:
        "Share your target examination, preferred timeline, current preparation level, and whether you are interested in live classes, self-paced learning, or one-on-one coaching. This helps us provide relevant recommendations.",
    },
    {
      question: "Can I schedule a consultation call?",
      answer:
        "Yes. After reviewing your inquiry, an advisor can arrange a consultation to discuss program options, examination requirements, and your preparation plan in detail.",
    },
    {
      question: "Do you support learners outside my country?",
      answer:
        "Yes. Edvantage delivers all programs online, making our preparation accessible to learners worldwide regardless of location or time zone.",
    },
    {
      question: "Is there a fee for speaking with an advisor?",
      answer:
        "No. Initial consultations and program guidance are provided at no cost. Our advisors help you identify the right preparation path before you enroll.",
    },
  ],
  cta: {
    title: "Ready to Begin Your Preparation?",
    description: defaultCta.description,
    primaryLabel: "Explore Programs",
    primaryHref: "/programs",
    secondaryLabel: "Talk to an Advisor",
    secondaryHref: "/contact",
  },
};

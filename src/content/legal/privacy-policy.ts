import { companyContactList, companyLegal } from "@/lib/site-config";

export interface LegalSection {
  title: string;
  paragraphs: string[];
  list?: string[];
}

export interface LegalPageContent {
  metaTitle: string;
  metaDescription: string;
  heroDescription: string;
  lastUpdated: string;
  introduction: string[];
  sections: LegalSection[];
}

export const privacyPolicyContent: LegalPageContent = {
  metaTitle: "Privacy Policy",
  metaDescription:
    `Learn how ${companyLegal.name} collects, uses, and protects your personal information.`,
  heroDescription:
    `How ${companyLegal.name} collects, uses, and protects your personal information.`,
  lastUpdated: "March 9, 2026",
  introduction: [
    `${companyLegal.name} ("Edvantage," "we," "us," or "our") operates online test preparation and educational support services for internationally recognized examinations. This Privacy Policy explains how we collect, use, disclose, and safeguard information when you visit our website, contact our team, or use our services.`,
    "By accessing our website or submitting information to us, you agree to the practices described in this Privacy Policy. If you do not agree, please do not use our website or services.",
  ],
  sections: [
    {
      title: "Information We Collect",
      paragraphs: [
        "We may collect information that you provide directly to us, information collected automatically when you use our website, and information received from third-party service providers that support our operations.",
      ],
      list: [
        "Contact details such as your name, email address, phone number, and country of residence",
        "Account and enrollment information related to programs, examinations of interest, and communication preferences",
        "Messages, inquiries, and other content you submit through contact forms, email, or advisory consultations",
        "Payment-related information processed by third-party payment providers (we do not store full payment card details on our servers)",
        "Technical data such as IP address, browser type, device information, pages viewed, and referring URLs",
        "Cookies and similar technologies used to remember preferences and analyze website usage",
      ],
    },
    {
      title: "How We Use Information",
      paragraphs: [
        "We use the information we collect for legitimate business purposes related to delivering and improving our educational support services.",
      ],
      list: [
        "Responding to inquiries and providing program guidance, enrollment support, and customer service",
        "Delivering educational services, course materials, schedules, and learner communications",
        "Processing enrollments, payments, and administrative records",
        "Personalizing content and recommendations based on your stated goals and preferences",
        "Monitoring website performance, diagnosing technical issues, and improving user experience",
        "Sending service-related notices, updates, and marketing communications where permitted by law",
        "Complying with legal obligations and protecting the rights, safety, and integrity of our services",
      ],
    },
    {
      title: "Cookies and Similar Technologies",
      paragraphs: [
        "We use cookies and similar tracking technologies to operate our website, remember your preferences, and understand how visitors interact with our pages. Cookies are small data files stored on your device by your browser.",
        "You can control cookies through your browser settings. Disabling cookies may affect certain website features. Where required by applicable law, we will request your consent before placing non-essential cookies.",
      ],
    },
    {
      title: "Analytics",
      paragraphs: [
        "We may use analytics tools to collect aggregated information about website traffic and usage patterns. Analytics data helps us understand which pages are most useful, improve content, and optimize performance.",
        "Analytics providers may process technical information such as device type, browser, session duration, and general location derived from IP address. We configure analytics services to support our legitimate interests in improving our website and services.",
      ],
    },
    {
      title: "Third-Party Services",
      paragraphs: [
        "We may share information with trusted third-party providers that help us operate our website, deliver services, process payments, send communications, or analyze performance. These providers are authorized to use personal information only as necessary to perform services on our behalf.",
        "Our website may contain links to third-party websites. We are not responsible for the privacy practices of external sites and encourage you to review their privacy policies before providing personal information.",
      ],
      list: [
        "Hosting and infrastructure providers",
        "Email and communication platforms",
        "Payment processors",
        "Analytics and performance monitoring tools",
        "Customer support and scheduling tools",
      ],
    },
    {
      title: "Data Security",
      paragraphs: [
        "We implement reasonable administrative, technical, and organizational measures designed to protect personal information against unauthorized access, disclosure, alteration, or destruction. However, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.",
        "You are responsible for maintaining the confidentiality of any account credentials and for notifying us promptly if you believe your information has been compromised.",
      ],
    },
    {
      title: "Data Retention",
      paragraphs: [
        "We retain personal information for as long as necessary to fulfill the purposes described in this Privacy Policy, including providing services, maintaining business records, resolving disputes, and complying with legal obligations. When information is no longer required, we take reasonable steps to delete or anonymize it.",
      ],
    },
    {
      title: "Your Rights",
      paragraphs: [
        "Depending on your location, you may have certain rights regarding your personal information, including the right to access, correct, delete, or restrict processing of your data, and the right to object to certain processing or withdraw consent where processing is consent-based.",
        "To exercise applicable rights, contact us through our Contact page. We may need to verify your identity before responding to your request. We will respond within the timeframe required by applicable law.",
      ],
    },
    {
      title: "International Users",
      paragraphs: [
        "Edvantage provides services to learners globally. If you access our website from outside the United States, your information may be transferred to, stored in, and processed in the United States or other countries where we or our service providers operate. By using our services, you acknowledge such transfers may occur.",
      ],
    },
    {
      title: "Children's Privacy",
      paragraphs: [
        "Our services are not directed to children under the age of 13, and we do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us so we can take appropriate action.",
      ],
    },
    {
      title: "Changes to This Privacy Policy",
      paragraphs: [
        "We may update this Privacy Policy from time to time to reflect changes in our practices, services, or legal requirements. The updated version will be posted on this page with a revised \"Last Updated\" date. Your continued use of our website after changes become effective constitutes acceptance of the updated policy.",
      ],
    },
    {
      title: "Contact Information",
      paragraphs: [
        `If you have questions about this Privacy Policy or wish to exercise your privacy rights, contact us at ${companyLegal.supportEmail} or by mail at one of our registered offices:`,
      ],
      list: companyContactList,
    },
  ],
};

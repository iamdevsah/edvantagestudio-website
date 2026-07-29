import { defaultCta } from "../shared/defaults";
import type { Destination } from "./types";

const destinationCta = {
  ...defaultCta,
  title: "Prepare for Your Global Journey.",
};

export const canada: Destination = {
  slug: "canada",
  country: "Canada",
  heroTitle: "Prepare for Opportunities in Canada.",
  heroDescription:
    "Prepare for the examinations required for study, work, and immigration pathways in Canada.",
  metaTitle: "Study in Canada",
  metaDescription:
    "Prepare for the examinations required for study, work, and immigration pathways in Canada with expert online test preparation from Edvantage.",
  overview:
    "Canada is a top destination for international students and skilled migrants, offering world-class education and diverse immigration pathways.",
  whyStudyHere: [
    "Globally recognized universities and research institutions",
    "Clear pathways for study permits and permanent residency",
    "Multicultural cities with strong post-graduation work opportunities",
    "High quality of life and welcoming communities for international students",
  ],
  acceptedExams: ["ielts", "pte"],
  recommendedPrograms: ["live", "self-paced", "one-on-one"],
  faq: [
    {
      question: "Which English test is accepted for Canada?",
      answer:
        "IELTS General Training and CELPIP are commonly accepted for immigration. IELTS Academic is widely used for university admission. PTE Academic is also accepted for many study and immigration pathways.",
    },
    {
      question: "What are the general requirements for a Canadian study permit?",
      answer:
        "International students typically need an acceptance letter from a designated learning institution, proof of financial support, and evidence of language proficiency. Requirements vary by program and institution.",
    },
    {
      question: "Can I work in Canada after graduating?",
      answer:
        "Eligible international graduates may apply for a Post-Graduation Work Permit (PGWP), allowing them to gain Canadian work experience. Duration and eligibility depend on your program and institution.",
    },
    {
      question: "How long does exam preparation take for Canada applications?",
      answer:
        "Preparation timelines depend on your current English level and target scores. Many learners follow a structured plan over several weeks before sitting their examination.",
    },
    {
      question: "Can I prepare for Canadian exam requirements entirely online?",
      answer:
        "Yes. Edvantage delivers exam preparation online, including live instruction, self-paced materials, mock tests, and personalized feedback — accessible from anywhere in the world.",
    },
  ],
  cta: { ...destinationCta, title: "Prepare for Your Canada Journey." },
  landing: {
    heroCta: {
      primaryLabel: "Explore Programs",
      primaryHref: "/programs",
      secondaryLabel: "Talk to an Advisor",
      secondaryHref: "/contact",
    },
    heroVisual: {
      type: "tags",
      tags: ["Study Abroad", "Skilled Migration", "Work Permits"],
    },
    whyStudyHere: {
      title: "Why Study in Canada?",
      description:
        "Canada combines academic excellence with clear immigration pathways, making it one of the most sought-after destinations for international students and skilled professionals.",
    },
    admissionOverview: {
      title: "Admission Overview",
      description:
        "Understanding Canadian admission and visa requirements helps you prepare the right examinations and documentation for your goals.",
      highlights: [
        {
          label: "Study Permit",
          value: "Required for most international students enrolling in programs longer than six months",
        },
        {
          label: "Language Tests",
          value: "IELTS and PTE Academic commonly accepted for study and immigration",
        },
        {
          label: "Post-Graduation",
          value: "Eligible graduates may qualify for a Post-Graduation Work Permit",
        },
        {
          label: "Immigration Pathways",
          value: "Skilled migration programs available for qualified candidates",
        },
      ],
    },
    popularUniversities: {
      title: "Popular Universities",
      description:
        "Canada is home to internationally recognized institutions across diverse fields of study.",
      universities: [
        {
          name: "University of Toronto",
          location: "Toronto, Ontario",
          description:
            "A leading research university offering a wide range of undergraduate and graduate programs.",
        },
        {
          name: "University of British Columbia",
          location: "Vancouver, British Columbia",
          description:
            "Known for strong programs in sciences, business, and environmental studies.",
        },
        {
          name: "McGill University",
          location: "Montreal, Quebec",
          description:
            "A prestigious institution with internationally recognized academic programs.",
        },
        {
          name: "University of Alberta",
          location: "Edmonton, Alberta",
          description:
            "Offers diverse programs with strengths in engineering, health sciences, and research.",
        },
      ],
    },
    acceptedExams: {
      title: "Accepted Exams for Canada",
      description:
        "Prepare for the examinations commonly required for Canadian university admission, work permits, and immigration applications.",
    },
    recommendedPrograms: {
      title: "Recommended Preparation Programs",
      description:
        "Edvantage offers flexible online programs to help you achieve the scores required for your Canadian application.",
    },
    applicationJourney: {
      title: "Application Journey",
      description:
        "A structured approach to navigating Canadian study and immigration pathways.",
      steps: [
        {
          step: 1,
          title: "Research Programs",
          description:
            "Identify universities, colleges, or immigration pathways that align with your academic and career goals.",
        },
        {
          step: 2,
          title: "Confirm Exam Requirements",
          description:
            "Verify which English proficiency tests and scores your institution or visa program requires.",
        },
        {
          step: 3,
          title: "Prepare & Take Exams",
          description:
            "Follow a structured preparation plan and achieve your target scores before application deadlines.",
        },
        {
          step: 4,
          title: "Submit Applications",
          description:
            "Apply to designated learning institutions and gather required documentation for your study permit.",
        },
        {
          step: 5,
          title: "Apply for Study Permit",
          description:
            "Submit your study permit application with proof of acceptance, finances, and language proficiency.",
        },
        {
          step: 6,
          title: "Prepare for Arrival",
          description:
            "Plan your transition to Canada and begin your academic or professional journey.",
        },
      ],
    },
    studentSuccess: {
      title: "Student Success in Canada",
      description:
        "Learners have achieved their target scores and pursued their Canadian education goals through structured preparation with Edvantage.",
      ctaLabel: "View All Success Stories",
      ctaHref: "/#success-stories",
    },
  },
};

export const australia: Destination = {
  slug: "australia",
  country: "Australia",
  heroTitle: "Prepare for Opportunities in Australia.",
  heroDescription:
    "Achieve the scores needed for Australian study, skilled migration, and professional opportunities.",
  metaTitle: "Study in Australia",
  metaDescription:
    "Achieve the scores needed for Australian study, skilled migration, and professional opportunities with expert online test preparation from Edvantage.",
  overview:
    "Australia offers high-quality education, vibrant cities, and structured skilled migration programs for international learners.",
  whyStudyHere: [
    "Internationally ranked universities and vocational institutions",
    "Strong demand for skilled professionals across industries",
    "Post-study work rights for international graduates",
    "Multicultural cities with a high standard of living",
  ],
  acceptedExams: ["ielts", "pte", "naati-ccl"],
  recommendedPrograms: ["live", "self-paced"],
  faq: [
    {
      question: "Is PTE accepted in Australia?",
      answer:
        "Yes. PTE Academic is widely accepted for Australian visa and university applications and offers fast results.",
    },
    {
      question: "Which English tests are accepted for Australian visas?",
      answer:
        "IELTS and PTE Academic are commonly accepted for student visas, skilled migration, and university admission. Requirements vary by visa subclass and institution.",
    },
    {
      question: "What is NAATI CCL and how does it relate to Australia?",
      answer:
        "The NAATI Credentialed Community Language test assesses interpreting skills and can contribute credential points toward certain Australian skilled migration visas for bilingual applicants.",
    },
    {
      question: "Can international students work in Australia while studying?",
      answer:
        "Student visa holders are generally permitted to work a limited number of hours during study periods and full-time during scheduled breaks, subject to visa conditions.",
    },
    {
      question: "Can I prepare for Australian exam requirements entirely online?",
      answer:
        "Yes. Edvantage delivers exam preparation online, including live instruction, self-paced materials, mock tests, and personalized feedback.",
    },
  ],
  cta: { ...destinationCta, title: "Prepare for Your Australia Journey." },
  landing: {
    heroCta: {
      primaryLabel: "Explore Programs",
      primaryHref: "/programs",
      secondaryLabel: "Talk to an Advisor",
      secondaryHref: "/contact",
    },
    heroVisual: {
      type: "tags",
      tags: ["Higher Education", "Permanent Residency", "Professional Growth"],
    },
    whyStudyHere: {
      title: "Why Study in Australia?",
      description:
        "Australia combines world-class education with structured immigration pathways, making it a leading choice for international students and skilled professionals.",
    },
    admissionOverview: {
      title: "Admission Overview",
      description:
        "Understanding Australian admission and visa requirements helps you prepare the right examinations and documentation for your goals.",
      highlights: [
        {
          label: "Student Visa",
          value: "Required for international students enrolling in registered courses in Australia",
        },
        {
          label: "Language Tests",
          value: "IELTS and PTE Academic commonly accepted for study and skilled migration",
        },
        {
          label: "Post-Study Work",
          value: "Eligible graduates may qualify for post-study work rights",
        },
        {
          label: "Skilled Migration",
          value: "Points-based skilled migration programs for qualified candidates",
        },
      ],
    },
    popularUniversities: {
      title: "Popular Universities",
      description:
        "Australia is home to internationally recognized institutions across diverse fields of study.",
      universities: [
        {
          name: "University of Melbourne",
          location: "Melbourne, Victoria",
          description:
            "A leading research university with strong programs across arts, sciences, and professional fields.",
        },
        {
          name: "University of Sydney",
          location: "Sydney, New South Wales",
          description:
            "One of Australia's oldest universities, known for research excellence and diverse academic offerings.",
        },
        {
          name: "Australian National University",
          location: "Canberra, ACT",
          description:
            "Renowned for research-intensive programs in policy, sciences, and international studies.",
        },
        {
          name: "University of Queensland",
          location: "Brisbane, Queensland",
          description:
            "Offers a broad range of programs with strengths in research, health sciences, and engineering.",
        },
      ],
    },
    acceptedExams: {
      title: "Accepted Exams for Australia",
      description:
        "Prepare for the examinations commonly required for Australian university admission, skilled migration, and visa applications.",
    },
    recommendedPrograms: {
      title: "Recommended Preparation Programs",
      description:
        "Edvantage offers flexible online programs to help you achieve the scores required for your Australian application.",
    },
    applicationJourney: {
      title: "Application Journey",
      description:
        "A structured approach to navigating Australian study and immigration pathways.",
      steps: [
        {
          step: 1,
          title: "Research Programs",
          description:
            "Identify universities, vocational courses, or skilled migration pathways aligned with your goals.",
        },
        {
          step: 2,
          title: "Confirm Exam Requirements",
          description:
            "Verify which English proficiency tests and scores your institution or visa program requires.",
        },
        {
          step: 3,
          title: "Prepare & Take Exams",
          description:
            "Follow a structured preparation plan and achieve your target scores before application deadlines.",
        },
        {
          step: 4,
          title: "Submit Applications",
          description:
            "Apply to registered institutions and obtain your Confirmation of Enrolment (CoE) where required.",
        },
        {
          step: 5,
          title: "Apply for Student Visa",
          description:
            "Submit your student visa application with proof of enrolment, finances, and language proficiency.",
        },
        {
          step: 6,
          title: "Prepare for Arrival",
          description:
            "Plan your transition to Australia and begin your academic or professional journey.",
        },
      ],
    },
    studentSuccess: {
      title: "Student Success in Australia",
      description:
        "Learners have achieved their target scores and pursued their Australian education goals through structured preparation with Edvantage.",
      ctaLabel: "View All Success Stories",
      ctaHref: "/#success-stories",
    },
  },
};

export const unitedStates: Destination = {
  slug: "united-states",
  country: "United States",
  heroTitle: "Prepare for Opportunities in the United States.",
  heroDescription:
    "Prepare for graduate admission and English proficiency requirements for U.S. universities.",
  metaTitle: "Study in the United States",
  metaDescription:
    "Prepare for graduate admission and English proficiency requirements for U.S. universities with expert online test preparation from Edvantage.",
  overview:
    "The United States hosts many of the world's leading universities and offers extensive opportunities for graduate and professional study.",
  whyStudyHere: [
    "Leading research universities and diverse academic programs",
    "Strong career networks and internship opportunities",
    "Home to top MBA and graduate programs globally",
    "Extensive funding and scholarship opportunities at many institutions",
  ],
  acceptedExams: ["toefl", "gre", "gmat"],
  recommendedPrograms: ["live", "one-on-one"],
  faq: [
    {
      question: "TOEFL or IELTS for U.S. universities?",
      answer:
        "Most U.S. universities accept TOEFL iBT. Some also accept IELTS. Check your target school's requirements before registering for an exam.",
    },
    {
      question: "Do I need the GRE or GMAT for U.S. graduate programs?",
      answer:
        "Many master's and doctoral programs require the GRE General Test. MBA and business programs typically require the GMAT or accept the GRE. Requirements vary by institution.",
    },
    {
      question: "What TOEFL score do U.S. universities require?",
      answer:
        "Score requirements vary by institution and program. Many universities set minimum section and overall score thresholds. Confirm requirements with your target schools.",
    },
    {
      question: "How long does exam preparation take for U.S. applications?",
      answer:
        "Preparation timelines depend on your baseline skills and target scores. Many applicants follow a structured plan over several weeks or months before their application deadlines.",
    },
    {
      question: "Can I prepare for U.S. admission exams entirely online?",
      answer:
        "Yes. Edvantage delivers TOEFL, GRE, and GMAT preparation online, including live instruction, one-on-one coaching, and personalized feedback.",
    },
  ],
  cta: { ...destinationCta, title: "Prepare for Your U.S. Journey." },
  landing: {
    heroCta: {
      primaryLabel: "Explore Programs",
      primaryHref: "/programs",
      secondaryLabel: "Talk to an Advisor",
      secondaryHref: "/contact",
    },
    heroVisual: {
      type: "stats",
      stats: [
        { label: "Language Test", value: "TOEFL iBT widely accepted" },
        { label: "Graduate Tests", value: "GRE & GMAT for admissions" },
        { label: "Programs", value: "Master's, MBA & PhD" },
        { label: "Format", value: "Varies by institution" },
      ],
    },
    whyStudyHere: {
      title: "Why Study in the United States?",
      description:
        "The United States offers unparalleled academic diversity, research opportunities, and professional networks for international students pursuing advanced education.",
    },
    admissionOverview: {
      title: "Admission Overview",
      description:
        "Understanding U.S. admission requirements helps you prepare the right examinations and application materials for your target programs.",
      highlights: [
        {
          label: "English Proficiency",
          value: "TOEFL iBT commonly required for international applicants",
        },
        {
          label: "Graduate Admission",
          value: "GRE General Test required by many master's and doctoral programs",
        },
        {
          label: "Business Schools",
          value: "GMAT or GRE accepted for MBA and business master's programs",
        },
        {
          label: "Student Visa",
          value: "F-1 visa required for full-time academic study at SEVP-certified institutions",
        },
      ],
    },
    popularUniversities: {
      title: "Popular Universities",
      description:
        "The United States is home to many of the world's most recognized universities and research institutions.",
      universities: [
        {
          name: "Massachusetts Institute of Technology",
          location: "Cambridge, Massachusetts",
          description:
            "A world-leading institution known for engineering, sciences, and technology research.",
        },
        {
          name: "Stanford University",
          location: "Stanford, California",
          description:
            "Renowned for innovation, entrepreneurship, and interdisciplinary graduate programs.",
        },
        {
          name: "Harvard University",
          location: "Cambridge, Massachusetts",
          description:
            "Offers prestigious programs across law, business, medicine, and the arts and sciences.",
        },
        {
          name: "University of California, Berkeley",
          location: "Berkeley, California",
          description:
            "A top public research university with strengths across STEM, humanities, and business.",
        },
      ],
    },
    acceptedExams: {
      title: "Accepted Exams for the United States",
      description:
        "Prepare for the examinations commonly required for U.S. university admission and graduate program applications.",
    },
    recommendedPrograms: {
      title: "Recommended Preparation Programs",
      description:
        "Edvantage offers focused online programs to help you achieve the scores required for your U.S. application.",
    },
    applicationJourney: {
      title: "Application Journey",
      description:
        "A structured approach to navigating U.S. graduate and professional program applications.",
      steps: [
        {
          step: 1,
          title: "Research Programs",
          description:
            "Identify universities and programs that align with your academic background and career goals.",
        },
        {
          step: 2,
          title: "Confirm Exam Requirements",
          description:
            "Verify TOEFL, GRE, or GMAT requirements and target scores for each program on your list.",
        },
        {
          step: 3,
          title: "Prepare & Take Exams",
          description:
            "Follow a structured preparation plan and achieve your target scores before application deadlines.",
        },
        {
          step: 4,
          title: "Submit Applications",
          description:
            "Complete application forms, essays, recommendations, and transcripts for each program.",
        },
        {
          step: 5,
          title: "Apply for Student Visa",
          description:
            "After receiving your I-20, apply for an F-1 student visa and prepare for your visa interview.",
        },
        {
          step: 6,
          title: "Prepare for Arrival",
          description:
            "Plan your transition to the United States and begin your academic program.",
        },
      ],
    },
  },
};

export const unitedKingdom: Destination = {
  slug: "united-kingdom",
  country: "United Kingdom",
  heroTitle: "Prepare for Opportunities in the United Kingdom.",
  heroDescription:
    "Meet English language and admission requirements for U.K. universities and career pathways.",
  metaTitle: "Study in the United Kingdom",
  metaDescription:
    "Meet English language and admission requirements for U.K. universities and career pathways with expert online test preparation from Edvantage.",
  overview:
    "The United Kingdom offers prestigious universities, rich academic heritage, and global career connections for international students.",
  whyStudyHere: [
    "World-renowned universities including Russell Group institutions",
    "Shorter duration for many master's programs",
    "Gateway to European and global professional networks",
    "Rich cultural heritage and diverse international student communities",
  ],
  acceptedExams: ["ielts", "pte", "gre"],
  recommendedPrograms: ["live", "self-paced"],
  faq: [
    {
      question: "What IELTS score do U.K. universities require?",
      answer:
        "Requirements vary by institution and program, typically ranging from 6.0 to 7.5 overall. Our advisors can help you set a target score based on your applications.",
    },
    {
      question: "Is PTE accepted for U.K. study visas?",
      answer:
        "Yes. PTE Academic is accepted for U.K. study visa applications and by many universities. Confirm requirements with your target institution.",
    },
    {
      question: "Do I need the GRE for U.K. graduate programs?",
      answer:
        "Some U.K. graduate programs require or recommend the GRE, particularly competitive research programs. Requirements vary by institution and field of study.",
    },
    {
      question: "What is a Student Route visa?",
      answer:
        "The Student Route visa allows international students to study at licensed U.K. sponsors. You must have an offer from an approved institution and meet English language and financial requirements.",
    },
    {
      question: "Can I prepare for U.K. exam requirements entirely online?",
      answer:
        "Yes. Edvantage delivers IELTS, PTE, and GRE preparation online, including live instruction, self-paced materials, and personalized feedback.",
    },
  ],
  cta: { ...destinationCta, title: "Prepare for Your U.K. Journey." },
  landing: {
    heroCta: {
      primaryLabel: "Explore Programs",
      primaryHref: "/programs",
      secondaryLabel: "Talk to an Advisor",
      secondaryHref: "/contact",
    },
    heroVisual: {
      type: "tags",
      tags: ["World-Class Universities", "Career Advancement", "Global Networks"],
    },
    whyStudyHere: {
      title: "Why Study in the United Kingdom?",
      description:
        "The United Kingdom combines centuries of academic tradition with globally connected career opportunities, making it a premier destination for international students.",
    },
    admissionOverview: {
      title: "Admission Overview",
      description:
        "Understanding U.K. admission and visa requirements helps you prepare the right examinations and documentation for your goals.",
      highlights: [
        {
          label: "Student Route Visa",
          value: "Required for international students at licensed U.K. education providers",
        },
        {
          label: "Language Tests",
          value: "IELTS and PTE Academic commonly accepted for study visa applications",
        },
        {
          label: "Graduate Programs",
          value: "GRE may be required or recommended for select research programs",
        },
        {
          label: "CAS Requirement",
          value: "Confirmation of Acceptance for Studies required before visa application",
        },
      ],
    },
    popularUniversities: {
      title: "Popular Universities",
      description:
        "The United Kingdom is home to some of the world's most prestigious and historically significant universities.",
      universities: [
        {
          name: "University of Oxford",
          location: "Oxford, England",
          description:
            "One of the world's oldest universities, renowned for humanities, sciences, and professional programs.",
        },
        {
          name: "University of Cambridge",
          location: "Cambridge, England",
          description:
            "A leading research institution with globally recognized programs across disciplines.",
        },
        {
          name: "Imperial College London",
          location: "London, England",
          description:
            "Specializes in science, engineering, medicine, and business with a strong research focus.",
        },
        {
          name: "University College London",
          location: "London, England",
          description:
            "A multidisciplinary university offering diverse undergraduate and graduate programs.",
        },
      ],
    },
    acceptedExams: {
      title: "Accepted Exams for the United Kingdom",
      description:
        "Prepare for the examinations commonly required for U.K. university admission and Student Route visa applications.",
    },
    recommendedPrograms: {
      title: "Recommended Preparation Programs",
      description:
        "Edvantage offers flexible online programs to help you achieve the scores required for your U.K. application.",
    },
    applicationJourney: {
      title: "Application Journey",
      description:
        "A structured approach to navigating U.K. study and visa applications.",
      steps: [
        {
          step: 1,
          title: "Research Programs",
          description:
            "Identify universities and courses that align with your academic background and career goals.",
        },
        {
          step: 2,
          title: "Confirm Exam Requirements",
          description:
            "Verify IELTS, PTE, or GRE requirements and target scores for your chosen programs.",
        },
        {
          step: 3,
          title: "Prepare & Take Exams",
          description:
            "Follow a structured preparation plan and achieve your target scores before application deadlines.",
        },
        {
          step: 4,
          title: "Submit Applications",
          description:
            "Apply through UCAS for undergraduate programs or directly to universities for postgraduate study.",
        },
        {
          step: 5,
          title: "Apply for Student Route Visa",
          description:
            "Obtain your CAS from your institution and submit your Student Route visa application.",
        },
        {
          step: 6,
          title: "Prepare for Arrival",
          description:
            "Plan your transition to the United Kingdom and begin your academic program.",
        },
      ],
    },
  },
};

export const newZealand: Destination = {
  slug: "new-zealand",
  country: "New Zealand",
  heroTitle: "Prepare for Opportunities in New Zealand.",
  heroDescription:
    "Prepare for examinations supporting education, immigration, and professional goals in New Zealand.",
  metaTitle: "Study in New Zealand",
  metaDescription:
    "Prepare for examinations supporting education, immigration, and professional goals in New Zealand with expert online test preparation from Edvantage.",
  overview:
    "New Zealand combines quality education, safety, and lifestyle appeal with clear pathways for international students and skilled migrants.",
  whyStudyHere: [
    "High-quality education in a welcoming environment",
    "Post-study work and residency pathways for graduates",
    "Growing demand for skilled professionals in key sectors",
    "Safe, scenic environment with a strong work-life balance",
  ],
  acceptedExams: ["ielts", "pte", "toefl"],
  recommendedPrograms: ["live", "self-paced"],
  faq: [
    {
      question: "Which tests are accepted for New Zealand visas?",
      answer:
        "IELTS and PTE Academic are commonly accepted for student visas and residence applications. TOEFL iBT is also accepted by many institutions. Requirements depend on your visa category.",
    },
    {
      question: "What IELTS score is required for New Zealand?",
      answer:
        "Score requirements vary by institution and visa type. Universities and immigration authorities each set their own minimum thresholds.",
    },
    {
      question: "Can international students work in New Zealand?",
      answer:
        "Eligible student visa holders may work a limited number of hours during the academic year and full-time during scheduled breaks, subject to visa conditions.",
    },
    {
      question: "Are there post-study work options in New Zealand?",
      answer:
        "Eligible international graduates may apply for a post-study work visa, allowing them to gain work experience in New Zealand after completing their qualification.",
    },
    {
      question: "Can I prepare for New Zealand exam requirements entirely online?",
      answer:
        "Yes. Edvantage delivers IELTS, PTE, and TOEFL preparation online, including live instruction, self-paced materials, and personalized feedback.",
    },
  ],
  cta: { ...destinationCta, title: "Prepare for Your New Zealand Journey." },
  landing: {
    heroCta: {
      primaryLabel: "Explore Programs",
      primaryHref: "/programs",
      secondaryLabel: "Talk to an Advisor",
      secondaryHref: "/contact",
    },
    heroVisual: {
      type: "tags",
      tags: ["Quality Education", "Immigration Pathways", "Lifestyle"],
    },
    whyStudyHere: {
      title: "Why Study in New Zealand?",
      description:
        "New Zealand offers a balanced combination of academic quality, lifestyle appeal, and clear pathways for international students and skilled migrants.",
    },
    admissionOverview: {
      title: "Admission Overview",
      description:
        "Understanding New Zealand admission and visa requirements helps you prepare the right examinations and documentation for your goals.",
      highlights: [
        {
          label: "Student Visa",
          value: "Required for international students enrolling in approved New Zealand courses",
        },
        {
          label: "Language Tests",
          value: "IELTS, PTE Academic, and TOEFL iBT commonly accepted",
        },
        {
          label: "Post-Study Work",
          value: "Eligible graduates may qualify for post-study work visas",
        },
        {
          label: "Skilled Migration",
          value: "Residence pathways available for skilled workers meeting criteria",
        },
      ],
    },
    popularUniversities: {
      title: "Popular Universities",
      description:
        "New Zealand is home to internationally recognized institutions offering quality education across diverse fields.",
      universities: [
        {
          name: "University of Auckland",
          location: "Auckland",
          description:
            "New Zealand's largest university, offering a comprehensive range of undergraduate and postgraduate programs.",
        },
        {
          name: "Victoria University of Wellington",
          location: "Wellington",
          description:
            "Known for programs in law, humanities, sciences, and public policy.",
        },
        {
          name: "University of Otago",
          location: "Dunedin",
          description:
            "New Zealand's oldest university with strengths in health sciences, humanities, and research.",
        },
        {
          name: "Massey University",
          location: "Palmerston North",
          description:
            "Offers diverse programs with campuses across the North Island and strong vocational pathways.",
        },
      ],
    },
    acceptedExams: {
      title: "Accepted Exams for New Zealand",
      description:
        "Prepare for the examinations commonly required for New Zealand university admission and visa applications.",
    },
    recommendedPrograms: {
      title: "Recommended Preparation Programs",
      description:
        "Edvantage offers flexible online programs to help you achieve the scores required for your New Zealand application.",
    },
    applicationJourney: {
      title: "Application Journey",
      description:
        "A structured approach to navigating New Zealand study and immigration pathways.",
      steps: [
        {
          step: 1,
          title: "Research Programs",
          description:
            "Identify universities, institutes, or immigration pathways aligned with your academic and career goals.",
        },
        {
          step: 2,
          title: "Confirm Exam Requirements",
          description:
            "Verify which English proficiency tests and scores your institution or visa program requires.",
        },
        {
          step: 3,
          title: "Prepare & Take Exams",
          description:
            "Follow a structured preparation plan and achieve your target scores before application deadlines.",
        },
        {
          step: 4,
          title: "Submit Applications",
          description:
            "Apply to your chosen institution and obtain your offer of place.",
        },
        {
          step: 5,
          title: "Apply for Student Visa",
          description:
            "Submit your student visa application with proof of enrolment, finances, and language proficiency.",
        },
        {
          step: 6,
          title: "Prepare for Arrival",
          description:
            "Plan your transition to New Zealand and begin your academic or professional journey.",
        },
      ],
    },
  },
};

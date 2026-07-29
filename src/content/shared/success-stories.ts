export interface FeaturedStoryContent {
  name: string;
  country: string;
  exam: string;
  result: string;
  story: string;
  tags: string[];
}

export interface CompactStoryContent {
  name: string;
  country: string;
  exam: string;
  result: string;
  quote: string;
}

export const featuredStory: FeaturedStoryContent = {
  name: "Sarah K.",
  country: "India",
  exam: "IELTS Academic",
  result: "Band 8.0",
  story:
    "Before joining Edvantage, I struggled to stay consistent with my preparation. The personalized study plan, realistic mock exams, and continuous instructor support helped me achieve the score required for my master's application.",
  tags: ["IELTS", "Canada", "Master's Admission"],
};

export const compactStories: CompactStoryContent[] = [
  {
    name: "Ahmed R.",
    country: "Egypt",
    exam: "GRE",
    result: "326",
    quote: "Excellent structured preparation.",
  },
  {
    name: "Emily L.",
    country: "Australia",
    exam: "PTE",
    result: "79",
    quote: "The mock exams made all the difference.",
  },
  {
    name: "Lucas M.",
    country: "Brazil",
    exam: "TOEFL",
    result: "108",
    quote: "I felt fully prepared on exam day.",
  },
  {
    name: "Priya S.",
    country: "India",
    exam: "IELTS General",
    result: "Band 7.5",
    quote: "Structured feedback on writing made the biggest difference.",
  },
  {
    name: "James T.",
    country: "Philippines",
    exam: "IELTS Academic",
    result: "Band 7.0",
    quote: "Live classes kept me accountable throughout preparation.",
  },
];

export function getStoriesForExam(examTitle: string, limit = 3): CompactStoryContent[] {
  const normalized = examTitle.toLowerCase();
  const featuredMatch = featuredStory.exam.toLowerCase().includes(normalized)
    ? [
        {
          name: featuredStory.name,
          country: featuredStory.country,
          exam: featuredStory.exam,
          result: featuredStory.result,
          quote:
            "The personalized study plan and mock exams helped me achieve my target score.",
        },
      ]
    : [];

  const matching = compactStories.filter((story) =>
    story.exam.toLowerCase().includes(normalized),
  );

  const combined = [...featuredMatch, ...matching];
  const unique = combined.filter(
    (story, index, array) =>
      array.findIndex((item) => item.name === story.name) === index,
  );

  return unique.slice(0, limit);
}

export function getProgramSuccessStories(limit = 3): CompactStoryContent[] {
  const featured = [
    {
      name: featuredStory.name,
      country: featuredStory.country,
      exam: featuredStory.exam,
      result: featuredStory.result,
      quote:
        "Structured preparation with expert guidance helped me achieve my target score.",
    },
  ];

  const combined = [...featured, ...compactStories];
  const unique = combined.filter(
    (story, index, array) =>
      array.findIndex((item) => item.name === story.name) === index,
  );

  return unique.slice(0, limit);
}

export function getStoriesForDestination(
  country: string,
  limit = 3,
): CompactStoryContent[] {
  const normalized = country.toLowerCase();

  const featuredMatch = featuredStory.tags.some(
    (tag) => tag.toLowerCase() === normalized,
  )
    ? [
        {
          name: featuredStory.name,
          country: featuredStory.country,
          exam: featuredStory.exam,
          result: featuredStory.result,
          quote:
            "The personalized study plan and mock exams helped me achieve my target score.",
        },
      ]
    : [];

  const matching = compactStories.filter((story) =>
    story.country.toLowerCase().includes(normalized),
  );

  const combined = [...featuredMatch, ...matching];
  const unique = combined.filter(
    (story, index, array) =>
      array.findIndex((item) => item.name === story.name) === index,
  );

  return unique.slice(0, limit);
}

export const successStoriesPreview = {
  badge: "SUCCESS STORIES",
  title: "Real Learners. Real Results.",
  description:
    "Every learner has a unique journey. Explore how students achieved their target scores through structured preparation, expert guidance, and consistent practice with Edvantage.",
  ctaLabel: "View Success Stories",
  ctaHref: "/#success-stories",
};

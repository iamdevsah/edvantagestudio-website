export type { CtaContent, FaqItem, ListingPageContent } from "./types";
export type { StaticPageContent, StaticPageSlug } from "./pages";

export { defaultCta, defaultFaq } from "./defaults";
export {
  aboutPage,
  contactPage,
  getStaticPageBySlug,
  privacyPolicyPage,
  resourcesPage,
  staticPages,
  termsPage,
} from "./pages";
export type { CompactStoryContent, FeaturedStoryContent } from "./success-stories";
export {
  compactStories,
  featuredStory,
  getProgramSuccessStories,
  getStoriesForDestination,
  getStoriesForExam,
  successStoriesPreview,
} from "./success-stories";

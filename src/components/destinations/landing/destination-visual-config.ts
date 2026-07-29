import type { DestinationSlug } from "@/content/destinations";

export const destinationVisualConfig: Record<
  DestinationSlug,
  {
    tags: string[];
    accent: {
      gradient: string;
      glow: string;
      illustration: string;
    };
  }
> = {
  canada: {
    tags: ["Study Abroad", "Skilled Migration", "Work Permits"],
    accent: {
      gradient: "from-red-500/[0.06] via-white to-red-400/[0.04]",
      glow: "bg-red-400/15",
      illustration: "text-red-400/50",
    },
  },
  australia: {
    tags: ["Higher Education", "Permanent Residency", "Professional Growth"],
    accent: {
      gradient: "from-emerald-500/[0.07] via-white to-amber-400/[0.05]",
      glow: "bg-emerald-400/15",
      illustration: "text-emerald-500/45",
    },
  },
  "united-states": {
    tags: ["Graduate Programs", "Research Careers", "Global Mobility"],
    accent: {
      gradient: "from-blue-600/[0.07] via-white to-indigo-400/[0.04]",
      glow: "bg-blue-500/15",
      illustration: "text-blue-500/45",
    },
  },
  "united-kingdom": {
    tags: ["World-Class Universities", "Career Advancement", "Global Networks"],
    accent: {
      gradient: "from-indigo-700/[0.06] via-white to-red-400/[0.04]",
      glow: "bg-indigo-500/12",
      illustration: "text-indigo-500/45",
    },
  },
  "new-zealand": {
    tags: ["Quality Education", "Immigration Pathways", "Lifestyle"],
    accent: {
      gradient: "from-slate-600/[0.06] via-white to-teal-400/[0.05]",
      glow: "bg-teal-400/12",
      illustration: "text-teal-600/45",
    },
  },
};

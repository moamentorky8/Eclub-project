import { z } from "zod";
import { committees, events, workshops } from "@/lib/data";
import { plainTextSchema } from "@/lib/input";

export const recommendationInputSchema = z.object({
  interests: plainTextSchema(800).pipe(
    z.string().min(3, "Tell us at least one interest so we can help."),
  ),
  experience: z.enum(["beginner", "intermediate", "advanced"]),
});

export type RecommendationInput = z.infer<typeof recommendationInputSchema>;

export const recommendationResponseSchema = z.object({
  summary: z.string().trim().min(10).max(500),
  recommendations: z
    .array(
      z
        .object({
          catalogId: z.string(),
          reason: z.string().trim().min(10).max(500),
          nextStep: z.string().trim().min(3).max(200),
        })
        .strict(),
    )
    .length(3),
});

export type RecommendationResponse = z.infer<typeof recommendationResponseSchema>;
export type RecommendationKind = "event" | "workshop" | "committee";

type CatalogItem = {
  catalogId: string;
  referenceId: string;
  kind: RecommendationKind;
  title: string;
  description: string;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const recommendationCatalog: CatalogItem[] = [
  ...events.map((event) => ({
    catalogId: `event:${event.id}`,
    referenceId: event.id,
    kind: "event" as const,
    title: event.title,
    description: `${event.summary} Scheduled for ${event.date}, ${event.time}, at ${event.location}. Category: ${event.category}.`,
  })),
  ...workshops.map((workshop) => ({
    catalogId: `workshop:${slugify(workshop.title)}`,
    referenceId: slugify(workshop.title),
    kind: "workshop" as const,
    title: workshop.title,
    description: `${workshop.desc} ${workshop.when}.`,
  })),
  ...committees.map((committee) => ({
    catalogId: `committee:${slugify(committee.name)}`,
    referenceId: committee.name,
    kind: "committee" as const,
    title: committee.name,
    description: `${committee.desc} Roles: ${committee.roles.join(", ")}.`,
  })),
];

const catalogById = new Map(recommendationCatalog.map((item) => [item.catalogId, item]));

export function hydrateRecommendations(response: RecommendationResponse) {
  return {
    summary: response.summary,
    recommendations: response.recommendations.flatMap((recommendation) => {
      const item = catalogById.get(recommendation.catalogId);
      if (!item) return [];
      return [
        {
          ...item,
          reason: recommendation.reason,
          nextStep: recommendation.nextStep,
        },
      ];
    }),
  };
}

export type HydratedRecommendations = ReturnType<typeof hydrateRecommendations>;
export type HydratedRecommendation = HydratedRecommendations["recommendations"][number];

/* ------------------------------------------------------------------ */
/* Local recommendation engine: matches interests against club data.   */
/* Runs entirely in the browser — no external service is required.     */
/* ------------------------------------------------------------------ */

type Topic = { label: string; words: string[] };

const topics: Record<string, Topic[]> = {
  "event:web-bootcamp": [
    {
      label: "web development",
      words: [
        "web",
        "website",
        "frontend",
        "front-end",
        "front end",
        "react",
        "html",
        "css",
        "javascript",
        "js",
        "ui",
        "app",
        "ويب",
        "موقع",
        "مواقع",
        "فرونت",
      ],
    },
    {
      label: "coding",
      words: ["code", "coding", "programming", "developer", "development", "برمجة", "كود"],
    },
  ],
  "event:ai-talk": [
    {
      label: "AI & machine learning",
      words: [
        "ai",
        "artificial",
        "intelligence",
        "machine learning",
        "ml",
        "deep learning",
        "ذكاء",
        "الذكاء",
      ],
    },
    { label: "data", words: ["data", "analytics", "بيانات"] },
    {
      label: "industry & careers",
      words: [
        "industry",
        "career",
        "job",
        "talk",
        "speaker",
        "company",
        "companies",
        "شغل",
        "وظيفة",
      ],
    },
  ],
  "event:iot-hack": [
    {
      label: "IoT & hardware",
      words: [
        "iot",
        "hardware",
        "sensor",
        "sensors",
        "embedded",
        "smart",
        "arduino",
        "robot",
        "robotics",
        "electronics",
        "circuit",
        "روبوت",
        "الكترونيات",
        "إلكترونيات",
      ],
    },
    {
      label: "hackathons",
      words: [
        "hackathon",
        "hack",
        "compete",
        "competition",
        "challenge",
        "prototype",
        "هاكاثون",
        "مسابقة",
        "مسابقات",
      ],
    },
  ],
  "event:media-night": [
    {
      label: "design",
      words: [
        "design",
        "designer",
        "ui/ux",
        "ux",
        "ui",
        "graphic",
        "poster",
        "figma",
        "portfolio",
        "creative",
        "art",
        "تصميم",
        "جرافيك",
      ],
    },
    {
      label: "media & networking",
      words: ["media", "video", "photo", "photography", "networking", "فيديو", "تصوير", "ميديا"],
    },
  ],
  "workshop:git-github-essentials": [
    {
      label: "Git & GitHub",
      words: [
        "git",
        "github",
        "version control",
        "open source",
        "collaboration",
        "teamwork",
        "devops",
      ],
    },
  ],
  "workshop:python-for-data-science": [
    {
      label: "Python & data science",
      words: [
        "python",
        "pandas",
        "data science",
        "data analysis",
        "analysis",
        "visualization",
        "dataset",
        "data",
        "بايثون",
        "بيانات",
      ],
    },
    { label: "AI & machine learning", words: ["machine learning", "ml", "ai", "ذكاء"] },
  ],
  "workshop:community-tech-day": [
    {
      label: "teaching & community",
      words: [
        "teach",
        "teaching",
        "volunteer",
        "community",
        "kids",
        "children",
        "school",
        "mentor",
        "mentoring",
        "impact",
        "تعليم",
        "تطوع",
        "اطفال",
        "أطفال",
      ],
    },
  ],
  "committee:web-software": [
    {
      label: "web development",
      words: [
        "web",
        "software",
        "frontend",
        "backend",
        "qa",
        "testing",
        "app",
        "apps",
        "react",
        "node",
        "api",
        "ويب",
        "برمجة",
      ],
    },
  ],
  "committee:ai-data": [
    {
      label: "AI & machine learning",
      words: [
        "ai",
        "machine learning",
        "ml",
        "data",
        "research",
        "analysis",
        "analytics",
        "deep learning",
        "ذكاء",
        "بيانات",
      ],
    },
  ],
  "committee:hardware-iot": [
    {
      label: "IoT & hardware",
      words: [
        "hardware",
        "iot",
        "embedded",
        "circuit",
        "circuits",
        "robot",
        "robotics",
        "arduino",
        "electronics",
        "sensor",
        "روبوت",
        "الكترونيات",
        "إلكترونيات",
      ],
    },
  ],
  "committee:media-events": [
    {
      label: "media & events",
      words: [
        "media",
        "event",
        "events",
        "video",
        "photo",
        "photography",
        "design",
        "graphic",
        "logistics",
        "organize",
        "organizing",
        "تصميم",
        "تصوير",
        "فيديو",
        "فعاليات",
      ],
    },
  ],
  "committee:public-relations": [
    {
      label: "public relations",
      words: [
        "pr",
        "public relations",
        "social media",
        "marketing",
        "sponsor",
        "sponsors",
        "partnership",
        "partnerships",
        "outreach",
        "speaking",
        "public speaking",
        "communication",
        "تسويق",
        "علاقات",
      ],
    },
  ],
};

// Gentle nudges so the shortlist suits the visitor's level when interests tie.
const levelPreference: Record<RecommendationInput["experience"], Record<string, number>> = {
  beginner: {
    "event:web-bootcamp": 1.5,
    "workshop:git-github-essentials": 1.2,
    "workshop:community-tech-day": 0.8,
    "event:media-night": 0.6,
  },
  intermediate: {
    "workshop:python-for-data-science": 1,
    "event:ai-talk": 0.8,
    "event:iot-hack": 0.8,
    "workshop:git-github-essentials": 0.6,
  },
  advanced: {
    "event:iot-hack": 1.5,
    "event:ai-talk": 1,
    "workshop:python-for-data-science": 0.8,
  },
};

const nextSteps: Record<RecommendationKind, string> = {
  event: "Open the event page, check the agenda, and save the date.",
  workshop: "Register your interest so we can notify you when seats open.",
  committee: "Read about the roles and tell us which one you would like to join.",
};

const experienceNote: Record<RecommendationInput["experience"], string> = {
  beginner: "It is friendly to people who are just starting.",
  intermediate: "It fits well if you already know the basics.",
  advanced: "It gives you room to take on a bigger challenge.",
};

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function containsWord(text: string, word: string) {
  // Short Latin words (e.g. "ai", "ui", "js") must match as whole words;
  // longer words and Arabic words also match as prefixes (web -> website).
  const isLatin = /^[a-z0-9/\-\s]+$/.test(word);
  if (!isLatin) return text.includes(word);
  const pattern = word.length <= 3 ? `\\b${escapeRegExp(word)}\\b` : `\\b${escapeRegExp(word)}`;
  return new RegExp(pattern, "i").test(text);
}

function shortDescription(description: string) {
  return (description.split(" Scheduled for")[0] ?? description).split(" Roles:")[0] ?? description;
}

function joinLabels(labels: string[]) {
  if (labels.length <= 1) return labels[0] ?? "";
  if (labels.length === 2) return `${labels[0]} and ${labels[1]}`;
  return `${labels.slice(0, -1).join(", ")}, and ${labels[labels.length - 1]}`;
}

export function buildRecommendations(input: RecommendationInput): HydratedRecommendations {
  const text = input.interests.toLowerCase();

  const scored = recommendationCatalog
    // Past workshops can no longer be joined, so they are not suggested.
    .filter((item) => !(item.kind === "workshop" && !topics[item.catalogId]))
    .map((item) => {
      const topicMatches = (topics[item.catalogId] ?? []).map((topic) => ({
        topic,
        keywordHits: topic.words.filter((word) => containsWord(text, word)).length,
      }));
      const matched = topicMatches
        .filter(({ keywordHits }) => keywordHits > 0)
        .map(({ topic }) => topic);
      const keywordHits = topicMatches.reduce((sum, topic) => sum + topic.keywordHits, 0);
      const score =
        matched.length * 3 +
        Math.min(keywordHits, 4) +
        (levelPreference[input.experience][item.catalogId] ?? 0);
      return { item, matched, score, hasMatch: matched.length > 0 };
    })
    .sort((a, b) => b.score - a.score);

  // Prefer a useful mix: best overall, then best of each other kind, then fill.
  const picks: typeof scored = [];
  const take = (entry: (typeof scored)[number] | undefined) => {
    if (entry && !picks.includes(entry)) picks.push(entry);
  };
  const matches = scored.filter((entry) => entry.hasMatch);
  const pool = matches.length >= 3 ? matches : scored;
  take(pool[0]);
  for (const kind of ["event", "workshop", "committee"] as const) {
    if (picks.length >= 3) break;
    if (picks.some((pick) => pick.item.kind === kind)) continue;
    take(pool.find((entry) => entry.item.kind === kind && (entry.hasMatch || matches.length < 3)));
  }
  for (const entry of pool) {
    if (picks.length >= 3) break;
    take(entry);
  }
  for (const entry of scored) {
    if (picks.length >= 3) break;
    take(entry);
  }

  const allLabels = Array.from(new Set(picks.flatMap((pick) => pick.matched.map((m) => m.label))));
  const summary = allLabels.length
    ? `Based on your interest in ${joinLabels(allLabels.slice(0, 3))} and your ${input.experience} level, these are the club activities we think suit you best.`
    : `We couldn’t find an exact match for those words, so here is a friendly starting mix that suits a ${input.experience} level.`;

  return {
    summary,
    recommendations: picks.slice(0, 3).map(({ item, matched }) => {
      const reason = matched.length
        ? `This matches your interest in ${joinLabels(matched.map((m) => m.label))}. ${shortDescription(item.description)} ${experienceNote[input.experience]}`
        : `${shortDescription(item.description)} ${experienceNote[input.experience]}`;
      return {
        ...item,
        reason: reason.replace(/\s+/g, " ").trim(),
        nextStep: nextSteps[item.kind],
      };
    }),
  };
}

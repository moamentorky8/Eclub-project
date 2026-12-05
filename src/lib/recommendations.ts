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

import { describe, expect, it } from "vitest";
import {
  buildRecommendations,
  hydrateRecommendations,
  recommendationInputSchema,
  recommendationResponseSchema,
} from "@/lib/recommendations";

describe("Activity recommendations", () => {
  it("requires a meaningful interest and a supported experience level", () => {
    expect(
      recommendationInputSchema.safeParse({ interests: "ai", experience: "beginner" }).success,
    ).toBe(false);
    expect(
      recommendationInputSchema.safeParse({ interests: "Machine learning", experience: "expert" })
        .success,
    ).toBe(false);
    expect(
      recommendationInputSchema.safeParse({ interests: "Machine learning", experience: "beginner" })
        .success,
    ).toBe(true);
  });

  it("rejects interests longer than 800 characters", () => {
    const result = recommendationInputSchema.safeParse({
      interests: "a".repeat(801),
      experience: "advanced",
    });
    expect(result.success).toBe(false);
  });

  it("keeps only recommendations that reference the real club catalog", () => {
    const response = recommendationResponseSchema.parse({
      summary: "These activities match your interest in building modern web interfaces.",
      recommendations: [
        {
          catalogId: "event:web-bootcamp",
          reason: "You will practice React by building a complete app.",
          nextStep: "Open the event details.",
        },
        {
          catalogId: "committee:web-software",
          reason: "The committee gives you a community for continued practice.",
          nextStep: "Explore the committee.",
        },
        {
          catalogId: "event:not-a-real-event",
          reason: "This unknown item must never reach the visitor UI.",
          nextStep: "Ignore this item.",
        },
      ],
    });

    const hydrated = hydrateRecommendations(response);
    expect(hydrated.recommendations.map((item) => item.catalogId)).toEqual([
      "event:web-bootcamp",
      "committee:web-software",
    ]);
    expect(hydrated.recommendations[0]?.title).toBe("Frontend Bootcamp: React from Zero");
  });

  it("recommends three real catalog items that match the visitor's interests", () => {
    const ai = buildRecommendations({
      interests: "AI & machine learning",
      experience: "intermediate",
    });
    expect(ai.recommendations).toHaveLength(3);
    const ids = ai.recommendations.map((item) => item.catalogId);
    expect(ids).toContain("event:ai-talk");
    expect(ids).toContain("committee:ai-data");
    expect(new Set(ids).size).toBe(3);

    const web = buildRecommendations({
      interests: "I like building websites with React",
      experience: "beginner",
    });
    expect(web.recommendations[0]?.catalogId).toBe("event:web-bootcamp");

    const hardware = buildRecommendations({ interests: "Robotics & IoT", experience: "advanced" });
    expect(hardware.recommendations.map((item) => item.catalogId)).toContain(
      "committee:hardware-iot",
    );
  });

  it("still returns three suggestions when nothing matches", () => {
    const result = buildRecommendations({
      interests: "cooking and football",
      experience: "beginner",
    });
    expect(result.recommendations).toHaveLength(3);
    expect(result.summary.length).toBeGreaterThan(10);
  });

  it("understands Arabic interests", () => {
    const result = buildRecommendations({
      interests: "بحب التصميم والجرافيك",
      experience: "beginner",
    });
    expect(result.recommendations.map((item) => item.catalogId)).toContain("event:media-night");
  });
});

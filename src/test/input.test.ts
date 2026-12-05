import { describe, expect, it } from "vitest";
import { contactSchema, registerSchema, registrationSearchSchema } from "@/lib/validation";
import { recommendationInputSchema } from "@/lib/recommendations";

const registration = {
  fullName: "Ahmed Tarek",
  universityId: "2023001",
  email: "ahmed@example.com",
  phone: "01012345678",
  event: "ai-talk",
  committee: "AI & Data",
};

describe("User input validation", () => {
  it("normalizes names and trims contact addresses", () => {
    const result = registerSchema.parse({
      ...registration,
      fullName: "  Ahmed   Tarek  ",
      email: "  ahmed@example.com  ",
    });
    expect(result.fullName).toBe("Ahmed Tarek");
    expect(result.email).toBe("ahmed@example.com");
  });

  it("rejects HTML in every free-text form", () => {
    expect(registerSchema.safeParse({ ...registration, fullName: "<b>Ahmed</b>" }).success).toBe(
      false,
    );
    expect(
      contactSchema.safeParse({
        name: "Ahmed",
        email: "ahmed@example.com",
        message: "<script>alert(1)</script>",
      }).success,
    ).toBe(false);
    expect(
      recommendationInputSchema.safeParse({
        interests: "<img src=x onerror=alert(1)>",
        experience: "beginner",
      }).success,
    ).toBe(false);
  });

  it("rejects hidden control characters", () => {
    expect(
      registerSchema.safeParse({ ...registration, fullName: "Ahmed\u0000Tarek" }).success,
    ).toBe(false);
    expect(
      recommendationInputSchema.safeParse({ interests: "Robotics\u0007", experience: "beginner" })
        .success,
    ).toBe(false);
  });

  it("preserves Arabic, newlines, and ordinary comparison text", () => {
    const result = contactSchema.parse({
      name: "  مؤمن عبد الفتاح  ",
      email: "ahmed@example.com",
      message: "  أحب البرمجة\r\nLearning when x < 10  ",
    });
    expect(result.name).toBe("مؤمن عبد الفتاح");
    expect(result.message).toBe("أحب البرمجة\nLearning when x < 10");
  });

  it("rejects unknown event IDs", () => {
    expect(registerSchema.safeParse({ ...registration, event: "invented-event" }).success).toBe(
      false,
    );
  });

  it("rejects unknown committees", () => {
    expect(
      registerSchema.safeParse({ ...registration, committee: "invented-committee" }).success,
    ).toBe(false);
  });

  it("discards invalid event query values but preserves known IDs", () => {
    expect(registrationSearchSchema.parse({ event: "<script>" }).event).toBeUndefined();
    expect(registrationSearchSchema.parse({ event: "ai-talk" }).event).toBe("ai-talk");
  });

  it("bounds raw input before normalization", () => {
    expect(
      recommendationInputSchema.safeParse({
        interests: `${" ".repeat(800)}AI tools`,
        experience: "beginner",
      }).success,
    ).toBe(false);
  });
});

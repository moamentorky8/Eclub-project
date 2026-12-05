import { describe, expect, it } from "vitest";
import { registerSchema } from "@/lib/validation";

const ok = {
  fullName: "Ahmed Tarek",
  universityId: "2023001",
  email: "a@b.com",
  phone: "01012345678",
  event: "ai-talk",
  committee: "AI & Data",
};
describe("registration", () => {
  it("accepts a valid form", () => expect(registerSchema.safeParse(ok).success).toBe(true));
  it("rejects a missing event", () =>
    expect(registerSchema.safeParse({ ...ok, event: "" }).success).toBe(false));
  it("rejects a bad phone", () =>
    expect(registerSchema.safeParse({ ...ok, phone: "123" }).success).toBe(false));
});

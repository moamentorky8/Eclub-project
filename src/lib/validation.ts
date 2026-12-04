import { z } from "zod";

export const registerSchema = z.object({
  fullName: z.string().trim().min(3, "Full name must be at least 3 characters").max(100),
  universityId: z.string().trim().regex(/^\d{6,10}$/, "University ID must be 6–10 digits"),
  email: z.string().trim().email("Enter a valid email address").max(255),
  phone: z.string().trim().regex(/^01[0125]\d{8}$/, "Enter a valid Egyptian mobile number (e.g. 01012345678)"),
  event: z.string().min(1, "Please select an event"),
  committee: z.string().min(1, "Please select a committee"),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000),
});

export function fieldErrors(err: z.ZodError) {
  const out: Record<string, string> = {};
  for (const i of err.issues) { const k = String(i.path[0]); if (!out[k]) out[k] = i.message; }
  return out;
}

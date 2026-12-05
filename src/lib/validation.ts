import { z } from "zod";
import { committees, events } from "@/lib/data";
import { plainTextSchema } from "@/lib/input";

const nameSchema = (minimum: number, message: string) =>
  plainTextSchema(100)
    .transform((value) => value.replace(/\s+/gu, " "))
    .pipe(z.string().min(minimum, message));

const emailSchema = plainTextSchema(255).pipe(z.string().email("Enter a valid email address"));

const eventSchema = z
  .string()
  .max(100)
  .refine(
    (value) => events.some((event) => event.id === value),
    "Please select an event from the list",
  );

export const registrationSearchSchema = z.object({
  event: eventSchema.optional().catch(undefined),
});

export const registerSchema = z.object({
  fullName: nameSchema(3, "Full name must be at least 3 characters"),
  universityId: plainTextSchema(10).pipe(
    z.string().regex(/^\d{6,10}$/, "University ID must be 6–10 digits"),
  ),
  email: emailSchema,
  phone: plainTextSchema(20).pipe(
    z.string().regex(/^01[0125]\d{8}$/, "Enter a valid Egyptian mobile number (e.g. 01012345678)"),
  ),
  event: eventSchema,
  committee: z
    .string()
    .max(100)
    .refine(
      (value) => committees.some((committee) => committee.name === value),
      "Please select a committee from the list",
    ),
});

export const contactSchema = z.object({
  name: nameSchema(2, "Name is required"),
  email: emailSchema,
  message: plainTextSchema(1000).pipe(z.string().min(10, "Message must be at least 10 characters")),
});

export function fieldErrors(err: z.ZodError) {
  const out: Record<string, string> = {};
  for (const i of err.issues) {
    const k = String(i.path[0]);
    if (!out[k]) out[k] = i.message;
  }
  return out;
}

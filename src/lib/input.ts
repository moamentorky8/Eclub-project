import { z } from "zod";

export function normalizeText(value: string) {
  return value.normalize("NFC").replace(/\r\n?/g, "\n").trim();
}

export function plainTextSchema(maxLength: number) {
  return z
    .string()
    .max(maxLength)
    .transform(normalizeText)
    .refine(
      (value) =>
        !Array.from(value).some((character) => {
          const code = character.charCodeAt(0);
          return code === 127 || (code < 32 && code !== 9 && code !== 10);
        }),
      "Remove unsupported control characters.",
    )
    .refine((value) => !/<\/?[a-z][^>]*>/iu.test(value), "Use plain text, without HTML tags.");
}

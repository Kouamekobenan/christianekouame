import { z } from "zod";

export const contactNeedValues = [
  "advisory",
  "outsourcing",
  "compensation",
  "audit",
  "academy",
  "other",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  company: z.string().trim().min(1).max(140),
  need: z.enum(contactNeedValues),
  message: z.string().trim().min(15).max(3000),
  consent: z.literal(true),
  // Honeypot field — must stay empty
  website: z.string().max(0).optional().or(z.literal("")),
  locale: z.enum(["fr", "en"]),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

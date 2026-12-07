import { describe, expect, it } from "vitest";
import { contactSchema } from "@/features/contact/schema";

describe("contactSchema", () => {
  it("accepts a valid inquiry payload", () => {
    const result = contactSchema.safeParse({
      name: "Claire Martin",
      email: "claire.martin@company.com",
      company: "Acme Europe",
      need: "audit",
      message: "Nous souhaitons réaliser un audit de conformité paie sur 3 filiales.",
      consent: true,
      website: "",
      locale: "fr",
    });

    expect(result.success).toBe(true);
  });

  it("rejects missing GDPR consent or short message", () => {
    const result = contactSchema.safeParse({
      name: "Claire Martin",
      email: "claire.martin@company.com",
      company: "Acme Europe",
      need: "audit",
      message: "Trop court",
      consent: false,
      website: "",
      locale: "fr",
    });

    expect(result.success).toBe(false);
  });

  it("rejects non-empty honeypot field", () => {
    const result = contactSchema.safeParse({
      name: "Bot",
      email: "bot@spam.example",
      company: "Spam Co",
      need: "other",
      message: "This is a spam message with enough characters.",
      consent: true,
      website: "https://spam.example",
      locale: "en",
    });

    expect(result.success).toBe(false);
  });
});

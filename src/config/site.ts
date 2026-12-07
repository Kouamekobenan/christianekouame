export type Locale = "fr" | "en";

export const siteConfig = {
  brandName: "CHRISTIANE KOUAME",
  shortName: "CK Global",
  monogram: "CK",
  domain: "ckpayroll.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ckpayroll.com",
  baseline: "Beyond Payroll. Towards Performance.",
  regionsLabel: "AFRICA • EUROPE • USA",
  signatureItems: [
    "Payroll Strategy",
    "Compensation Advisory",
    "Payroll Audit",
    "HR Transformation",
  ] as const,
  contact: {
    // Centralized client placeholders — replace with final contact details before launch
    email: "[Votre adresse email]",
    emailHref: "mailto:contact@ckpayroll.com",
    phone: "[Votre numéro]",
    phoneHref: "tel:+00000000000",
    linkedinLabel: "[Votre profil LinkedIn]",
    linkedinUrl: "https://www.linkedin.com/in/christiane-kouame",
    location: {
      fr: "Afrique • Europe • USA (Missions internationales)",
      en: "Africa • Europe • USA (International Engagements)",
    },
  },
  assets: {
    portrait: "/images/portrait-placeholder.svg",
    cvFr: "/docs/Christiane-Kouame-CV-FR.pdf",
    cvEn: "/docs/Christiane-Kouame-CV-EN.pdf",
  },
  booking: {
    provider: (process.env.NEXT_PUBLIC_BOOKING_PROVIDER as "cal" | "calendly") || "cal",
    url:
      process.env.NEXT_PUBLIC_BOOKING_URL || "https://cal.com/ckpayroll/discovery",
  },
  features: {
    showReferences: process.env.NEXT_PUBLIC_ENABLE_REFERENCES === "true",
    enableCustomCursor: process.env.NEXT_PUBLIC_ENABLE_CUSTOM_CURSOR !== "false",
  },
} as const;

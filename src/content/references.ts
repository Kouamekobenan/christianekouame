import type { Locale } from "@/config/site";

export interface ClientReference {
  id: string;
  quote: Record<Locale, string>;
  author: string;
  role: Record<Locale, string>;
  organization: string;
  region: string;
}

/**
 * Intentionally empty until client-approved testimonials are provided.
 * Controlled by NEXT_PUBLIC_ENABLE_REFERENCES=true in .env.
 */
export const clientReferences: ClientReference[] = [];

import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    RESEND_API_KEY: z.string().optional(),
    CONTACT_FROM_EMAIL: z.string().email().optional(),
    CONTACT_TO_EMAIL: z.string().email().optional(),
    TURNSTILE_SECRET_KEY: z.string().optional(),
  },
  client: {
    NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
    NEXT_PUBLIC_BOOKING_PROVIDER: z.enum(["cal", "calendly"]).optional(),
    NEXT_PUBLIC_BOOKING_URL: z.string().url().optional(),
    NEXT_PUBLIC_ENABLE_REFERENCES: z.string().optional(),
    NEXT_PUBLIC_ENABLE_CUSTOM_CURSOR: z.string().optional(),
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().optional(),
  },
  runtimeEnv: {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
    TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_BOOKING_PROVIDER: process.env.NEXT_PUBLIC_BOOKING_PROVIDER,
    NEXT_PUBLIC_BOOKING_URL: process.env.NEXT_PUBLIC_BOOKING_URL,
    NEXT_PUBLIC_ENABLE_REFERENCES: process.env.NEXT_PUBLIC_ENABLE_REFERENCES,
    NEXT_PUBLIC_ENABLE_CUSTOM_CURSOR: process.env.NEXT_PUBLIC_ENABLE_CUSTOM_CURSOR,
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
  },
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  emptyStringAsUndefined: true,
});

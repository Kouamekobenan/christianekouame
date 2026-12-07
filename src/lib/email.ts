import { Resend } from "resend";
import { env } from "@/lib/env";
import type { ContactFormValues } from "@/features/contact/schema";

export async function sendContactEmail(payload: ContactFormValues) {
  if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL || !env.CONTACT_FROM_EMAIL) {
    // Graceful development/staging mode when Resend keys are not yet configured
    console.info("[CK Contact] Email delivery skipped (missing RESEND_API_KEY).", {
      name: payload.name,
      company: payload.company,
      need: payload.need,
    });
    return { delivered: false, mode: "dry-run" as const };
  }

  const resend = new Resend(env.RESEND_API_KEY);

  await resend.emails.send({
    from: env.CONTACT_FROM_EMAIL,
    to: env.CONTACT_TO_EMAIL,
    replyTo: payload.email,
    subject: `[CK Payroll] Nouvelle demande (${payload.need}) — ${payload.company}`,
    text: [
      `Nom : ${payload.name}`,
      `Email : ${payload.email}`,
      `Entreprise : ${payload.company}`,
      `Besoin : ${payload.need}`,
      `Langue : ${payload.locale}`,
      "",
      "Message :",
      payload.message,
    ].join("\n"),
  });

  return { delivered: true, mode: "live" as const };
}

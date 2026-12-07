"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { Send } from "lucide-react";
import {
  contactSchema,
  contactNeedValues,
  type ContactFormValues,
} from "./schema";
import { Input, Select, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MOTION_EASE } from "@/lib/motion-presets";
import type { Locale } from "@/config/site";

export function ContactForm() {
  const t = useTranslations("contactPage");
  const locale = useLocale() as Locale;
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      need: "advisory",
      message: "",
      consent: undefined,
      website: "",
      locale,
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("idle");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale }),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        role="status"
        aria-live="polite"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: MOTION_EASE.editorial }}
        className="rounded-[var(--radius-sm)] border border-[var(--gold-700)]/50 bg-[var(--ivory-50)] p-10 text-center space-y-5"
      >
        {/* Animated stroke-draw checkmark */}
        <svg
          width="56"
          height="56"
          viewBox="0 0 56 56"
          fill="none"
          className="mx-auto"
          aria-hidden="true"
        >
          <motion.circle
            cx="28"
            cy="28"
            r="26"
            stroke="#7A5E2B"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: MOTION_EASE.editorial }}
          />
          <motion.path
            d="M17 29L24.5 36.5L39.5 20.5"
            stroke="#14263B"
            strokeWidth="2.2"
            strokeLinecap="square"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.3, ease: MOTION_EASE.editorial }}
          />
        </svg>

        <h3 className="font-serif text-3xl text-[var(--navy-900)]">
          {t("successTitle")}
        </h3>
        <p className="mx-auto max-w-md text-sm sm:text-base text-[var(--charcoal-700)]">
          {t("successBody")}
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-[var(--radius-sm)] border border-[var(--border-light)] bg-[var(--ivory-50)] p-7 sm:p-9"
    >
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--navy-900)]"
          >
            {t("fields.name")} *
          </label>
          <Input
            id="contact-name"
            placeholder={t("fields.namePlaceholder")}
            aria-invalid={!!errors.name}
            {...register("name")}
          />
          {errors.name ? (
            <p role="alert" className="text-xs text-red-700">
              {locale === "fr"
                ? "Veuillez indiquer votre nom complet."
                : "Please enter your full name."}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--navy-900)]"
          >
            {t("fields.email")} *
          </label>
          <Input
            id="contact-email"
            type="email"
            placeholder={t("fields.emailPlaceholder")}
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email ? (
            <p role="alert" className="text-xs text-red-700">
              {locale === "fr"
                ? "Veuillez saisir une adresse email valide."
                : "Please enter a valid work email address."}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="contact-company"
            className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--navy-900)]"
          >
            {t("fields.company")} *
          </label>
          <Input
            id="contact-company"
            placeholder={t("fields.companyPlaceholder")}
            aria-invalid={!!errors.company}
            {...register("company")}
          />
          {errors.company ? (
            <p role="alert" className="text-xs text-red-700">
              {locale === "fr"
                ? "Veuillez indiquer votre organisation."
                : "Please enter your organization name."}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-need"
            className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--navy-900)]"
          >
            {t("fields.need")} *
          </label>
          <Select id="contact-need" {...register("need")}>
            {contactNeedValues.map((value) => (
              <option key={value} value={value}>
                {t(`fields.needs.${value}`)}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--navy-900)]"
        >
          {t("fields.message")} *
        </label>
        <Textarea
          id="contact-message"
          placeholder={t("fields.messagePlaceholder")}
          aria-invalid={!!errors.message}
          {...register("message")}
        />
        {errors.message ? (
          <p role="alert" className="text-xs text-red-700">
            {locale === "fr"
              ? "Merci de préciser votre besoin (15 caractères minimum)."
              : "Please describe your context (at least 15 characters)."}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-[var(--charcoal-700)] cursor-pointer">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 accent-[var(--navy-900)]"
            aria-invalid={!!errors.consent}
            {...register("consent")}
          />
          <span>{t("fields.consent")}</span>
        </label>
        {errors.consent ? (
          <p role="alert" className="text-xs text-red-700">
            {locale === "fr"
              ? "Votre consentement est requis pour envoyer ce formulaire."
              : "Your consent is required to submit this inquiry."}
          </p>
        ) : null}
      </div>

      {status === "error" ? (
        <p
          role="alert"
          className="rounded-[var(--radius-xs)] border border-red-700/30 bg-red-50 px-4 py-3 text-xs text-red-800"
        >
          {t("errorGeneric")}
        </p>
      ) : null}

      <Button
        type="submit"
        variant="secondary"
        size="lg"
        disabled={isSubmitting}
        className="w-full sm:w-auto"
      >
        <Send className="h-4 w-4" />
        <span>{isSubmitting ? t("fields.submitting") : t("fields.submit")}</span>
      </Button>
    </form>
  );
}

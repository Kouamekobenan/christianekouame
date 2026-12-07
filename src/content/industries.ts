import type { Locale } from "@/config/site";

export interface IndustryItem {
  id: string;
  name: Record<Locale, string>;
  summary: Record<Locale, string>;
  keyChallenges: Record<Locale, string[]>;
}

/**
 * Editable industries catalog — update or expand with client-specific case notes anytime.
 */
export const industriesCatalog: IndustryItem[] = [
  {
    id: "financial-services",
    name: {
      fr: "Banque, Assurance & Services Financiers",
      en: "Banking, Insurance & Financial Services",
    },
    summary: {
      fr: "Exigences élevées de conformité, rémunérations variables encadrées et pistes d'audit irréprochables.",
      en: "Stringent regulatory oversight, structured variable incentives, and audit-grade financial controls.",
    },
    keyChallenges: {
      fr: [
        "Bonus différés, primes de performance et avantages dirigeants",
        "Exigences de contrôle interne et traçabilité comptable stricte",
      ],
      en: [
        "Deferred bonuses, performance incentives, and executive benefits",
        "Strict internal control requirements and general ledger traceability",
      ],
    },
  },
  {
    id: "tech-startups",
    name: {
      fr: "Tech, SaaS & Startups en hypercroissance",
      en: "Technology, SaaS & High-Growth Startups",
    },
    summary: {
      fr: "Structuration rapide, recrutement international, remote multi-pays et politiques d'équité attractives.",
      en: "Rapid scaling, cross-border hiring, remote workforces, and competitive total rewards architectures.",
    },
    keyChallenges: {
      fr: [
        "Déploiement multi-pays (filiales, EOR, transition vers entités locales)",
        "Structuration des grilles salariales et outils SIRH scalables",
      ],
      en: [
        "Multi-country expansion (subsidiaries, EOR transitions to local entities)",
        "Scalable salary bands and modern HRIS/payroll automation",
      ],
    },
  },
  {
    id: "industry-energy",
    name: {
      fr: "Industrie, Énergie & Infrastructures",
      en: "Industry, Energy & Infrastructure",
    },
    summary: {
      fr: "Gestion des équipes postées, primes opérationnelles, multi-sites et mobilité d'expatriés.",
      en: "Shift-based workforces, operational allowances, multi-site operations, and expatriate mobility.",
    },
    keyChallenges: {
      fr: [
        "Temps de travail complexes, astreintes, heures supplémentaires et primes",
        "Gestion des impatriés, expatriés et déplacements internationaux",
      ],
      en: [
        "Complex shift schedules, on-call premiums, and overtime compliance",
        "Expatriate, inpatriate, and cross-border rotation payroll",
      ],
    },
  },
  {
    id: "consulting-services",
    name: {
      fr: "Conseil, Cabinets & Services Professionnels",
      en: "Consulting & Professional Services",
    },
    summary: {
      fr: "Politiques de rétention exigeantes, rémunération à la performance et pilotage fin de la marge salariale.",
      en: "High-talent retention demands, performance-linked pay, and granular payroll margin tracking.",
    },
    keyChallenges: {
      fr: [
        "Rémunération des associés, managers et consultants seniors",
        "Reporting analytique par practice, projet ou filiale",
      ],
      en: [
        "Partner, principal, and senior consultant reward structures",
        "Analytical payroll reporting by practice, project, or entity",
      ],
    },
  },
  {
    id: "retail-hospitality",
    name: {
      fr: "Distribution, Luxe & Services Multi-sites",
      en: "Retail, Luxury & Multi-Site Operations",
    },
    summary: {
      fr: "Forts volumes d'entrées/sorties, commissions sur ventes et harmonisation de réseaux étendus.",
      en: "High-volume workforce movements, sales commissions, and network-wide payroll standardization.",
    },
    keyChallenges: {
      fr: [
        "Automatisation de la collecte des variables et commissions",
        "Maîtrise des plannings, absences et conformité multi-établissements",
      ],
      en: [
        "Automated collection of variable inputs and sales commissions",
        "Schedule, leave, and compliance control across distributed sites",
      ],
    },
  },
  {
    id: "ngo-international",
    name: {
      fr: "Organisations Internationales & Institutions",
      en: "International Organizations & Institutions",
    },
    summary: {
      fr: "Rigueur budgétaire, conformité multi-bailleurs et gestion de personnels locaux et internationaux.",
      en: "Strict budget governance, multi-donor compliance, and blended local/international staffing.",
    },
    keyChallenges: {
      fr: [
        "Statuts contractuels variés et grilles salariales transparentes",
        "Justification financière et pistes d'audit pour les bailleurs",
      ],
      en: [
        "Diverse contract statuses and transparent compensation scales",
        "Audit-ready payroll documentation for institutional oversight",
      ],
    },
  },
];

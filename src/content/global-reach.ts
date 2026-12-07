import type { Locale } from "@/config/site";

export interface RegionProfile {
  id: "africa" | "europe" | "usa";
  label: Record<Locale, string>;
  coordinates: { x: number; y: number };
  headline: Record<Locale, string>;
  overview: Record<Locale, string>;
  challenges: Record<Locale, string[]>;
  focusAreas: Record<Locale, string[]>;
}

export const regionProfiles: RegionProfile[] = [
  {
    id: "africa",
    label: { fr: "Afrique", en: "Africa" },
    coordinates: { x: 520, y: 265 },
    headline: {
      fr: "Structuration, conformité locale et croissance régionale",
      en: "Structuring, local statutory rigor, and regional growth",
    },
    overview: {
      fr: "Accompagnement des groupes panafricains, filiales internationales et entreprises en forte croissance sur la fiabilisation de la paie, la conformité sociale/fiscale et la digitalisation RH.",
      en: "Advising pan-African groups, international subsidiaries, and fast-scaling businesses on payroll reliability, local tax/social compliance, and HR digitalization.",
    },
    challenges: {
      fr: [
        "Diversité des codes du travail, régimes sociaux et fiscalités nationales (zone UEMOA, CEMAC, Maghreb, Afrique anglophone)",
        "Gestion des packages d'expatriation, indemnités et retenues à la source",
        "Transition d'outils manuels vers des solutions SIRH/Payroll auditables",
      ],
      en: [
        "Diverse labor codes, social security systems, and national tax regimes (WAEMU, CEMAC, North & Anglophone Africa)",
        "Expatriate packages, allowances, and withholding tax governance",
        "Transitioning from manual spreadsheets to auditable HRIS/payroll platforms",
      ],
    },
    focusAreas: {
      fr: [
        "Mise en conformité et audit des filiales locales",
        "Externalisation pilotée et formation des équipes paie sur site",
        "Harmonisation du reporting masse salariale vers le siège",
      ],
      en: [
        "Local subsidiary compliance audits and remediation",
        "Governed outsourcing and on-the-ground payroll team upskilling",
        "Consolidated headcount and payroll cost reporting to headquarters",
      ],
    },
  },
  {
    id: "europe",
    label: { fr: "Europe", en: "Europe" },
    coordinates: { x: 500, y: 145 },
    headline: {
      fr: "Haute technicité réglementaire et excellence opérationnelle",
      en: "High regulatory sophistication and operational precision",
    },
    overview: {
      fr: "Maîtrise des environnements européens à forte densité conventionnelle et légale (notamment France et Europe occidentale), avec une exigence élevée de conformité, de transparence salariale et de gouvernance.",
      en: "Deep fluency in heavily regulated European frameworks (including France and Western Europe), meeting elevated standards for statutory accuracy, pay transparency, and governance.",
    },
    challenges: {
      fr: [
        "Évolutions réglementaires fréquentes, DSN, conventions collectives et accords d'entreprise",
        "Directive européenne sur la transparence des rémunérations et équité salariale",
        "Sécurisation des contrôles URSSAF et modernisation des SIRH existants",
      ],
      en: [
        "Frequent statutory shifts, electronic filings (e.g., French DSN), and collective bargaining agreements",
        "EU Pay Transparency Directive readiness and internal pay equity",
        "Social security audit readiness and legacy HRIS modernization",
      ],
    },
    focusAreas: {
      fr: [
        "Audit complet de paie et sécurisation pré-contrôle",
        "Stratégie d'externalisation ou réorganisation de centres de services paie",
        "Architecture de rémunération conforme aux standards européens",
      ],
      en: [
        "Comprehensive payroll audits and pre-inspection assurance",
        "Outsourcing strategy and payroll shared-services optimization",
        "Compensation architectures aligned with European transparency standards",
      ],
    },
  },
  {
    id: "usa",
    label: { fr: "USA", en: "USA" },
    coordinates: { x: 225, y: 168 },
    headline: {
      fr: "Agilité multi-États et intégration transatlantique",
      en: "Multi-state agility and transatlantic integration",
    },
    overview: {
      fr: "Accompagnement des groupes européens et africains implantés aux États-Unis — ainsi que des sociétés américaines se développant à l'international — dans la coordination de leur paie et de leurs packages de rémunération.",
      en: "Supporting European and African groups expanding into the United States—as well as U.S. organizations scaling internationally—in coordinating cross-border payroll and rewards.",
    },
    challenges: {
      fr: [
        "Complexité fiscale fédérale, d'État et locale (multi-state payroll & remote employees)",
        "Coordination des benefits (401k, santé, equity) et des politiques de rémunération groupe",
        "Harmonisation des calendriers, indicateurs et contrôles entre entités US et EMEA",
      ],
      en: [
        "Federal, state, and local tax complexity across distributed U.S. workforces",
        "Integrating U.S. benefits (401k, healthcare, equity) with group rewards policies",
        "Aligning payroll calendars, controls, and reporting across U.S. and EMEA entities",
      ],
    },
    focusAreas: {
      fr: [
        "Gouvernance globale et sélection de prestataires multi-pays",
        "Alignement des politiques de rémunération globale (Total Rewards)",
        "Pilotage de projets de déploiement SIRH transatlantiques",
      ],
      en: [
        "Global payroll governance and multi-country vendor selection",
        "Transatlantic Total Rewards alignment",
        "Cross-border HRIS and payroll platform rollout steering",
      ],
    },
  },
];

import type { Locale } from "@/config/site";

export interface ExpertiseDomain {
  id: string;
  number: string;
  icon: "Briefcase" | "ShieldCheck" | "Compass" | "Cpu" | "GraduationCap";
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  description: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  relatedServiceSlug: string;
}

export const expertiseDomains: ExpertiseDomain[] = [
  {
    id: "outsourcing-execution",
    number: "01",
    icon: "Briefcase",
    title: {
      fr: "Externalisation & Exécution de la paie",
      en: "Payroll Outsourcing & Execution",
    },
    subtitle: {
      fr: "Fiabilité mensuelle & continuité opérationnelle",
      en: "Monthly precision & operational continuity",
    },
    description: {
      fr: "Gestion rigoureuse du cycle complet de paie, sécurisation des variables, déclarations sociales et pilotage des prestataires externes dans le respect absolu des échéances.",
      en: "Disciplined management of the full payroll cycle, variable pay validation, statutory filings, and external vendor oversight with zero tolerance for missed deadlines.",
    },
    highlights: {
      fr: [
        "Production et contrôle multi-niveaux des bulletins de paie",
        "Gestion des entrées, sorties, soldes de tout compte et déclarations",
        "Pilotage de transition vers un prestataire d'externalisation",
      ],
      en: [
        "End-to-end payslip production and multi-tier variance verification",
        "Onboarding, offboarding, final settlements, and statutory filings",
        "Structured vendor transition and ongoing SLA governance",
      ],
    },
    relatedServiceSlug: "ck-payroll-outsourcing",
  },
  {
    id: "audit-control",
    number: "02",
    icon: "ShieldCheck",
    title: {
      fr: "Audit & Contrôle de la paie",
      en: "Payroll Audit & Internal Control",
    },
    subtitle: {
      fr: "Conformité sociale, fiscale & maîtrise des risques",
      en: "Statutory compliance & risk assurance",
    },
    description: {
      fr: "Analyse approfondie de vos paramétrages, cotisations, règles conventionnelles et circuits de validation pour prévenir les redressements et fiabiliser vos comptes.",
      en: "Thorough review of system rules, tax and social calculations, collective agreements, and approval workflows to eliminate exposure and strengthen financial integrity.",
    },
    highlights: {
      fr: [
        "Audit de conformité sociale et fiscale multi-périodes",
        "Fiabilisation des rapprochements paie / comptabilité",
        "Mise en place de plans de contrôle interne permanents",
      ],
      en: [
        "Multi-period social security and tax compliance audits",
        "Payroll-to-general-ledger reconciliation hardening",
        "Design of permanent internal control checklists",
      ],
    },
    relatedServiceSlug: "ck-payroll-audit",
  },
  {
    id: "payroll-strategy",
    number: "03",
    icon: "Compass",
    title: {
      fr: "Conseil en stratégie Payroll & Rémunération",
      en: "Payroll Strategy & Compensation Advisory",
    },
    subtitle: {
      fr: "Gouvernance groupe & politique de rémunération",
      en: "Group governance & total rewards architecture",
    },
    description: {
      fr: "Alignement de la fonction paie et des politiques de rémunération sur la stratégie d'entreprise, les enjeux d'expansion internationale et la maîtrise de la masse salariale.",
      en: "Aligning payroll operating models and compensation frameworks with business strategy, international expansion, and disciplined workforce cost management.",
    },
    highlights: {
      fr: [
        "Structuration de l'organisation paie (interne, hybride ou externalisée)",
        "Architecture salariale, grilles et politique de rémunération variable",
        "Harmonisation post-acquisition et gouvernance multi-filiales",
      ],
      en: [
        "Operating model design (in-house, hybrid, or outsourced)",
        "Salary grading, pay equity, and variable incentive frameworks",
        "Post-M&A harmonization and multi-entity governance",
      ],
    },
    relatedServiceSlug: "ck-payroll-advisory",
  },
  {
    id: "digitalization",
    number: "04",
    icon: "Cpu",
    title: {
      fr: "Digitalisation & Solutions Payroll",
      en: "Payroll Digitalization & HRIS Solutions",
    },
    subtitle: {
      fr: "Modernisation SIRH, automatisation & data",
      en: "HRIS modernization, automation & analytics",
    },
    description: {
      fr: "Accompagnement indépendant du cadrage au déploiement de vos outils paie et SIRH : cahier des charges, choix d'éditeur, reprise de données, recette et conduite du changement.",
      en: "Vendor-neutral guidance from scoping to go-live for payroll and HRIS platforms: RFP design, vendor selection, data migration, UAT testing, and adoption.",
    },
    highlights: {
      fr: [
        "Cadrage des besoins et sélection objective des solutions Payroll/SIRH",
        "Pilotage de projet, tests en double run et sécurisation de la bascule",
        "Automatisation des interfaces GTA, RH et comptabilité",
      ],
      en: [
        "Requirements scoping and independent Payroll/HRIS vendor selection",
        "Implementation steering, parallel-run testing, and cutover assurance",
        "Automated interfaces across time-tracking, HR, and finance",
      ],
    },
    relatedServiceSlug: "ck-payroll-advisory",
  },
  {
    id: "training-development",
    number: "05",
    icon: "GraduationCap",
    title: {
      fr: "Formation & Développement des compétences",
      en: "Training & Capability Development",
    },
    subtitle: {
      fr: "Excellence métier & autonomie des équipes RH/Paie",
      en: "Technical excellence & team empowerment",
    },
    description: {
      fr: "Transmission d'une méthodologie rigoureuse et pragmatique pour faire monter en puissance les gestionnaires de paie, responsables RH et managers opérationnels.",
      en: "Pragmatic, high-impact training and mentoring programs built to elevate payroll specialists, HR business partners, and operational managers.",
    },
    highlights: {
      fr: [
        "Ateliers techniques paie, contrôles et veille réglementaire",
        "Coaching de prise de poste pour responsables paie",
        "Sensibilisation des managers aux fondamentaux de la rémunération",
      ],
      en: [
        "Technical payroll workshops, control mastery, and regulatory updates",
        "Onboarding coaching for newly appointed payroll leads",
        "Manager enablement on compensation fundamentals and variable inputs",
      ],
    },
    relatedServiceSlug: "ck-hr-payroll-academy",
  },
];

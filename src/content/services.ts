import type { Locale } from "@/config/site";

export interface ServiceOffering {
  slug: string;
  code: string;
  name: string;
  shortTagline: Record<Locale, string>;
  summary: Record<Locale, string>;
  problem: Record<Locale, string>;
  approach: Record<Locale, string[]>;
  deliverables: Record<Locale, string[]>;
  benefits: Record<Locale, string[]>;
  idealFor: Record<Locale, string>;
}

export const serviceOfferings: ServiceOffering[] = [
  {
    slug: "ck-payroll-advisory",
    code: "01",
    name: "CK Payroll Advisory",
    shortTagline: {
      fr: "Stratégie, gouvernance & structuration de la fonction paie",
      en: "Payroll strategy, governance & operating model design",
    },
    summary: {
      fr: "Accompagnement stratégique des dirigeants et DRH pour aligner l'organisation paie sur les ambitions de croissance et de conformité multi-pays.",
      en: "Executive advisory for CHROs and leadership teams aligning payroll governance with multi-country growth and regulatory discipline.",
    },
    problem: {
      fr: "Croissance rapide, ouverture de filiales ou réorganisation interne : les processus paie deviennent fragmentés, dépendants de personnes clés et difficiles à piloter au niveau groupe.",
      en: "Rapid expansion, new subsidiaries, or organizational shifts often leave payroll fragmented, overly person-dependent, and opaque at group level.",
    },
    approach: {
      fr: [
        "Diagnostic de maturité de la fonction paie (organisation, outils, gouvernance, SLA).",
        "Définition du modèle cible : internalisation, modèle hybride ou externalisation pilotée.",
        "Structuration des rôles, contrôles internes et indicateurs de performance (KPI).",
        "Feuille de route de transformation phasée avec conduite du changement RH et Finance.",
      ],
      en: [
        "Comprehensive maturity assessment covering organization, tools, governance, and SLAs.",
        "Target operating model design: in-house, hybrid, or governed outsourcing.",
        "Role clarification, internal control frameworks, and executive KPI definition.",
        "Phased transformation roadmap with HR and Finance change management.",
      ],
    },
    deliverables: {
      fr: [
        "Rapport de diagnostic stratégique & cartographie des risques",
        "Modèle opérationnel cible (Target Operating Model) & matrice RACI",
        "Tableau de bord de pilotage Payroll & SLA prestataires",
        "Feuille de route de déploiement à 6–12 mois",
      ],
      en: [
        "Strategic diagnostic report & operational risk map",
        "Target Operating Model (TOM) & governance RACI matrix",
        "Executive payroll KPI & vendor SLA scorecard",
        "6-to-12-month implementation roadmap",
      ],
    },
    benefits: {
      fr: [
        "Visibilité consolidée sur les coûts et la fiabilité de la paie",
        "Réduction de la dépendance aux savoirs informels",
        "Décisions d'investissement SIRH/Payroll éclairées et rentables",
      ],
      en: [
        "Consolidated executive visibility on payroll cost and reliability",
        "Reduced single-point-of-failure dependency across teams",
        "Defensible, high-ROI technology and staffing decisions",
      ],
    },
    idealFor: {
      fr: "Groupes internationaux, ETI en structuration, directions RH & DAF",
      en: "Multinational groups, scaling mid-market firms, CHROs & CFOs",
    },
  },
  {
    slug: "ck-payroll-outsourcing",
    code: "02",
    name: "CK Payroll Outsourcing",
    shortTagline: {
      fr: "Externalisation sécurisée & pilotage opérationnel de la paie",
      en: "Governed payroll outsourcing & operational execution",
    },
    summary: {
      fr: "Prise en charge rigoureuse de la production de paie ou pilotage complet de votre transition vers un dispositif externalisé fiable.",
      en: "Dependable end-to-end payroll execution or structured oversight of your transition to a high-performing outsourced model.",
    },
    problem: {
      fr: "Turnover des gestionnaires, surcharge des équipes RH, erreurs récurrentes ou échéances sociales manquées pèsent sur le climat social et exposent l'entreprise.",
      en: "Specialist turnover, stretched HR bandwidth, recurring inaccuracies, or missed statutory deadlines erode employee trust and create costly exposure.",
    },
    approach: {
      fr: [
        "Reprise sécurisée des dossiers, paramétrages et historiques de paie.",
        "Mise en place d'un calendrier de collecte, validation et contrôle à double niveau.",
        "Production mensuelle des bulletins, déclarations sociales et écritures comptables.",
        "Interface dédiée avec vos équipes RH, votre expert-comptable et les organismes sociaux.",
      ],
      en: [
        "Controlled onboarding of employee records, configurations, and historical data.",
        "Monthly data-collection calendar with two-tier pre-payroll variance controls.",
        "Accurate payslip generation, statutory filings, and general ledger exports.",
        "Single point of accountability interfacing with HR, Finance, and local authorities.",
      ],
    },
    deliverables: {
      fr: [
        "Calendrier annuel de paie et protocole de collecte sécurisé",
        "Bulletins de paie contrôlés et états de rapprochement mensuels",
        "Déclarations sociales et fiscales dans les délais légaux",
        "Reporting mensuel des masses salariales et provisions",
      ],
      en: [
        "Annual payroll calendar and secure input protocol",
        "Audited payslips and monthly variance reconciliation packs",
        "On-time statutory social and tax filings",
        "Monthly headcount, payroll cost, and accrual reporting",
      ],
    },
    benefits: {
      fr: [
        "Continuité de service garantie chaque mois, sans rupture",
        "Libération du temps des équipes RH pour des missions à forte valeur",
        "Traçabilité complète et réduction drastique des anomalies",
      ],
      en: [
        "Uninterrupted monthly payroll continuity and peace of mind",
        "HR teams freed to focus on talent, culture, and strategic priorities",
        "Full audit trail and dramatically lower error rates",
      ],
    },
    idealFor: {
      fr: "PME, startups en croissance, filiales étrangères sans équipe paie locale",
      en: "SMEs, high-growth startups, foreign subsidiaries without local payroll staff",
    },
  },
  {
    slug: "ck-compensation-advisory",
    code: "03",
    name: "CK Compensation Advisory",
    shortTagline: {
      fr: "Architecture de rémunération, équité & attractivité des talents",
      en: "Compensation architecture, pay equity & talent competitiveness",
    },
    summary: {
      fr: "Conception de politiques de rémunération cohérentes, compétitives et soutenables pour attirer, engager et fidéliser vos talents clés.",
      en: "Design of coherent, competitive, and financially sustainable reward frameworks that attract, motivate, and retain key talent.",
    },
    problem: {
      fr: "Grilles salariales hétérogènes, rémunérations variables peu incitatives ou écarts internes non maîtrisés fragilisent la rétention et la performance collective.",
      en: "Inconsistent salary bands, misaligned variable incentives, or unmonitored internal pay gaps undermine retention and organizational fairness.",
    },
    approach: {
      fr: [
        "Analyse de la structure salariale actuelle, de l'équité interne et du positionnement marché.",
        "Construction de grilles de classification, bandes salariales et règles d'évolution.",
        "Conception de dispositifs de rémunération variable (bonus, primes, packages globaux).",
        "Modélisation budgétaire et accompagnement de la communication managériale.",
      ],
      en: [
        "Audit of current pay structures, internal equity, and market competitiveness.",
        "Design of job architecture, salary bands, and progression governance.",
        "Structuring of variable pay, performance bonuses, and total rewards packages.",
        "Budget impact modeling and executive/manager communication toolkits.",
      ],
    },
    deliverables: {
      fr: [
        "Diagnostic d'équité salariale et benchmark sectoriel",
        "Architecture de grades et grilles de rémunération",
        "Politique de rémunération variable & règles d'attribution",
        "Simulations budgétaires et guide de déploiement managérial",
      ],
      en: [
        "Pay equity diagnostic and market positioning benchmark",
        "Job grading architecture and structured salary bands",
        "Variable compensation policy and eligibility rules",
        "Budget simulations and manager rollout playbook",
      ],
    },
    benefits: {
      fr: [
        "Meilleure maîtrise de la masse salariale et des budgets d'augmentation",
        "Renforcement de l'attractivité employeur et de la transparence",
        "Alignement direct entre performance individuelle, collective et rétribution",
      ],
      en: [
        "Stronger discipline over payroll budgets and merit cycles",
        "Elevated employer attractiveness and pay transparency readiness",
        "Clear alignment between individual impact, business goals, and rewards",
      ],
    },
    idealFor: {
      fr: "Directions générales, DRH, entreprises en phase de structuration ou M&A",
      en: "CEOs, CHROs, scaling organizations, and post-merger integrations",
    },
  },
  {
    slug: "ck-payroll-audit",
    code: "04",
    name: "CK Payroll Audit",
    shortTagline: {
      fr: "Audit approfondi, contrôle de conformité & maîtrise des risques",
      en: "Deep-dive payroll audit, statutory compliance & risk mitigation",
    },
    summary: {
      fr: "Revue indépendante de vos pratiques, paramétrages et déclarations pour identifier les zones de risque, corriger les écarts et sécuriser vos contrôles.",
      en: "Independent review of payroll calculations, configurations, and filings to uncover exposure, correct discrepancies, and build audit readiness.",
    },
    problem: {
      fr: "Paramétrages obsolètes, évolutions conventionnelles mal intégrées ou absences de contrôles croisés exposent l'entreprise à des redressements financiers lourds.",
      en: "Outdated system rules, missed regulatory updates, or weak reconciliation controls expose organizations to steep penalties and employee disputes.",
    },
    approach: {
      fr: [
        "Revue documentaire et échantillonnage ciblé de bulletins sur plusieurs périodes.",
        "Vérification des cotisations, assiettes, exonérations, congés et avantages en nature.",
        "Audit des processus de contrôle interne, habilitations et pistes d'audit comptables.",
        "Restitution hiérarchisée par niveau de criticité avec plan de remédiation concret.",
      ],
      en: [
        "Documentary review and targeted multi-period payslip sampling.",
        "Verification of tax bases, social contributions, exemptions, leave, and benefits.",
        "Assessment of internal controls, access rights, and accounting reconciliations.",
        "Risk-prioritized findings report paired with an actionable remediation plan.",
      ],
    },
    deliverables: {
      fr: [
        "Rapport d'audit détaillé avec cotation des risques (critique, majeur, mineur)",
        "Chiffrage des écarts potentiels et opportunités d'optimisation",
        "Plan d'action correctif priorisé et check-list de contrôle mensuel",
        "Support à la mise en conformité et à la préparation aux contrôles officiels",
      ],
      en: [
        "Detailed audit report with risk severity ratings (critical, major, minor)",
        "Financial quantification of exposure and recovery opportunities",
        "Prioritized remediation roadmap and monthly control checklist",
        "Support for corrective filings and statutory inspection readiness",
      ],
    },
    benefits: {
      fr: [
        "Sécurisation juridique et financière immédiate face aux contrôles",
        "Détection d'éventuels trop-versés ou anomalies récurrentes",
        "Professionnalisation durable des contrôles mensuels internes",
      ],
      en: [
        "Immediate legal and financial protection ahead of statutory audits",
        "Detection of overpayments, leakage, or recurring setup defects",
        "Lasting elevation of internal monthly payroll controls",
      ],
    },
    idealFor: {
      fr: "Toutes entreprises souhaitant sécuriser leur paie, pré-audit ou due diligence",
      en: "Any organization seeking audit readiness, risk assurance, or M&A due diligence",
    },
  },
  {
    slug: "ck-hr-payroll-academy",
    code: "05",
    name: "CK HR & Payroll Academy",
    shortTagline: {
      fr: "Formation opérationnelle & montée en compétences des équipes",
      en: "Practical training & capability building for HR & Payroll teams",
    },
    summary: {
      fr: "Programmes de formation sur mesure et mentorat pour renforcer l'autonomie, la rigueur technique et la posture conseil de vos équipes paie et RH.",
      en: "Bespoke training programs and executive mentoring designed to build technical rigor, autonomy, and advisory confidence across HR and Payroll teams.",
    },
    problem: {
      fr: "La complexité réglementaire évolue vite et les talents paie sont rares : sans formation continue ciblée, les erreurs augmentent et les équipes s'essoufflent.",
      en: "Regulatory complexity moves fast and payroll talent is scarce—without targeted upskilling, errors rise and internal teams burn out.",
    },
    approach: {
      fr: [
        "Évaluation préalable du niveau de maîtrise et des besoins opérationnels réels.",
        "Conception de modules pratiques basés sur vos propres cas d'usage et conventions.",
        "Animation interactive (présentiel ou distanciel, FR/EN) orientée mise en pratique.",
        "Suivi post-formation et kits méthodologiques directement exploitables.",
      ],
      en: [
        "Pre-training skills diagnostic tailored to your team's real operational challenges.",
        "Case-driven modules built around your own policies and regulatory context.",
        "Interactive delivery (on-site or remote, FR/EN) focused on applied mastery.",
        "Post-session follow-up and ready-to-use control checklists and guides.",
      ],
    },
    deliverables: {
      fr: [
        "Programme pédagogique personnalisé par profil (gestionnaires, RRH, managers)",
        "Supports de formation, cas pratiques corrigés et fiches réflexes",
        "Grilles de contrôle paie et guides de bonnes pratiques internes",
        "Bilan de montée en compétences et recommandations de suivi",
      ],
      en: [
        "Tailored curriculum by role (payroll specialists, HRBPs, line managers)",
        "Training workbooks, worked case studies, and quick-reference sheets",
        "Internal payroll verification checklists and best-practice manuals",
        "Competency progress summary and ongoing development roadmap",
      ],
    },
    benefits: {
      fr: [
        "Montée en compétence rapide et mesurable des équipes internes",
        "Réduction durable des erreurs et meilleure rétention des collaborateurs paie",
        "Diffusion d'une culture partagée de la rigueur entre RH, Finance et Management",
      ],
      en: [
        "Rapid, measurable elevation of internal payroll capability",
        "Sustained reduction in errors and stronger retention of payroll staff",
        "Shared culture of accuracy across HR, Finance, and operational managers",
      ],
    },
    idealFor: {
      fr: "Équipes paie & RH, cabinets RH, nouveaux responsables paie, managers",
      en: "Internal HR & Payroll teams, HR consultancies, new payroll leads, managers",
    },
  },
];

export function getServiceBySlug(slug: string): ServiceOffering | undefined {
  return serviceOfferings.find((service) => service.slug === slug);
}

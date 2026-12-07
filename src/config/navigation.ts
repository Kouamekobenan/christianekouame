export interface NavItem {
  key:
    | "home"
    | "about"
    | "expertise"
    | "services"
    | "industries"
    | "globalReach"
    | "insights"
    | "contact";
  href: string;
}

export const mainNavigation: NavItem[] = [
  { key: "about", href: "/about" },
  { key: "expertise", href: "/expertise" },
  { key: "services", href: "/services" },
  { key: "industries", href: "/industries" },
  { key: "globalReach", href: "/global-reach" },
  { key: "insights", href: "/insights" },
];

export const legalNavigation = [
  { key: "legalNotice", href: "/legal" },
  { key: "privacyPolicy", href: "/privacy" },
] as const;

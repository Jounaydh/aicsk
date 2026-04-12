import type { TimelineIconKey } from "@/components/site-dock";

export interface SiteOption {
  id: number;
  title: string;
  icon: TimelineIconKey;
  href: string;
  description: string;
}

interface SiteOptionSource {
  id: number;
  icon: TimelineIconKey;
  href: string;
  titleKey: string;
  descriptionKey: string;
}

const SITE_OPTIONS: SiteOptionSource[] = [
  {
    id: 1,
    titleKey: "option.registration.title",
    icon: "graduation-cap",
    href: "/registration-requests",
    descriptionKey: "option.registration.description",
  },
  {
    id: 2,
    titleKey: "option.academic.title",
    icon: "book-open",
    href: "/academic-and-sharia-excellence",
    descriptionKey: "option.academic.description",
  },
  {
    id: 3,
    titleKey: "option.facilities.title",
    icon: "facilities",
    href: "/facilities-and-activities",
    descriptionKey: "option.facilities.description",
  },
  {
    id: 4,
    titleKey: "option.branches.title",
    icon: "branches",
    href: "/branches",
    descriptionKey: "option.branches.description",
  },
  {
    id: 5,
    titleKey: "option.about.title",
    icon: "about-schools",
    href: "/about-schools",
    descriptionKey: "option.about.description",
  },
  {
    id: 6,
    titleKey: "option.contact.title",
    icon: "contact",
    href: "/contact-us",
    descriptionKey: "option.contact.description",
  },
];

export const SITE_OPTION_ORDER = [
  "/about-schools",
  "/academic-and-sharia-excellence",
  "/facilities-and-activities",
  "/branches",
  "/registration-requests",
  "/contact-us",
] as const;

export type Translate = (key: string, vars?: Record<string, string | number>) => string;

export function getOrderedSiteOptions(t: Translate): SiteOption[] {
  return SITE_OPTION_ORDER.map((href) => {
    const option = SITE_OPTIONS.find((item) => item.href === href);
    if (!option) {
      throw new Error(`Missing site option for href: ${href}`);
    }
    return {
      id: option.id,
      icon: option.icon,
      href: option.href,
      title: t(option.titleKey),
      description: t(option.descriptionKey),
    };
  });
}


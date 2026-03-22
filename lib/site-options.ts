import type { TimelineIconKey } from "@/components/radial-orbital-timeline";

export interface SiteOption {
  id: number;
  title: string;
  icon: TimelineIconKey;
  href: string;
  description: string;
}

export const SITE_OPTIONS: SiteOption[] = [
  {
    id: 1,
    title: "طلبات التسجيل",
    icon: "graduation-cap",
    href: "/registration-requests",
    description:
      "كل ما يخص تقديم طلب التسجيل، المواعيد، والمتطلبات الأساسية للقبول في المدارس.",
  },
  {
    id: 2,
    title: "التميز الأكاديمي والشرعي",
    icon: "book-open",
    href: "/academic-and-sharia-excellence",
    description: "تعرف على برامج التميز الأكاديمي والشرعي وخطط التطوير والتحصيل للطلاب.",
  },
  {
    id: 3,
    title: "المرافق والأنشطة",
    icon: "facilities",
    href: "/facilities-and-activities",
    description:
      "استعرض المرافق التعليمية والرياضية والأنشطة اللاصفية المتاحة للطلاب.",
  },
  {
    id: 4,
    title: "الفروع",
    icon: "branches",
    href: "/branches",
    description: "معلومات فروع المدارس ومواقعها والخدمات المتوفرة في كل فرع.",
  },
  {
    id: 5,
    title: "عن المدارس",
    icon: "about-schools",
    href: "/about-schools",
    description: "نبذة عن المدارس ورؤيتنا ورسالتنا والقيم التي نبني عليها بيئة التعلم.",
  },
  {
    id: 6,
    title: "تواصل معنا",
    icon: "contact",
    href: "/contact-us",
    description: "تواصل مع فريق المدارس للاستفسارات والدعم عبر قنوات الاتصال الرسمية.",
  },
];

const SITE_OPTION_ORDER = [
  "/about-schools",
  "/academic-and-sharia-excellence",
  "/facilities-and-activities",
  "/branches",
  "/registration-requests",
  "/contact-us",
] as const;

export const ORDERED_SITE_OPTIONS: SiteOption[] = SITE_OPTION_ORDER.map((href) => {
  const option = SITE_OPTIONS.find((item) => item.href === href);
  if (!option) {
    throw new Error(`Missing site option for href: ${href}`);
  }
  return option;
});

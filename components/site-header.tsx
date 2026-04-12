import Image from "next/image";
import Link from "next/link";
import { Home as HomeIcon, Languages } from "lucide-react";
import SiteDock, { TimelineItem } from "@/components/site-dock";
import LanguageSwitcher from "@/components/language-switcher";
import { getI18n } from "@/lib/i18n";
import { getOrderedSiteOptions } from "@/lib/site-options";

export default async function SiteHeader() {
  const { locale, t } = await getI18n();
  const timelineData: TimelineItem[] = getOrderedSiteOptions(t).map((option) => ({
    id: option.id,
    title: option.title,
    icon: option.icon,
    href: option.href,
  }));

  return (
    <header className="fixed top-0 z-30 w-full overflow-visible border-b border-slate-100 bg-white/95 shadow-[0_6px_20px_-16px_rgba(15,55,72,0.45)] backdrop-blur-[1px]">
      <div className="relative flex h-28 w-full items-center justify-between px-4 sm:px-8" dir="ltr">
        <div className="flex items-center gap-2">
          <Languages size={18} className="text-slate-700" aria-hidden="true" />
          <LanguageSwitcher
            currentLocale={locale}
            ariaLabel={t("header.language_label")}
            englishLabel={t("header.lang.en")}
            arabicLabel={t("header.lang.ar")}
          />
        </div>

        <div className="group absolute left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2">
          <Link
            href="/"
            aria-label={t("header.home_aria")}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:-translate-y-0.5 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
          >
            <HomeIcon size={20} />
          </Link>
          <div className="pointer-events-none invisible absolute left-1/2 top-full z-50 w-max -translate-x-1/2 translate-y-1 pt-8 opacity-0 transition duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
            <SiteDock
              items={timelineData}
              className="w-[min(92vw,760px)] p-0 [&>div]:w-full [&>div]:max-w-none"
            />
          </div>
        </div>

        <Image
          src="/logo.png"
          alt={t("header.logo_alt")}
          width={230}
          height={92}
          priority
          className="h-auto w-[165px] drop-shadow-sm sm:w-[230px]"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-b from-transparent to-white/70"
      />
    </header>
  );
}

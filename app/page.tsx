import Image from "next/image";
import Link from "next/link";
import { getI18n } from "@/lib/i18n";
import { getOrderedSiteOptions } from "@/lib/site-options";

export default async function Home() {
  const { locale, t } = await getI18n();
  const orderedSiteOptions = getOrderedSiteOptions(t);

  return (
    <div className="min-h-screen" dir={locale === "ar" ? "rtl" : "ltr"}>
      <main
        className="pt-24 sm:pt-28"
        style={{
          background:
            "radial-gradient(circle at 50% 18%, var(--brand-100) 0%, #ffffff 58%)",
        }}
      >
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pb-8 sm:px-10 sm:pb-12">
          <Image
            src="/all.png"
            alt={t("home.hero_background_alt")}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="pointer-events-none relative z-10 flex items-center justify-center">
            <div
              className="absolute rounded-full border-2 border-[#c9a227]/85"
              style={{
                width: "clamp(320px, 56vw, 560px)",
                height: "clamp(320px, 56vw, 560px)",
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.96) 50%, rgba(255,255,255,0.9) 64%, rgba(255,255,255,0.76) 76%, rgba(255,255,255,0.54) 87%, rgba(255,255,255,0.24) 95%, rgba(255,255,255,0) 100%)",
              }}
            />
            <div
              className="absolute rounded-full border-[3px] border-[var(--brand-500)]/75 shadow-[0_0_22px_rgba(34,197,198,0.22)]"
              style={{
                width: "clamp(250px, 44vw, 430px)",
                height: "clamp(250px, 44vw, 430px)",
              }}
            />
            <div className="relative h-36 w-36 sm:h-44 sm:w-44">
              <Image
                src="/middle.png"
                alt={t("home.hero_center_alt")}
                fill
                className="object-contain"
                sizes="(min-width: 640px) 176px, 144px"
                priority
              />
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white px-5 py-12 sm:px-10 sm:py-16">
          <div className="mx-auto w-full max-w-4xl">
            <h2 className="text-center text-2xl font-bold text-[var(--brand-900)] sm:text-3xl">
              {t("home.summary_title")}
            </h2>
            <p className="mt-3 text-center text-sm text-slate-600 sm:text-base">
              {t("home.summary_intro")}
            </p>

            <div className="mt-10 space-y-10">
              {orderedSiteOptions.map((option) => (
                <article
                  key={option.id}
                  className="border-b border-slate-200 pb-10 last:border-b-0"
                >
                  <h3 className="text-2xl font-bold text-[var(--brand-900)]">
                    {option.title}
                  </h3>
                  <p className="mt-4 text-base leading-8 text-[var(--brand-800)]">
                    {option.description}
                  </p>
                  <p className="mt-4 text-base leading-8 text-[var(--brand-800)]">
                    {t("home.summary_more", { title: option.title })}
                  </p>
                  <Link
                    href={option.href}
                    className="mt-5 inline-flex items-center text-base font-semibold text-[var(--brand-700)] underline decoration-[var(--brand-500)] underline-offset-4 transition hover:text-[var(--brand-900)]"
                  >
                    {t("home.read_more", { title: option.title })}
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

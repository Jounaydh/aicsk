import Image from "next/image";
import { notFound } from "next/navigation";

import LoadingLink from "@/components/loading-link";
import { ContainerScroll } from "@/components/container-scroll";
import { getI18n } from "@/lib/i18n";
import { getOrderedSiteOptions, SITE_OPTION_ORDER } from "@/lib/site-options";

export function generateStaticParams() {
  return SITE_OPTION_ORDER.map((href) => ({ slug: href.slice(1) }));
}

export default async function OptionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { locale, t } = await getI18n();
  const orderedSiteOptions = getOrderedSiteOptions(t);

  const { slug } = await params;
  const selectedHref = `/${slug}`;
  const selectedOption = orderedSiteOptions.find((option) => option.href === selectedHref);

  if (!selectedOption) {
    notFound();
  }

  const isBranchesPage = slug === "branches";
  const isRegistrationPage = slug === "registration-requests";
  const isAboutSchoolsPage = slug === "about-schools";

  const aboutSchoolsSections = [
    {
      title: t("slug.about.section1.title"),
      description: t("slug.about.section1.description"),
    },
    {
      title: t("slug.about.section2.title"),
      description: t("slug.about.section2.description"),
    },
    {
      title: t("slug.about.section3.title"),
      description: t("slug.about.section3.description"),
    },
    {
      title: t("slug.about.section4.title"),
      description: t("slug.about.section4.description"),
    },
  ];

  return (
    <div className="min-h-screen" dir={locale === "ar" ? "rtl" : "ltr"}>
      <main
        className="flex min-h-screen flex-col items-center justify-center p-6 pt-24 sm:pt-28"
        style={{
          background:
            "radial-gradient(circle at 50% 18%, var(--brand-100) 0%, #ffffff 58%)",
        }}
      >
        {isBranchesPage ? (
          <>
            <ContainerScroll
              titleComponent={
                <h1 className="-mt-28 mb-8 w-full text-center text-4xl font-bold leading-tight text-[var(--brand-900)] md:-mt-36 md:mb-12 md:text-6xl">
                  {t("slug.branches.hero_title")}
                </h1>
              }
            >
              <div className="relative h-full w-full">
                <Image
                  src="/branches-1.png"
                  alt={t("slug.branches.hero_alt")}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 960px, 100vw"
                  priority
                />
              </div>
            </ContainerScroll>

            <section className="w-full max-w-4xl rounded-2xl border border-[var(--brand-300)] bg-white/90 p-8 text-right shadow-[0_10px_30px_rgba(21,85,106,0.12)]">
              <h2 className="text-2xl font-bold text-[var(--brand-900)]">{t("slug.branches.heading")}</h2>
              <p className="mt-4 leading-8 text-[var(--brand-800)]">{t("slug.branches.p1")}</p>
              <p className="mt-4 leading-8 text-[var(--brand-800)]">{t("slug.branches.p2")}</p>
              <p className="mt-4 leading-8 text-[var(--brand-800)]">{t("slug.branches.p3")}</p>
              <LoadingLink
                href="/registration-requests"
                className="mt-8 inline-flex rounded-md bg-[var(--brand-600)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-700)]"
              >
                {t("slug.branches.cta")}
              </LoadingLink>
            </section>
          </>
        ) : isRegistrationPage ? (
          <section className="w-full max-w-5xl rounded-2xl border border-[var(--brand-300)] bg-white/90 p-6 shadow-[0_10px_30px_rgba(21,85,106,0.12)] md:p-8">
            <h1 className="text-right text-3xl font-bold text-[var(--brand-900)]">{t("slug.registration.title")}</h1>
            <p className="mt-2 text-right text-sm text-[var(--brand-700)]">
              {t("slug.registration.subtitle")}
            </p>

            <form className="mt-8 space-y-5 text-right" dir={locale === "ar" ? "rtl" : "ltr"}>
              <div>
                <label htmlFor="student-name" className="mb-2 block text-sm text-[var(--brand-900)]">
                  {t("slug.registration.student_name")}
                </label>
                <input
                  id="student-name"
                  name="studentName"
                  type="text"
                  required
                  className="h-12 w-full rounded-none border border-slate-200 bg-[#ececec] px-3 outline-none focus:border-[var(--brand-500)]"
                />
              </div>

              <div>
                <label htmlFor="nationality" className="mb-2 block text-sm text-[var(--brand-900)]">
                  {t("slug.registration.nationality")}
                </label>
                <input
                  id="nationality"
                  name="nationality"
                  type="text"
                  required
                  className="h-12 w-full rounded-none border border-slate-200 bg-[#ececec] px-3 outline-none focus:border-[var(--brand-500)]"
                />
              </div>

              <div>
                <label htmlFor="gender" className="mb-2 block text-sm text-[var(--brand-900)]">
                  {t("slug.registration.gender")}
                </label>
                <select
                  id="gender"
                  name="gender"
                  required
                  defaultValue={t("slug.registration.gender.male")}
                  className="h-12 w-full rounded-none border border-slate-200 bg-[#ececec] px-3 outline-none focus:border-[var(--brand-500)]"
                >
                  <option value={t("slug.registration.gender.male")}>{t("slug.registration.gender.male")}</option>
                  <option value={t("slug.registration.gender.female")}>{t("slug.registration.gender.female")}</option>
                </select>
              </div>

              <div>
                <label htmlFor="birth-date" className="mb-2 block text-sm text-[var(--brand-900)]">
                  {t("slug.registration.birth_date")}
                </label>
                <input
                  id="birth-date"
                  name="birthDate"
                  type="date"
                  required
                  className="h-12 w-full rounded-none border border-slate-200 bg-[#ececec] px-3 outline-none focus:border-[var(--brand-500)]"
                />
              </div>

              <div>
                <label htmlFor="student-status" className="mb-2 block text-sm text-[var(--brand-900)]">
                  {t("slug.registration.student_status")}
                </label>
                <select
                  id="student-status"
                  name="studentStatus"
                  required
                  defaultValue=""
                  className="h-12 w-full rounded-none border border-slate-200 bg-[#ececec] px-3 outline-none focus:border-[var(--brand-500)]"
                >
                  <option value="" disabled>
                    {t("slug.registration.select_placeholder")}
                  </option>
                  <option value={t("slug.registration.status.new")}>{t("slug.registration.status.new")}</option>
                  <option value={t("slug.registration.status.current")}>{t("slug.registration.status.current")}</option>
                  <option value={t("slug.registration.status.transfer")}>{t("slug.registration.status.transfer")}</option>
                </select>
              </div>

              <div>
                <label htmlFor="grade" className="mb-2 block text-sm text-[var(--brand-900)]">
                  {t("slug.registration.grade")}
                </label>
                <input
                  id="grade"
                  name="grade"
                  type="text"
                  required
                  className="h-12 w-full rounded-none border border-slate-200 bg-[#ececec] px-3 outline-none focus:border-[var(--brand-500)]"
                />
              </div>

              <div>
                <label htmlFor="transport" className="mb-2 block text-sm text-[var(--brand-900)]">
                  {t("slug.registration.transport")}
                </label>
                <select
                  id="transport"
                  name="transport"
                  required
                  defaultValue=""
                  className="h-12 w-full rounded-none border border-slate-200 bg-[#ececec] px-3 outline-none focus:border-[var(--brand-500)]"
                >
                  <option value="" disabled>
                    {t("slug.registration.select_placeholder")}
                  </option>
                  <option value={t("slug.registration.yes")}>{t("slug.registration.yes")}</option>
                  <option value={t("slug.registration.no")}>{t("slug.registration.no")}</option>
                </select>
              </div>

              <div>
                <label htmlFor="address" className="mb-2 block text-sm text-[var(--brand-900)]">
                  {t("slug.registration.address")}
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  required
                  className="h-12 w-full rounded-none border border-slate-200 bg-[#ececec] px-3 outline-none focus:border-[var(--brand-500)]"
                />
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-sm text-[var(--brand-900)]">
                  {t("slug.registration.phone")}
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  className="h-12 w-full rounded-none border border-slate-200 bg-[#ececec] px-3 outline-none focus:border-[var(--brand-500)]"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm text-[var(--brand-900)]">
                  {t("slug.registration.email")}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="h-12 w-full rounded-none border border-slate-200 bg-[#ececec] px-3 outline-none focus:border-[var(--brand-500)]"
                />
              </div>
            </form>
          </section>
        ) : isAboutSchoolsPage ? (
          <section className="w-full max-w-4xl border-t border-slate-200 bg-white px-5 py-12 text-right sm:px-10 sm:py-16">
            <h1 className="text-center text-3xl font-bold text-[var(--brand-900)]">{t("slug.about.page_title")}</h1>
            <div className="mt-10 space-y-10">
              {aboutSchoolsSections.map((section) => (
                <article key={section.title} className="border-b border-slate-200 pb-10 last:border-b-0">
                  <h2 className="text-2xl font-bold text-[var(--brand-900)]">{section.title}</h2>
                  <p className="mt-4 text-base leading-8 text-[var(--brand-800)]">{section.description}</p>
                </article>
              ))}
            </div>
          </section>
        ) : (
          <section className="w-full max-w-2xl rounded-2xl border border-[var(--brand-300)] bg-white/90 p-8 text-right shadow-[0_10px_30px_rgba(21,85,106,0.12)]">
            <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-700)]">
              {t("slug.fallback.section_label")}
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[var(--brand-900)]">{selectedOption.title}</h1>
            <p className="mt-4 leading-7 text-[var(--brand-800)]">{selectedOption.description}</p>
            <LoadingLink
              href="/"
              className="mt-8 inline-flex rounded-md border border-[var(--brand-300)] px-4 py-2 text-sm font-medium text-[var(--brand-900)] transition-colors hover:bg-[var(--brand-100)]"
            >
              {t("slug.fallback.back_home")}
            </LoadingLink>
          </section>
        )}
      </main>
    </div>
  );
}

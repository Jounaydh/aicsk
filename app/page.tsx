import Image from "next/image";
import Link from "next/link";
import RadialOrbitalTimeline, {
  TimelineItem,
} from "@/components/radial-orbital-timeline";
import SiteHeader from "@/components/site-header";
import { ORDERED_SITE_OPTIONS } from "@/lib/site-options";

export default function Home() {
  const timelineData: TimelineItem[] = ORDERED_SITE_OPTIONS.map((option) => ({
    id: option.id,
    title: option.title,
    icon: option.icon,
    href: option.href,
  }));

  return (
    <div className="min-h-screen" dir="rtl">
      <SiteHeader />

      <main
        className="pt-28"
        style={{
          background:
            "radial-gradient(circle at 50% 18%, var(--brand-100) 0%, #ffffff 58%)",
        }}
      >
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pb-8 sm:px-10 sm:pb-12">
          <Image
            src="/all.png"
            alt="Background collage"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="relative z-10">
            <RadialOrbitalTimeline timelineData={timelineData} />
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white px-5 py-12 sm:px-10 sm:py-16">
          <div className="mx-auto w-full max-w-4xl">
            <h2 className="text-center text-2xl font-bold text-[var(--brand-900)] sm:text-3xl">
              ملخص جميع الأقسام
            </h2>
            <p className="mt-3 text-center text-sm text-slate-600 sm:text-base">
              كل خيار في المسار الدائري موجود هنا مع وصف مختصر ورابط مباشر.
            </p>

            <div className="mt-10 space-y-10">
              {ORDERED_SITE_OPTIONS.map((option) => (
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
                    في هذا القسم ستجد معلومات تفصيلية تساعدك على فهم المحتوى بشكل أعمق واتخاذ
                    الخطوة التالية بثقة. حرصنا على تنظيم المعلومات بطريقة واضحة وسهلة القراءة،
                    بحيث تصل بسرعة إلى ما تحتاجه سواء كنت تبحث عن تفاصيل أساسية أو شرح موسع
                    مرتبط بـ {option.title}.
                  </p>
                  <Link
                    href={option.href}
                    className="mt-5 inline-flex items-center text-base font-semibold text-[var(--brand-700)] underline decoration-[var(--brand-500)] underline-offset-4 transition hover:text-[var(--brand-900)]"
                  >
                    اقرأ المزيد عن {option.title}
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

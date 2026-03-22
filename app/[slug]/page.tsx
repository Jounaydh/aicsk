import Image from "next/image";
import { notFound } from "next/navigation";
import RadialOrbitalTimeline, {
  TimelineItem,
} from "@/components/radial-orbital-timeline";
import LoadingLink from "@/components/loading-link";
import { ContainerScroll } from "@/components/container-scroll";
import SiteHeader from "@/components/site-header";
import { ORDERED_SITE_OPTIONS } from "@/lib/site-options";

export function generateStaticParams() {
  return ORDERED_SITE_OPTIONS.map((option) => ({ slug: option.href.slice(1) }));
}

export default async function OptionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const selectedHref = `/${slug}`;
  const selectedOption = ORDERED_SITE_OPTIONS.find((option) => option.href === selectedHref);

  if (!selectedOption) {
    notFound();
  }

  const timelineData: TimelineItem[] = ORDERED_SITE_OPTIONS.map((option) => ({
    id: option.id,
    title: option.title,
    icon: option.icon,
    href: option.href,
  }));

  const isBranchesPage = slug === "branches";
  const isRegistrationPage = slug === "registration-requests";
  const isAboutSchoolsPage = slug === "about-schools";
  const aboutSchoolsSections = [
    {
      title: "نبذة عن المدارس",
      description:
        "تأسست مدرسة الثقافة العربية الاسلامية فرع الجبيهة في عام 2002 م، وفي السنة 2009م تم افتتاح مدرسة الثقافة العربية الاسلامية فرع شفا بدران، فأصبحت فرع الجبيهة للإناث وفرع شفا بدران للذكور. تتألف المدرسة من اثنى عشر صف يدرس الفرعين العلمي والأدبي في كلا المدرستين، بالإضافة الى مرحلة الروضة. وتضم مباني المدرستين مرافق إدارية وتعليمية وغرف صفية مجهزة بألواح ذكية، وغرف للمعلمين ومختبرات حاسوب حديثة ومختبرات علمية ومراسم فنية ومشاغل للتربية المهنية، وملاعب رياضية مميزة، وصالات مغلقة، ومكتبة كبيرة، ومسابح.",
    },
    {
      title: "الصورة المستقبلية",
      description:
        "تنشئة جيل قادر على مواجهة تحديات الحياة متسلح بالعلم والمعرفة يمتلك المهارات والمعارف والقيم الايجابية نحو مجتمعه للوصول إلى مدرسة ذات جودة شاملة وبيئة عمل تعاونية بين جميع المؤثرين والمتأثرين.",
    },
    {
      title: "رؤية المدرسة",
      description:
        "تنشئة جيل واع متميز يواكب التقدم العلمي ويتوافق مع القيم الدينية والأخلاقية ويمتلك المهارات الأساسية للتفكير والإلهام والتفاعل البناء القادر على حل المشكلات ومواكبة مستجدات الحياة في ظل بيئة تربوية محفزة ومشاركة مجتمعية ايجابية.",
    },
    {
      title: "رسالة المدرسة",
      description:
        "تهدف المدرسة إلى تخريج جيل ينفع نفسه وأهله ووطنه معتزا بدينه يحمل راية الخير ويدافع عنها من خلال تعزيز القيم والأخلاق الدينية وتوظيف تقنيات متطورة وأساليب حديثة لصقل المواهب وتنمية التفكير الحر والتعلم الذاتي والنشط لدعم المهارات التكنولوجية والوصول إلى المستوى الأعلى في العملية التعليمية، وتخريج طلبة قادرين على دخول سوق العمل بثقة، معتمدين على كادر مؤهل ومسؤول ومشاركة مجتمعية فاعلة.",
    },
  ];

  return (
    <div className="min-h-screen" dir="rtl">
      <SiteHeader />
      <main
        className="flex min-h-screen flex-col items-center justify-center p-6 pt-32"
        style={{
          background:
            "radial-gradient(circle at 50% 18%, var(--brand-100) 0%, #ffffff 58%)",
        }}
      >
        {!isRegistrationPage && (
          <RadialOrbitalTimeline timelineData={timelineData} selectedHref={selectedHref} />
        )}

      {isBranchesPage ? (
        <>
          <ContainerScroll
            titleComponent={
              <h1 className="-mt-28 mb-8 w-full text-center text-4xl font-bold leading-tight text-[var(--brand-900)] md:-mt-36 md:mb-12 md:text-6xl">
                الجبيهة وشفا بدران وإربد
              </h1>
            }
          >
            <div className="relative h-full w-full">
              <Image
                src="/branches-1.png"
                alt="فروع المدارس"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 960px, 100vw"
                priority
              />
            </div>
          </ContainerScroll>

          <section className="w-full max-w-4xl rounded-2xl border border-[var(--brand-300)] bg-white/90 p-8 shadow-[0_10px_30px_rgba(21,85,106,0.12)] text-right">
            <h2 className="text-2xl font-bold text-[var(--brand-900)]">
              مدارسنا أقرب لك في كل مرحلة
            </h2>
            <p className="mt-4 leading-8 text-[var(--brand-800)]">
              في فروعنا في <strong>الجبيهة</strong> و<strong>شفا بدران</strong> و
              <strong>إربد</strong>، نمنح أبناءكم تجربة تعليمية متكاملة تجمع بين الجودة
              الأكاديمية، والانضباط القيمي، والأنشطة التي تبني الشخصية. كل فرع مصمم ليقدم بيئة
              آمنة ومحفزة، مع كادر تربوي متخصص، ومرافق حديثة، وخطط تطوير مستمرة تراعي الفروق
              الفردية وتدعم التميز.
            </p>
            <p className="mt-4 leading-8 text-[var(--brand-800)]">
              عندما تختار أحد فروعنا، فأنت تختار مؤسسة تعليمية تتعامل مع رحلة الطالب على أنها
              مشروع نجاح طويل المدى: تأسيس قوي، متابعة دقيقة، تواصل فعّال مع الأسرة، وتمكين حقيقي
              للمهارات الأكاديمية والحياتية. وجودنا في هذه المناطق الثلاث يضمن وصولا أسهل
              للعائلات، ومعيارا موحدا للجودة في كل فرع.
            </p>
            <p className="mt-4 leading-8 text-[var(--brand-800)]">
              انضموا إلى مجتمعنا التعليمي اليوم، واكتشفوا لماذا أصبحت فروعنا في الجبيهة وشفا
              بدران وإربد خيارا مفضلا للأهالي الباحثين عن تعليم واثق، متوازن، وموجّه للمستقبل.
            </p>
            <LoadingLink
              href="/registration-requests"
              className="mt-8 inline-flex rounded-md bg-[var(--brand-600)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-700)]"
            >
              ابدأ طلب التسجيل الآن
            </LoadingLink>
          </section>
        </>
      ) : isRegistrationPage ? (
        <section className="w-full max-w-5xl rounded-2xl border border-[var(--brand-300)] bg-white/90 p-6 shadow-[0_10px_30px_rgba(21,85,106,0.12)] md:p-8">
          <h1 className="text-right text-3xl font-bold text-[var(--brand-900)]">تسجيل الطالب</h1>
          <p className="mt-2 text-right text-sm text-[var(--brand-700)]">
            يرجى تعبئة جميع الحقول المطلوبة كما في نموذج التسجيل.
          </p>

          <form className="mt-8 space-y-5 text-right" dir="rtl">
            <div>
              <label htmlFor="student-name" className="mb-2 block text-sm text-[var(--brand-900)]">
                اسم الطالب الرباعي (مطلوب)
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
                الجنسية (مطلوب)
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
                الجنس (مطلوب)
              </label>
              <select
                id="gender"
                name="gender"
                required
                defaultValue="ذكر"
                className="h-12 w-full rounded-none border border-slate-200 bg-[#ececec] px-3 outline-none focus:border-[var(--brand-500)]"
              >
                <option value="ذكر">ذكر</option>
                <option value="أنثى">أنثى</option>
              </select>
            </div>

            <div>
              <label htmlFor="birth-date" className="mb-2 block text-sm text-[var(--brand-900)]">
                تاريخ الميلاد (مطلوب) مثال: 09/27/2002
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
                حالة الطالب (مطلوب)
              </label>
              <select
                id="student-status"
                name="studentStatus"
                required
                defaultValue=""
                className="h-12 w-full rounded-none border border-slate-200 bg-[#ececec] px-3 outline-none focus:border-[var(--brand-500)]"
              >
                <option value="" disabled>
                  — الرجاء تحديد اختيار —
                </option>
                <option value="طالب جديد">طالب جديد</option>
                <option value="طالب حالي">طالب حالي</option>
                <option value="تحويل من مدرسة أخرى">تحويل من مدرسة أخرى</option>
              </select>
            </div>

            <div>
              <label htmlFor="grade" className="mb-2 block text-sm text-[var(--brand-900)]">
                الصف (مطلوب)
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
                هل ترغب بالإشتراك في المواصلات (مطلوب)
              </label>
              <select
                id="transport"
                name="transport"
                required
                defaultValue=""
                className="h-12 w-full rounded-none border border-slate-200 bg-[#ececec] px-3 outline-none focus:border-[var(--brand-500)]"
              >
                <option value="" disabled>
                  — الرجاء تحديد اختيار —
                </option>
                <option value="نعم">نعم</option>
                <option value="لا">لا</option>
              </select>
            </div>

            <div>
              <label htmlFor="address" className="mb-2 block text-sm text-[var(--brand-900)]">
                عنوان السكن (مطلوب)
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
                الهاتف (مطلوب)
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
                بريدك الإلكتروني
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
          <h1 className="text-center text-3xl font-bold text-[var(--brand-900)]">عن المدارس</h1>
          <div className="mt-10 space-y-10">
            {aboutSchoolsSections.map((section) => (
              <article key={section.title} className="border-b border-slate-200 pb-10 last:border-b-0">
                <h2 className="text-2xl font-bold text-[var(--brand-900)]">{section.title}</h2>
                <p className="mt-4 text-base leading-8 text-[var(--brand-800)]">
                  {section.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      ) : (
        <section className="w-full max-w-2xl rounded-2xl border border-[var(--brand-300)] bg-white/90 p-8 shadow-[0_10px_30px_rgba(21,85,106,0.12)] text-right">
          <p className="text-xs font-semibold tracking-[0.2em] text-[var(--brand-700)]">
            قسم من الموقع
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--brand-900)]">
            {selectedOption.title}
          </h1>
          <p className="mt-4 leading-7 text-[var(--brand-800)]">{selectedOption.description}</p>
          <LoadingLink
            href="/"
            className="mt-8 inline-flex rounded-md border border-[var(--brand-300)] px-4 py-2 text-sm font-medium text-[var(--brand-900)] transition-colors hover:bg-[var(--brand-100)]"
          >
            العودة للرئيسية
          </LoadingLink>
        </section>
      )}
      </main>
    </div>
  );
}

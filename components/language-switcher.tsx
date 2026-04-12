"use client";

import { useRouter } from "next/navigation";

interface LanguageSwitcherProps {
  currentLocale: "ar" | "en";
  ariaLabel: string;
  englishLabel: string;
  arabicLabel: string;
}

export default function LanguageSwitcher({
  currentLocale,
  ariaLabel,
  englishLabel,
  arabicLabel,
}: LanguageSwitcherProps) {
  const router = useRouter();

  return (
    <select
      id="language"
      name="language"
      defaultValue={currentLocale}
      aria-label={ariaLabel}
      className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 outline-none transition focus:border-slate-500"
      onChange={async (event) => {
        const nextLocale = event.target.value;
        await fetch("/api/locale", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ locale: nextLocale }),
        });
        router.refresh();
      }}
    >
      <option value="en">{englishLabel}</option>
      <option value="ar">{arabicLabel}</option>
    </select>
  );
}


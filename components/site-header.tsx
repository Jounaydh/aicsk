import Image from "next/image";
import Link from "next/link";
import { Home as HomeIcon, Languages } from "lucide-react";

export default function SiteHeader() {
  return (
    <header className="fixed top-0 z-30 w-full overflow-hidden border-b border-slate-100 bg-white/95 shadow-[0_6px_20px_-16px_rgba(15,55,72,0.45)] backdrop-blur-[1px]">
      <div className="relative flex h-28 w-full items-center justify-between px-4 sm:px-8" dir="ltr">
        <div className="flex items-center gap-2">
          <Languages size={18} className="text-slate-700" aria-hidden="true" />
          <select
            id="language"
            name="language"
            defaultValue="ar"
            aria-label="Language"
            className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 outline-none transition focus:border-slate-500"
          >
            <option value="en">English</option>
            <option value="ar">Arabic</option>
          </select>
        </div>

        <Link
          href="/"
          aria-label="Home"
          className="absolute left-1/2 inline-flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:-translate-y-0.5 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
        >
          <HomeIcon size={20} />
        </Link>

        <Image
          src="/logo.png"
          alt="Logo"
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

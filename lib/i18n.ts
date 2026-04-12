import { promises as fs } from "node:fs";
import path from "node:path";
import { cookies } from "next/headers";

export const SUPPORTED_LOCALES = ["ar", "en"] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

const DEFAULT_LOCALE: SupportedLocale = "ar";
const LOCALE_COOKIE = "locale";

type Dictionary = Record<string, string>;

const dictionaryCache = new Map<SupportedLocale, Promise<Dictionary>>();

function isSupportedLocale(value: string | undefined): value is SupportedLocale {
  if (!value) return false;
  return SUPPORTED_LOCALES.includes(value as SupportedLocale);
}

function decodePoString(value: string) {
  return value
    .replace(/\\"/g, "\"")
    .replace(/\\n/g, "\n")
    .replace(/\\r/g, "\r")
    .replace(/\\t/g, "\t");
}

function parsePo(content: string): Dictionary {
  const dict: Dictionary = {};
  const pattern = /msgid\s+"((?:\\"|[^"])*)"\s*[\r\n]+msgstr\s+"((?:\\"|[^"])*)"/g;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(content)) !== null) {
    const key = decodePoString(match[1]);
    const value = decodePoString(match[2]);
    if (!key) continue;
    dict[key] = value;
  }

  return dict;
}

async function loadDictionary(locale: SupportedLocale): Promise<Dictionary> {
  const cached = dictionaryCache.get(locale);
  if (cached) return cached;

  const loader = fs
    .readFile(path.join(process.cwd(), "locales", `${locale}.po`), "utf8")
    .then(parsePo);

  dictionaryCache.set(locale, loader);
  return loader;
}

export async function getCurrentLocale(): Promise<SupportedLocale> {
  const cookieStore = await cookies();
  const locale = cookieStore.get(LOCALE_COOKIE)?.value;
  if (isSupportedLocale(locale)) return locale;
  return DEFAULT_LOCALE;
}

export async function getTranslator(locale: SupportedLocale) {
  const dict = await loadDictionary(locale);

  return (key: string, vars?: Record<string, string | number>) => {
    const raw = dict[key] ?? key;
    if (!vars) return raw;
    return raw.replace(/\{\{(\w+)\}\}/g, (_, name: string) => `${vars[name] ?? ""}`);
  };
}

export async function getI18n() {
  const locale = await getCurrentLocale();
  const t = await getTranslator(locale);
  return { locale, t };
}


export const languageNames = {
  en: "English",
  ar: "العربية",
  fr: "Français",
  de: "Deutsch",
  es: "Español",
  it: "Italiano",
  pt: "Português",
  nl: "Nederlands",
  pl: "Polski",
  uk: "Українська",
  ru: "Русский",
  ro: "Română",
  sv: "Svenska",
  da: "Dansk",
  no: "Norsk",
  fi: "Suomi",
  el: "Ελληνικά",
  tr: "Türkçe",
  fa: "فارسی",
  ps: "پښتو",
  ur: "اردو",
} as const;
export const locales = Object.keys(languageNames) as (keyof typeof languageNames)[];
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

const rtlLocales: readonly string[] = ["ar", "fa", "ps", "ur"];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDirection(locale: Locale): "ltr" | "rtl" {
  return rtlLocales.includes(locale) ? "rtl" : "ltr";
}

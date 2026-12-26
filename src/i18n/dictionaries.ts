import { notFound } from "next/navigation";
import { lang } from "next/root-params";

import { isLocale, type Locale } from "./config";
import { cache } from "react";
import en from "./messages/en.json";
import volunteerPhrases from "./volunteer.json";
import journeyPhrases from "./journey.json";

/** English is the source of truth: every other language must have the same keys. */
export type Dictionary = typeof en;

type Sheet = Record<string, string>;
const loaders: Record<Exclude<Locale, "en">, () => Promise<Sheet>> = {
  ar: async () => (await import("./translations/ar.json")).default,
  fr: async () => (await import("./translations/fr.json")).default,
  de: async () => (await import("./translations/de.json")).default,
  es: async () => (await import("./translations/es.json")).default,
  it: async () => (await import("./translations/it.json")).default,
  pt: async () => (await import("./translations/pt.json")).default,
  nl: async () => (await import("./translations/nl.json")).default,
  pl: async () => (await import("./translations/pl.json")).default,
  uk: async () => (await import("./translations/uk.json")).default,
  ru: async () => (await import("./translations/ru.json")).default,
  ro: async () => (await import("./translations/ro.json")).default,
  sv: async () => (await import("./translations/sv.json")).default,
  da: async () => (await import("./translations/da.json")).default,
  no: async () => (await import("./translations/no.json")).default,
  fi: async () => (await import("./translations/fi.json")).default,
  el: async () => (await import("./translations/el.json")).default,
  tr: async () => (await import("./translations/tr.json")).default,
  fa: async () => (await import("./translations/fa.json")).default,
  ps: async () => (await import("./translations/ps.json")).default,
  ur: async () => (await import("./translations/ur.json")).default,
};
const getPhrases = cache(async (locale: Locale): Promise<Sheet> =>
  locale === "en"
    ? {}
    : { ...(await loaders[locale]()), ...journeyPhrases[locale], ...volunteerPhrases[locale] },
);
const fixed = new Set([
  "credit",
  "src",
  "icon",
  "slug",
  "href",
  "url",
  "type",
  "lang",
  "imageFocus",
  "id",
  "photo",
  "phoneNumber",
  "imagePath",
  "key",
  "variant",
]);
/** Translate display strings only. Routing keys, form values and media objects stay canonical. */
export async function localized<T>(data: T): Promise<T> {
  const locale = await getLocale();
  if (locale === "en") return data;
  const sheet = await getPhrases(locale);
  function visit(value: unknown): unknown {
    if (typeof value === "string")
      return Object.hasOwn(sheet, value) && sheet[value] ? sheet[value] : value;
    if (Array.isArray(value)) return value.map(visit);
    if (value && typeof value === "object") {
      if ("width" in value && "height" in value && "src" in value) return value;
      return Object.fromEntries(
        Object.entries(value).map(([key, entry]) => [key, fixed.has(key) ? entry : visit(entry)]),
      );
    }
    return value;
  }
  return visit(data) as T;
}
/** The current locale, read from the `[lang]` URL segment. Server-only. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!isLocale(value)) notFound();
  return value;
}

/** UI strings (labels, buttons, nav) for the current locale. Server-only. */
export async function getDictionary(): Promise<Dictionary> {
  const dict = await localized(en);
  return { ...dict, enquiry: { ...dict.enquiry, languages: en.enquiry.languages } };
}

"use client";
import { languageNames, locales, type Locale } from "@/i18n/config";

export function LanguagePicker({ locale, label }: { locale: Locale; label: string }) {
  return (
    <label className="language-picker">
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <ellipse cx="12" cy="12" rx="4" ry="10" />
        <path d="M2 12h20" />
      </svg>
      <select
        value={locale}
        aria-label={label}
        onChange={(e) => {
          const url = new URL(location.href);
          url.pathname = url.pathname.replace(/^\/[^/]+/, "/" + e.target.value);
          location.assign(url.href);
        }}
      >
        {locales.map((code) => (
          <option key={code} lang={code} value={code}>
            {languageNames[code]}
          </option>
        ))}
      </select>
    </label>
  );
}

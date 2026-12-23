import { getDictionary, getLocale, localized } from "@/i18n/dictionaries";
import { languageNames } from "@/i18n/config";
import { localePath } from "@/i18n/paths";
import { pathways, assistance, getSite } from "@/lib/content";
import { EnquiryForm } from "../forms/EnquiryForm";

export async function Enquiry({ kind }: { kind: keyof typeof pathways | "help" }) {
  const [dict, locale, site] = await Promise.all([getDictionary(), getLocale(), getSite()]);
  const canSend = Boolean(
    process.env.RESEND_API_KEY &&
    process.env.CONTACT_FROM_EMAIL &&
    process.env.EMAIL_TRANSPORT !== "log",
  );
  const options = await localized(pathways);
  const language = locale === "ps" ? 2 : locale === "fa" ? 1 : 0;
  const help =
    locale === "en" || language
      ? assistance
      : [{ ...(await localized(assistance[0]!)), lang: locale }, ...assistance.slice(1)];
  if (!site.email) return null;
  return (
    <EnquiryForm
      kind={kind}
      pathway={kind === "help" ? undefined : options[kind]}
      initial={language}
      copy={{
        ...dict.enquiry,
        languages:
          language || locale === "en"
            ? dict.enquiry.languages
            : [languageNames[locale], ...dict.enquiry.languages.slice(1)],
      }}
      help={help}
      email={site.email}
      privacy={localePath(locale, "/privacy")}
      canSend={canSend}
    />
  );
}

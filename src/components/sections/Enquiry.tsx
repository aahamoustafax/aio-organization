import { getDictionary, getLocale } from "@/i18n/dictionaries";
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
  if (!site.email) return null;
  return (
    <EnquiryForm
      kind={kind}
      pathway={kind === "help" ? undefined : pathways[kind]}
      copy={dict.enquiry}
      help={assistance}
      email={site.email}
      privacy={localePath(locale, "/privacy")}
      canSend={canSend}
    />
  );
}

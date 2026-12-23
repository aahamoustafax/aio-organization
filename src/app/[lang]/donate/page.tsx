import { checkoutMode } from "@/lib/donations/stripe";
import Link from "next/link";
import type { ResolvingMetadata } from "next";

import { Reveal } from "@/components/motion";
import { GiftPlanner } from "@/components/sections/GiftPlanner";
import { CtaBand, PageHeader } from "@/components/sections";
import { Container, Heading } from "@/components/ui";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/paths";
import { getPage, getSite } from "@/lib/content";
import { breadcrumb, pageMetadata } from "@/lib/pageHelpers";

export const generateMetadata = (_props: unknown, parent: ResolvingMetadata) =>
  pageMetadata("donate", "/donate", parent);

export default async function DonatePage() {
  const site = await getSite();
  const [page, dict, locale] = await Promise.all([getPage("donate"), getDictionary(), getLocale()]);

  return (
    <>
      <PageHeader
        breadcrumb={breadcrumb(dict, locale, [{ label: page.intro.eyebrow }])}
        {...page.intro}
      />
      <Container className="pt-16 pb-4 sm:pt-20">
        {site.email && (
          <GiftPlanner mode={checkoutMode()} inline copy={dict.giving} email={site.email} />
        )}
        <div className="mb-10 flex flex-wrap gap-6">
          <Link className="text-link" href={localePath(locale, "/zakat-calculator")}>
            {dict.nav.zakat}
          </Link>
          <Link className="text-link" href={localePath(locale, "/partner#support-form")}>
            {dict.form.topics.donate}
          </Link>
          <Link className="text-link" href={localePath(locale, "/faq")}>
            {dict.campaign.read}
          </Link>
        </div>
        <Reveal>
          <aside
            aria-labelledby="receipts-title"
            className="max-w-3xl rounded-2xl border-l-4 border-cta bg-surface-muted p-6 sm:p-8"
          >
            <Heading level={2} size="sm" id="receipts-title" className="text-primary">
              {page.receipts.title}
            </Heading>
            <p className="mt-3 text-lg">{page.receipts.body}</p>
          </aside>
        </Reveal>
      </Container>

      <CtaBand
        {...page.cta}
        action={{ ...page.cta.action, href: localePath(locale, page.cta.action.href) }}
      />
    </>
  );
}

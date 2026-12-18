import type { ResolvingMetadata } from "next";

import { DonateButton } from "@/components/layout/DonateButton";
import { Reveal } from "@/components/motion";
import { CtaBand, PageHeader } from "@/components/sections";
import { Container, Heading } from "@/components/ui";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/paths";
import { getPage, getSite } from "@/lib/content";
import { donationFormUrl } from "@/lib/donations";
import { breadcrumb, pageMetadata } from "@/lib/pageHelpers";

export const generateMetadata = (_props: unknown, parent: ResolvingMetadata) =>
  pageMetadata("donate", "/donate", parent);

/**
 * Online giving once a donation form is set (ADR 0016): the button opens it in a popup on this page.
 * Until then, "Donations opening soon".
 */
export default async function DonatePage() {
  const [page, site, dict, locale] = await Promise.all([
    getPage("donate"),
    getSite(),
    getDictionary(),
    getLocale(),
  ]);
  const formUrl = donationFormUrl(site.donationForm);
  const intro = formUrl ? page.online.intro : page.intro;

  return (
    <>
      <PageHeader
        breadcrumb={breadcrumb(dict, locale, [{ label: intro.eyebrow }])}
        {...intro}
        meta={
          formUrl && (
            <DonateButton
              href={localePath(locale, "/donate")}
              label={page.online.action}
              formUrl={formUrl}
              labels={dict.donation}
              size="lg"
            />
          )
        }
      />
      <Container className="pt-16 pb-4 sm:pt-20">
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

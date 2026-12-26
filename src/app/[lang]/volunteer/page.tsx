import type { ResolvingMetadata } from "next";
import { PageHeader } from "@/components/sections";
import { BankLinks } from "@/components/sections/BankFeatures";
import { Container } from "@/components/ui";
import { getDictionary, getLocale, localized } from "@/i18n/dictionaries";
import { getPage, bank, sections } from "@/lib/content";
import { breadcrumb, pageMetadata } from "@/lib/pageHelpers";
import { BankContact, BankTargets } from "@/components/sections/Bank";
export const generateMetadata = (_props: unknown, parent: ResolvingMetadata) =>
  pageMetadata("volunteer", "/volunteer", parent);
export default async function Page() {
  const [page, dict, locale, b] = await Promise.all([
    getPage("volunteer"),
    getDictionary(),
    getLocale(),
    localized(bank),
  ]);
  return (
    <>
      <PageHeader
        breadcrumb={breadcrumb(dict, locale, [{ label: page.intro.title }])}
        {...page.intro}
        eyebrow={b.pilot}
        meta={<BankLinks keys={["register", "assistance", "organizations", "account"]} />}
      />
      <Container className="bank">
        <h2>{b.intro}</h2>
        <BankLinks grid keys={sections} />
        <ol className="bank-steps">
          {b.process.map((s, i) => (
            <li key={s}>
              <strong>0{i + 1}</strong>
              {s}
            </li>
          ))}
        </ol>
        <BankTargets />
        <BankContact />
      </Container>
    </>
  );
}

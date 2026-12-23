import type { ResolvingMetadata } from "next";
import { PageHeader } from "@/components/sections";
import { Container } from "@/components/ui";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getPage } from "@/lib/content";
import { breadcrumb, pageMetadata } from "@/lib/pageHelpers";
import { Zakat } from "@/components/sections/Zakat";
export const generateMetadata = (_props: unknown, parent: ResolvingMetadata) =>
  pageMetadata("zakat", "/zakat-calculator", parent);
export default async function Page() {
  const [page, dict, locale] = await Promise.all([getPage("zakat"), getDictionary(), getLocale()]);
  return (
    <>
      <PageHeader
        breadcrumb={breadcrumb(dict, locale, [{ label: page.intro.title }])}
        {...page.intro}
      />
      <Container>
        <Zakat copy={dict.zakat} />
      </Container>
    </>
  );
}

import type { ResolvingMetadata } from "next";
import { PageHeader } from "@/components/sections";
import { Container } from "@/components/ui";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getPage } from "@/lib/content";
import { breadcrumb, pageMetadata } from "@/lib/pageHelpers";
import { Enquiry } from "@/components/sections/Enquiry";
export const generateMetadata = (_props: unknown, parent: ResolvingMetadata) =>
  pageMetadata("professionals", "/healthcare-professionals", parent);
export default async function Page() {
  const [page, dict, locale] = await Promise.all([
    getPage("professionals"),
    getDictionary(),
    getLocale(),
  ]);
  return (
    <>
      <PageHeader
        breadcrumb={breadcrumb(dict, locale, [{ label: page.intro.title }])}
        {...page.intro}
      />
      <Container>
        <Enquiry kind="professionals" />
      </Container>
    </>
  );
}

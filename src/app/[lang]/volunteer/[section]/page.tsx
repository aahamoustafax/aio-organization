import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/sections";
import Link from "next/link";
import { BankContact, BankDetails } from "@/components/sections/Bank";
import { Container } from "@/components/ui";
import { getDictionary, getLocale, localized } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/paths";
import { bank, paths, sections } from "@/lib/content";
import { breadcrumb } from "@/lib/pageHelpers";
type Props = { params: Promise<{ section: string }> };
export function generateStaticParams() {
  return sections.map((section) => ({ section }));
}
async function select({ params }: Props) {
  const { section } = await params;
  const id = sections.find((s) => s === section);
  if (!id) notFound();
  const [title, lead] = await localized(paths[id]);
  return { id, title: title!, lead: lead! };
}
export async function generateMetadata(props: Props) {
  const { id, title, lead } = await select(props);
  return {
    title,
    description: lead,
    alternates: { canonical: localePath(await getLocale(), "/volunteer/" + id) },
    robots: id === "account" ? { index: false } : undefined,
  };
}
export default async function Page(props: Props) {
  const [{ id, title, lead }, dict, locale, b] = await Promise.all([
    select(props),
    getDictionary(),
    getLocale(),
    localized(bank),
  ]);
  return (
    <>
      <PageHeader
        photo={
          id === "seniors" || id === "home-care"
            ? "/images/companionship.webp"
            : id === "register" || id === "organizations"
              ? "/images/packing-day.webp"
              : id === "students"
                ? "/images/orientation.webp"
                : id === "assistance"
                  ? "/images/delivery.webp"
                  : undefined
        }
        title={title}
        lead={lead}
        eyebrow={b.title}
        breadcrumb={breadcrumb(dict, locale, [
          { label: b.title, path: "/volunteer" },
          { label: title },
        ])}
      />
      <Container className="bank">
        <Suspense fallback={<p aria-busy="true">{b.title}…</p>}>
          <BankDetails id={id} />
        </Suspense>
        <BankContact />
        <Link href={localePath(locale, "/volunteer")} className="text-link">
          {b.title}
        </Link>
      </Container>
    </>
  );
}

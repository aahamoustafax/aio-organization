import { Suspense } from "react";
import Link from "next/link";
import { Container } from "@/components/ui";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/paths";
import { confirmedGift, checkoutMode } from "@/lib/donations/stripe";
export const metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer" as const,
};

type Query = Promise<Record<string, string | string[] | undefined>>;
async function Confirmation({ query }: { query: Query }) {
  const [{ giving: g, nav }, locale, params] = await Promise.all([
    getDictionary(),
    getLocale(),
    query,
  ]);
  const paid = await confirmedGift(params.session_id).catch(() => false);
  const test = checkoutMode() === "test";
  return (
    <Container className="py-20">
      <h1 className="font-display text-display-md font-semibold text-primary">
        {paid ? (test ? g.testResult : g.paid) : g.pending}
      </h1>
      <p className="my-6 max-w-xl text-lg">
        {paid ? (test ? g.sandbox : g.paidNote) : g.pendingNote}
      </p>
      {paid && (
        <p className="mb-5">
          <Link className="text-link" href={localePath(locale, "/#progress")}>
            {g.track}
          </Link>
        </p>
      )}
      <Link className="text-link" href={localePath(locale, paid ? "/" : "/contact")}>
        {paid ? nav.home : nav.contact}
      </Link>
    </Container>
  );
}
export default function ReturnPage({ searchParams }: { searchParams: Query }) {
  return (
    <Suspense fallback={<div className="min-h-64" aria-busy="true" />}>
      <Confirmation query={searchParams} />
    </Suspense>
  );
}

import "server-only";
import { cookies } from "next/headers";
import { z } from "zod";
import { ensure, identifier } from "./validation";
import type { FormKey } from "@/content/bank";
export const coordinator = "info@azaninternational.org";
const url = process.env.AIO_SUPABASE_URL?.replace(/\/$/, "");
const publishable = process.env.AIO_SUPABASE_PUBLISHABLE_KEY;
const secret = process.env.AIO_SUPABASE_SECRET_KEY;
export const configured = !!(
  url &&
  /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) &&
  secret &&
  publishable &&
  z.uuid().safeParse(process.env.AIO_COORDINATOR_ID).success &&
  process.env.AIO_BANK_OPEN === "true"
);
export const cookieName = process.env.NODE_ENV === "production" ? "__Host-aio-bank" : "aio-bank";
export async function auth(path: "otp" | "verify" | "user", body?: object, token?: string) {
  ensure(configured);
  const res = await fetch(url + "/auth/v1/" + path, {
    method: body ? "POST" : "GET",
    headers: {
      apikey: publishable!,
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(12000),
  });
  ensure(res.ok);
  return res.json();
}
export async function session() {
  if (!configured) return null;
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return null;
  try {
    const user = await auth("user", undefined, token);
    ensure(user.email_confirmed_at && !user.is_anonymous);
    const id = identifier(user.id),
      email = z.email().parse(user.email).toLowerCase();
    return { id, email, admin: email === coordinator && id === process.env.AIO_COORDINATOR_ID };
  } catch {
    return null;
  }
}
export type User = NonNullable<Awaited<ReturnType<typeof session>>>;
export type Entry = {
  id: string;
  owner_id: string;
  email: string;
  kind: FormKey | "assignment" | "opportunity" | "certificate" | "letter" | "note";
  state: "review" | "approved" | "declined" | "assigned" | "submitted" | "completed";
  details: Record<string, string>;
  reference: string | null;
  request_id: string | null;
  minutes: number;
  shared: boolean;
  created_at: string;
  updated_at: string;
  reviewed_by: string | null;
};
export async function records(
  query: string,
  method: "GET" | "POST" | "PATCH" = "GET",
  values?: Partial<Entry>,
): Promise<Entry[]> {
  ensure(configured);
  const res = await fetch(url + "/rest/v1/aio_bank?" + query, {
    method,
    body: values ? JSON.stringify(values) : undefined,
    headers: {
      apikey: secret!,
      ...(secret!.startsWith("eyJ") ? { Authorization: "Bearer " + secret } : {}),
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  });
  ensure(res.ok);
  const result = await res.json();
  ensure(Array.isArray(result) && (method === "GET" || result.length === 1));
  return result;
}
export async function inbox(user: User) {
  const rows: Entry[] = [];
  for (;;) {
    const batch = await records(
      (user.admin ? "" : "owner_id=eq." + user.id + "&kind=neq.note&") +
        "order=created_at.desc,id&limit=250&offset=" +
        rows.length,
    );
    rows.push(...batch);
    if (batch.length < 250) return rows;
  }
}
export async function openings() {
  if (!configured) return [];
  return records("select=id,details&kind=eq.opportunity&state=eq.approved&order=created_at.desc");
}
export async function statistics() {
  let total = 0,
    minutes = 0;
  for (;;) {
    const batch = await records(
      "kind=eq.assignment&state=eq.completed&select=minutes&order=id&limit=250&offset=" + total,
    );
    total += batch.length;
    minutes += batch.reduce((sum, row) => sum + row.minutes, 0);
    if (batch.length < 250) return { total, hours: Math.round(minutes / 60) };
  }
}

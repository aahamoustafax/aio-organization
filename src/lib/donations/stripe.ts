import "server-only";
import { z } from "zod";
import en from "@/i18n/messages/en.json";

const sessions = "https://api.stripe.com/v1/checkout/sessions";
const marker = "aio-community";
const input = z
  .object({
    amount: z.string().regex(/^[0-9]{1,6}(?:\.[0-9]{1,2})?$/),
    fund: z.enum(en.giving.options),
    monthly: z.boolean(),
    attempt: z.uuid(),
    dedication: z.string().trim().min(1).max(100).optional(),
    comment: z.string().trim().min(1).max(200).optional(),
  })
  .strict();

export function checkoutMode() {
  const key = process.env.AIO_STRIPE_SECRET_KEY ?? "";
  const mode = process.env.AIO_STRIPE_MODE;
  if (mode === "live" && process.env.VERCEL_ENV === "production" && /^(sk|rk)_live_\w+$/.test(key))
    return "live";
  if (mode === "test" && process.env.VERCEL_ENV !== "production" && /^(sk|rk)_test_\w+$/.test(key))
    return "test";
  return "off";
}

function auth() {
  return { Authorization: "Bearer " + process.env.AIO_STRIPE_SECRET_KEY };
}

export async function startSession(value: unknown) {
  const mode = checkoutMode();
  const parsed = input.safeParse(value);
  if (mode === "off" || !parsed.success) return null;
  const { amount, fund, monthly, attempt } = parsed.data;
  const cents = Math.round(Number(amount) * 100);
  if (cents < 100 || cents > 99999999) return null;
  const root =
    mode === "live"
      ? "https://www.azaninternational.org"
      : process.env.VERCEL_URL
        ? "https://" + process.env.VERCEL_URL
        : "http://localhost:3000";
  const context = monthly ? "subscription_data" : "payment_intent_data";
  const fields = new URLSearchParams({
    mode: monthly ? "subscription" : "payment",
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "cad",
    "line_items[0][price_data][unit_amount]": String(cents),
    "line_items[0][price_data][product_data][name]": "Azan International Organization • " + fund,
    "line_items[0][price_data][product_data][description]": en.giving.purpose,
    "payment_method_types[0]": "card",
    "metadata[source]": marker,
    "metadata[program]": fund,
    [context + "[metadata][program]"]: fund,
    success_url: root + "/en/donate/return?session_id={CHECKOUT_SESSION_ID}",
    cancel_url: root + "/en/donate",
  });
  for (const key of ["dedication", "comment"] as const) {
    const note = parsed.data[key];
    if (note) fields.set("metadata[" + key + "]", note);
  }
  if (monthly) fields.set("line_items[0][price_data][recurring][interval]", "month");
  else fields.set("submit_type", "donate");
  const response = await fetch(sessions, {
    method: "POST",
    headers: {
      ...auth(),
      "Idempotency-Key": "aio-" + attempt,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: fields,
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
    redirect: "error",
  });
  if (!response.ok) return null;
  const session = await response.json();
  if (
    session.livemode !== (mode === "live") ||
    typeof session.url !== "string" ||
    !session.url.startsWith("https://checkout.stripe.com/")
  )
    return null;
  return session.url as string;
}

/** Never rely on a browser redirect alone as evidence of a completed gift. */
export async function confirmedGift(id: unknown) {
  const mode = checkoutMode();
  if (mode === "off" || typeof id !== "string" || !/^cs_(test|live)_[a-zA-Z0-9]{10,180}$/.test(id))
    return false;
  const response = await fetch(sessions + "/" + id, {
    headers: auth(),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
    redirect: "error",
  });
  if (!response.ok) return false;
  const session = await response.json();
  return (
    session.id === id &&
    session.metadata?.source === marker &&
    session.livemode === (mode === "live") &&
    session.currency === "cad" &&
    session.amount_total > 0 &&
    session.status === "complete" &&
    session.payment_status === "paid"
  );
}

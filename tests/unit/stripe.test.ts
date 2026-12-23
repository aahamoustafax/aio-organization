// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
import { checkoutMode, startSession, confirmedGift } from "@/lib/donations/stripe";
const gift = {
  amount: "76.05",
  fund: "Healthcare",
  monthly: false,
  attempt: "ed52052d-5f7b-4223-9368-828354dfef6e",
};
const url = "https://checkout.stripe.com/c/pay/test";
const id = "cs_test_sample0000000";
const request = vi.fn<typeof fetch>();
describe("hosted donations", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", request);
    vi.stubEnv("AIO_STRIPE_MODE", "test");
    vi.stubEnv("AIO_STRIPE_SECRET_KEY", "rk_test_placeholder");
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("VERCEL_URL", "preview.example.org");
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    request.mockReset();
  });
  it("disables checkout without matching credentials and never takes live money in previews", async () => {
    vi.stubEnv("AIO_STRIPE_SECRET_KEY", "");
    expect(await startSession(gift)).toBeNull();
    vi.stubEnv("AIO_STRIPE_SECRET_KEY", "rk_live_placeholder");
    vi.stubEnv("AIO_STRIPE_MODE", "live");
    expect(checkoutMode()).toBe("off");
    vi.stubEnv("VERCEL_ENV", "production");
    expect(checkoutMode()).toBe("live");
    vi.stubEnv("AIO_STRIPE_MODE", "test");
    expect(checkoutMode()).toBe("off");
    expect(request).not.toHaveBeenCalled();
  });
  it("rejects malformed amounts, invalid programs and injected checkout parameters", async () => {
    for (const change of [
      { amount: "-3" },
      { amount: "0.99" },
      { amount: "1000000" },
      { amount: "7.999" },
      { amount: "2e5" },
      { fund: "Unknown" },
      { currency: "usd" },
      { monthly: "yes" },
      { attempt: "invalid" },
    ])
      expect(await startSession({ ...gift, ...change })).toBeNull();
    expect(request).not.toHaveBeenCalled();
  });
  it.each([false, true])("creates the right CAD price, monthly=%s", async (monthly) => {
    request.mockResolvedValue(Response.json({ url, livemode: false }));
    expect(await startSession({ ...gift, monthly })).toBe(url);
    const opts = request.mock.calls[0]![1]!;
    const form = opts.body as URLSearchParams;
    expect(form.get("mode")).toBe(monthly ? "subscription" : "payment");
    expect(form.get("line_items[0][price_data][unit_amount]")).toBe("7605");
    expect(form.get("line_items[0][price_data][currency]")).toBe("cad");
    expect(form.get("line_items[0][price_data][recurring][interval]")).toBe(
      monthly ? "month" : null,
    );
    expect(form.get("metadata[program]")).toBe("Healthcare");
    expect(form.get("success_url")).toBe(
      "https://preview.example.org/en/donate/return?session_id={CHECKOUT_SESSION_ID}",
    );
    expect(new Headers(opts.headers).get("Idempotency-Key")).toBe("aio-" + gift.attempt);
  });
  it("does not hand off to a non-Stripe host", async () => {
    request.mockResolvedValue(
      Response.json({ url: "https://checkout.stripe.com.example.org", livemode: false }),
    );
    expect(await startSession(gift)).toBeNull();
  });
  it("requires a verified paid AIO session before displaying success", async () => {
    expect(await confirmedGift("../bad")).toBe(false);
    expect(request).not.toHaveBeenCalled();
    const paid = {
      id,
      status: "complete",
      payment_status: "paid",
      currency: "cad",
      amount_total: 7605,
      metadata: { source: "aio-community" },
      livemode: false,
    };
    for (const change of [
      { metadata: {} },
      { livemode: true },
      { payment_status: "unpaid" },
      { currency: "usd" },
      { status: "open" },
    ]) {
      request.mockResolvedValueOnce(Response.json({ ...paid, ...change }));
      expect(await confirmedGift(id)).toBe(false);
    }
    request.mockResolvedValueOnce(Response.json(paid));
    expect(await confirmedGift(id)).toBe(true);
  });
});

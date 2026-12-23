"use server";
import { headers } from "next/headers";
import { createRateLimiter } from "@/lib/rateLimit";
import { checkoutMode, startSession } from "@/lib/donations/stripe";
const available = createRateLimiter({ limit: 8, windowMs: 60000 });
export async function beginGift(input: unknown) {
  if (checkoutMode() === "off") return null;
  const h = await headers();
  const ip = h.get("x-vercel-forwarded-for") ?? h.get("x-forwarded-for")?.split(",")[0] ?? "local";
  if (!available(ip)) return null;
  try {
    return await startSession(input);
  } catch {
    return null;
  }
}

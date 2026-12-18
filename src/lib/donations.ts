/** Hosts allowed to serve the donation form. Anything else is ignored rather than framed. */
const allowedHosts = new Set(["www.zeffy.com", "zeffy.com"]);

/**
 * The donation form to open in the Donate popup (ADR 0016), or `undefined` when online giving is
 * not set up. Only an https URL on an allowed host passes, so a typo can never frame another site.
 */
export function donationFormUrl(value: string | undefined): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && allowedHosts.has(url.hostname) ? url.href : undefined;
  } catch {
    return undefined;
  }
}

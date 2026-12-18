import type { Site } from "./types";

export const site: Site = {
  name: "Azan International Organization",
  shortName: "AIO",
  description:
    "An independent non-profit humanitarian initiative based in Hamilton, Ontario, working to bring medical supplies and healthcare support to people in need in Afghanistan.",
  tagline: "Bridging the Gap. Supporting Healthcare. Changing Lives.",
  location: { city: "Hamilton", region: "Ontario", country: "Canada" },
  email: "info@azaninternational.org",
  phone: "+1 365 323 6555",
  // TODO(foundation): add Facebook, Instagram and X profile URLs.
  socials: [],
  // TODO(foundation): add the Zeffy form once the account is set up (ADR 0016). Paste the iframe
  // src from Zeffy's embed code, e.g. donationForm: "https://www.zeffy.com/embed/donation-form/...".
  // Every Donate button then opens it in a popup.
};

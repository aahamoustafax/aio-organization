import type { Site } from "./types";

export const site: Site = {
  name: "Azan International Organization",
  shortName: "AIO",
  description:
    "An independent non-profit humanitarian initiative based in Hamilton, Ontario, working to bring medical supplies and healthcare support to people in need in Afghanistan.",
  tagline: "Bridging the Gap. Supporting Healthcare. Changing Lives.",
  location: { city: "Hamilton", region: "Ontario", postalCode: "L9C 7M7", country: "Canada" },
  // Head office, from the owner (2026-12-05).
  address: "200 Limeridge Road West",
  email: "info@azaninternational.org",
  phone: "+1 204 298 1145",
  // TODO(foundation): add Facebook, Instagram and X profile URLs.
  socials: [],
};

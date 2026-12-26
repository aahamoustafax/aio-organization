import { sections } from "@/content/bank";
/**
 * Public pages without a dynamic segment, as site paths (no language prefix).
 * Used by the sitemap; add new pages here.
 */
export const staticRoutes = [
  "/",
  "/about",
  "/about/governance",
  "/our-work",
  "/partner",
  "/get-involved",
  "/donate",
  "/contact",
  "/faq",
  "/get-help",
  "/impact",
  "/volunteer",
  ...sections.filter((s) => s !== "account").map((s) => "/volunteer/" + s),
  "/healthcare-professionals",
  "/privacy",
  "/accessibility",
] as const;

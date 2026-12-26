import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/paths";

/**
 * Site menu structure: the single source for the header, mobile menu and footer.
 * Labels come from the dictionary (UI strings); hrefs are localized here, so navigation components
 * receive ready-to-render data and stay simple.
 */

export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; children: NavLink[] };
export type NavItem = NavLink | NavGroup;

export type Navigation = {
  main: NavItem[];
  partner: NavLink;
  donate: NavLink;
};

export function isNavGroup(item: NavItem): item is NavGroup {
  return "children" in item;
}

export function buildNavigation(dict: Dictionary, locale: Locale): Navigation {
  const link = (label: string, path: string): NavLink => ({
    label,
    href: localePath(locale, path),
  });
  const { nav } = dict;

  return {
    main: [
      {
        label: nav.about,
        children: [
          link(nav.whoWeAre, "/about"),
          link(nav.founder, "/about#leadership"),
          link(nav.governance, "/about/governance"),
        ],
      },
      {
        label: nav.ourWork,
        children: [
          link(nav.all, "/our-work"),
          link(nav.health, "/our-work#healthcare"),
          link(nav.food, "/our-work#food-aid"),
          link(nav.kids, "/our-work#kids-food"),
          link(nav.training, "/our-work#medical-education"),
          link(nav.relief, "/our-work#humanitarian-assistance"),
        ],
      },
      {
        label: nav.getInvolved,
        children: [
          link(nav.ways, "/get-involved"),
          link(nav.volunteer, "/volunteer"),
          link(nav.seniors, "/volunteer/seniors"),
          link(nav.care, "/volunteer/home-care"),
          link(nav.doctors, "/healthcare-professionals"),
          link(nav.partner, "/partner"),
        ],
      },
      link(nav.impact, "/impact"),
      link(nav.help, "/get-help"),
      link(nav.contact, "/contact"),
    ],
    partner: link(nav.partner, "/partner"),
    donate: link(nav.donate, "/donate"),
  };
}

import hero from "../../public/images/harvest.webp";
import type { Home } from "./types";

/**
 * Home page copy. Hrefs are site paths without the language prefix; components add it.
 */
export const home: Home = {
  hero: {
    title: "Healthcare for the people who need it most, in Afghanistan.",
    lead: "A non-profit based in Hamilton, Ontario, sourcing medical supplies for hospitals and clinics in Afghanistan.",
    image: { src: hero, alt: "A volunteer in a blue AIO vest selecting fresh vegetables." },
    imageFocus: "50% 50%",
    backdrop: hero,
  },
  actions: {
    primary: { label: "Our services", href: "/our-work" },
    secondary: { label: "Contact us", href: "/contact" },
  },
  mission: {
    eyebrow: "Our mission",
    // The owner's wording (2026-12-11). Matches the About page.
    quote:
      "Azan International Organization (AIO) supports vulnerable communities in Afghanistan through essential healthcare, medical supplies, and equipment for hospitals and clinics, alongside support for mothers, children, and healthcare professionals. We also provide food assistance to families facing poverty and hunger. Through compassion, partnerships, and humanitarian action, we strive to save lives, restore hope, and build healthier, stronger communities.",
    attribution: "Azan International Organization",
  },
  programs: {
    eyebrow: "What we do",
    title: "Our services",
    lead: "Four services: medical equipment and supplies, life-saving care and emergency aid, medical education, and food aid.",
  },
  contact: {
    title: "Get in touch",
    body: "Want to donate supplies, volunteer or partner with us? We'd love to hear from you.",
    action: { label: "Contact us", href: "/contact" },
  },
};

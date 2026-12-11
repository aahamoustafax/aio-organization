import heroKabulGirls from "./images/hero-kabul-girls.jpg";
import heroKabulGirlsBackdrop from "./images/hero-kabul-girls-backdrop.jpg";
import type { Home } from "./types";

/**
 * Home page copy. Hrefs are site paths without the language prefix; components add it.
 */
export const home: Home = {
  hero: {
    title: "Healthcare for the people who need it most, in Afghanistan.",
    lead: "A non-profit based in Hamilton, Ontario, sourcing medical supplies for hospitals and clinics in Afghanistan.",
    // Stock photo until AIO has consented photos of its own work. Credit kept for records.
    image: {
      src: heroKabulGirls,
      alt: "A young girl in a red embroidered dress smiles broadly, with a friend behind her, in Kabul.",
      credit: {
        name: "Sohaib Ghyasi",
        url: "https://unsplash.com/photos/zCjn_psp7Qw",
        source: "Unsplash",
      },
    },
    imageFocus: "55% 35%",
    // Made from the photo's left 30% (a soft brick wall): mirrored, stretched and blurred.
    backdrop: heroKabulGirlsBackdrop,
  },
  actions: {
    primary: { label: "Our services", href: "/our-work" },
    secondary: { label: "Contact us", href: "/contact" },
  },
  mission: {
    eyebrow: "Our mission",
    // The owner's wording (2026-12-10). Matches the About page.
    quote:
      "We work to support vulnerable communities in Afghanistan by improving access to essential healthcare, providing medical equipment, supplies, and medicines to hospitals and clinics, supporting patients, mothers, and children, and offering training opportunities for healthcare professionals. In addition, we are committed to food aid and hunger relief by providing essential food assistance to vulnerable families, children, and individuals facing poverty and food insecurity. Through compassion, partnerships, and humanitarian action, we strive to improve lives, restore hope, and build healthier, stronger communities.",
    // Highlight the work itself: it is what a first-time reader needs to take away.
    emphasis: "healthcare",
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

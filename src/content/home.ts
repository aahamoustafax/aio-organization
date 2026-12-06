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
    primary: { label: "Our programs", href: "/our-work" },
    secondary: { label: "Contact us", href: "/contact" },
  },
  mission: {
    eyebrow: "Our mission",
    // Short mission (ADR 0011), healthcare only since ADR 0013. Matches the About page.
    quote:
      "We work to help people in need in Afghanistan get healthcare: medical supplies and medicines for hospitals and clinics, support for patients and for mothers and children, and training for the doctors who care for them.",
    // Highlight the work itself: it is what a first-time reader needs to take away.
    emphasis: "healthcare",
    attribution: "Azan International Organization",
  },
  programs: {
    eyebrow: "What we do",
    title: "Our programs",
    lead: "Three programs for healthcare in Afghanistan: medical equipment and supplies, life-saving care and emergency aid, and medical education.",
  },
  contact: {
    title: "Get in touch",
    body: "Want to donate supplies, volunteer or partner with us? We'd love to hear from you.",
    action: { label: "Contact us", href: "/contact" },
  },
};

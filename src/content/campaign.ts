import teaching from "./images/program-medical-education.jpg";
import relief from "./images/program-humanitarian-assistance.jpg";

export const campaign = {
  slides: [
    {
      lines: ["Supporting", "Communities.", "Delivering Hope."],
      description:
        "From Canada to Afghanistan, we connect families with essential healthcare, food and humanitarian support.",
      image: "/images/hope.webp",
      alt: "A girl and an AIO volunteer sharing a smile in a mountain village. AI illustration.",
      href: "/donate",
    },
    {
      lines: ["A full table.", "A brighter", "tomorrow."],
      description:
        "Help families facing displacement and hunger put nourishing food on the table, starting with local staples.",
      image: "/images/children.webp",
      alt: "A child sharing a meal with family. AI illustration.",
      href: "/our-work#kids-food",
    },
    {
      lines: ["Care begins", "with the right", "equipment."],
      description:
        "A blood pressure monitor or a working stethoscope can make a difference in a rural clinic. Offer equipment for assessment.",
      image: "/images/care.webp",
      alt: "A doctor listening to a patient’s breathing. AI illustration.",
      href: "/partner",
    },
  ],
  eyebrow: "Our work",
  title: "Explore our programs",
  programs: [
    {
      title: "Healthcare Support",
      image: "/images/care.webp",
      href: "/our-work#healthcare",
      description:
        "Help clinics in Afghanistan access the equipment they need to care for patients.",
    },
    {
      title: "Food Aid",
      image: "/images/supplies.webp",
      href: "/our-work#food-aid",
      description:
        "Bring flour, rice, lentils and other staples to families facing hunger or displacement.",
    },
    {
      title: "Kids Essential Food Aid",
      image: "/images/children.webp",
      href: "/our-work#kids-food",
      description:
        "Help parents put age-appropriate, nutritious food on the table for their children.",
    },
    {
      title: "Medical Education",
      image: teaching.src,
      href: "/our-work#medical-education",
      description:
        "Connect Afghan healthcare professionals with peers for training and mentorship.",
    },
    {
      title: "Emergency Assistance",
      image: relief.src,
      href: "/our-work#humanitarian-assistance",
      description: "Support local health teams caring for mothers and children in times of crisis.",
    },
    {
      title: "GTA Volunteers Network",
      image: "/images/volunteers.webp",
      href: "/volunteer",
      description:
        "Join a community drive, translate or help organize medical supplies in the Greater Toronto Area.",
    },
  ],
  help: "Where can we help?",
  helpLead:
    "Start with the support you need. AIO can explain what’s available and how to request a review.",
  needs: ["Medical assistance", "Food assistance", "Family support"],
  plan: "Our priorities for 2027",
  planLead: "Our goals for the year ahead, subject to funding, partner commitments and approvals.",
  goals: [
    ["10+", "potential partners to contact"],
    ["5+", "medical donors or suppliers to identify"],
    ["1", "health facility to assess"],
    ["1", "professional learning session to organize"],
  ],
  team: "GTA Volunteers Network",
  invite: "Your time can make a difference.",
  teamBody:
    "An afternoon sorting supplies in Ontario. A call to a clinic in Afghanistan. A conversation in a family’s own language. There’s a place for you in this work.",
};
export type Campaign = typeof campaign;

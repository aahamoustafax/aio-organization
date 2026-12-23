import type { About } from "./types";

// The vision is quoted word for word from the Organization Profile. The mission is the owner's
// wording (2026-12-11, healthcare and food aid) and matches the home page.
export const about: About = {
  intro: [
    "Azan International Organization (AIO) is an independent, non-profit humanitarian initiative established in 2020. Headquartered in Hamilton, Ontario, Canada, AIO works to improve the well-being of vulnerable people and underserved communities, with a primary program focus on Afghanistan.",
    "AIO seeks to connect people, hospitals and community organizations with essential resources, partnerships and practical support. Our work focuses on healthcare and food aid in Afghanistan.",
  ],
  mission:
    "Azan International Organization (AIO) supports vulnerable communities in Afghanistan through essential healthcare, medical supplies, and equipment for hospitals and clinics, alongside support for mothers, children, and healthcare professionals. We also provide food assistance to families facing poverty and hunger. Through compassion, partnerships, and humanitarian action, we strive to save lives, restore hope, and build healthier, stronger communities.",
  vision:
    "A world in which children, women, men and families—regardless of their circumstances or background—can access essential care, education and opportunities, live with dignity, and build a safer and healthier future.",
  values: [
    {
      title: "Dignity",
      description: "Every person deserves care and respect, whatever their circumstances.",
    },
    {
      title: "Compassion",
      description: "Our work starts with the people who are going without.",
    },
    {
      title: "Fairness",
      description:
        "Assistance is intended to be needs-based, without distinction based on age, gender, disability, ethnicity, religion or political belief.",
    },
    {
      title: "Led by need",
      description:
        "We aim to send what hospitals, clinics and communities have identified as needed.",
    },
    {
      title: "Accountability",
      description:
        "We aim to keep appropriate records of donations, spending and donated goods, with appropriate oversight.",
    },
  ],
  // TODO(foundation): short founder bio and any board members.
  leadership: [{ name: "Nasratullah Rahim", role: "Founder & President" }],
};

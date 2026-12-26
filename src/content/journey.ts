// Public program descriptions only. Never derive this view from private donation or bank records.
export const journey = {
  map: "Where we work",
  places: [
    {
      name: "Hamilton",
      region: "Canada",
      status: "Head office",
      text: "Our team in Hamilton plans to collect medical equipment and coordinate local volunteers.",
      action: "Hamilton Volunteer Bank",
      href: "/volunteer",
    },
    {
      name: "Afghanistan",
      region: "Healthcare in Afghanistan",
      status: "Planned",
      text: "The 2027 plan starts with a clinic assessment. Delivery depends on funding, approval and safe transport.",
      action: "Explore the 2027 plan",
      href: "/impact",
    },
  ],
  title: "Where your donation goes",
  example: "Medical equipment · 2027 plan",
  stages: [
    {
      title: "Review your gift",
      text: "Check the amount and currency on Stripe before paying.",
      photo: "/images/equipment.webp",
    },
    {
      title: "Identify needs",
      text: "Hospitals, clinics and community organizations tell us what they need most.",
      photo: "/images/health-clinic.webp",
    },
    {
      title: "Source and assess",
      text: "We seek donated and purchased supplies and check them for safety.",
      photo: "/images/supplies.webp",
    },
    {
      title: "Deliver and record",
      text: "After approval, AIO plans to arrange transport, document receipt and ask the clinic for feedback.",
      photo: "/images/response.webp",
    },
  ],
};

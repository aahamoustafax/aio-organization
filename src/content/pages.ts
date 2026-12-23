import type { SitePages } from "./types";

/**
 * Copy for every standalone page. Hrefs are site paths without the language prefix.
 * Only state facts the foundation has confirmed; anything pending is worded as such.
 */
export const pages: SitePages = {
  help: {
    intro: {
      photo: "/images/care.webp",
      eyebrow: "Get Help",
      title: "How can we help?",
      lead: "Start a conversation about medical, food or family support in Afghanistan. Choose English, Dari or Pashto below.",
    },
  },
  zakat: {
    intro: {
      photo: "/images/supplies.webp",
      eyebrow: "Giving",
      title: "Zakat Calculator",
      lead: "Estimate your annual Zakat in Canadian dollars. Your amounts stay on this device and are cleared when you reset the calculator.",
    },
  },
  impact: {
    intro: {
      photo: "/images/volunteers.webp",
      eyebrow: "Our Impact",
      title: "2027 Annual Project Plan",
      lead: "These are proposed milestones for January to December 2027. Timing depends on funding, partners, capacity and approvals.",
    },
  },
  volunteer: {
    intro: {
      photo: "/images/packing.webp",
      eyebrow: "Volunteer",
      title: "GTA Volunteers Network",
      lead: "Give your time, skills or local knowledge from the Greater Toronto Area. Start with a role that fits your schedule.",
    },
  },
  professionals: {
    intro: {
      photo: "/images/ultrasound.webp",
      eyebrow: "Healthcare",
      title: "Healthcare Professionals",
      lead: "Share clinical experience, find a mentor or express interest in future professional training.",
    },
  },

  about: {
    intro: {
      photo: "/images/hope.webp",
      eyebrow: "About us",
      title: "Who we are",
      lead: "An independent non-profit humanitarian initiative established in 2020 and based in Hamilton, Ontario, with a primary focus on Afghanistan.",
    },
    story: { eyebrow: "Our story", title: "Our purpose" },
    missionLabel: "Mission",
    visionLabel: "Vision",
    values: { eyebrow: "Our values", title: "How we work" },
    leadership: { eyebrow: "Leadership", title: "Who leads AIO" },
    cta: {
      title: "Work with us",
      body: "Whether you represent an institution, a company, a supplier or a healthcare organization, we'd welcome a conversation about supporting our work.",
      action: { label: "Partner with us", href: "/partner" },
    },
  },

  governance: {
    intro: {
      eyebrow: "Governance & reports",
      title: "Transparency is part of the work",
      lead: "Partners and donors should be able to understand how AIO is run and how support is used. This page sets out what we are putting in place.",
    },
    commitments: {
      eyebrow: "Our commitments",
      title: "What we are putting in place",
      items: [
        {
          title: "Reporting",
          description:
            "Financial statements and activity reports are to be prepared at appropriate intervals once operations are under way.",
        },
        {
          title: "Records and oversight",
          description:
            "We aim to keep appropriate records of donations, expenditures, donated goods, recipient institutions and governance decisions. Funds and donated items are to be used for authorized purposes.",
        },
        {
          title: "Leadership",
          description: "AIO is led by its founder and president, Nasratullah Rahim.",
          href: "/about",
          linkLabel: "About us",
        },
        {
          title: "Policies",
          description:
            "Our privacy and accessibility statements are published on this site. Further policies will be added here as they are adopted.",
          href: "/privacy",
          linkLabel: "Privacy statement",
        },
        // TODO(foundation): add legal status and any registration details once confirmed.
        {
          title: "Legal status",
          description: "Details of AIO's legal status will be added here once confirmed.",
        },
      ],
    },
    cta: {
      title: "Questions about how we work?",
      body: "We're happy to share more detail with partners and donors.",
      action: { label: "Contact us", href: "/contact" },
    },
  },

  ourWork: {
    intro: {
      photo: "/images/care.webp",
      eyebrow: "Our services",
      title: "Healthcare and food aid in Afghanistan",
      lead: "Explore medical support, emergency care, professional training and food assistance for families and children.",
    },
    story: {
      eyebrow: "Why it matters",
      title: "Medicine only helps when it arrives",
      paragraphs: [
        "In Afghanistan, many hospitals and clinics struggle to get basic medicines, supplies and equipment. Patients go without treatment that would be routine elsewhere.",
        "AIO works to connect that need with supply. Our work is not limited to one province, city or hospital: we may support hospitals, clinics, laboratories, blood banks, rehabilitation centres and other recognized healthcare facilities throughout the country.",
      ],
    },
    programs: {
      eyebrow: "What we do",
      title: "Our services",
      lead: "Open a service to see what it includes. What we take on at any time depends on available resources and applicable law.",
    },
    cta: {
      title: "Donate supplies or fund a shipment",
      body: "Have equipment or supplies to give, or want to cover the cost of medicines and shipping? Contact us to discuss needs, safety and transport before sending anything.",
      action: { label: "Contact us", href: "/contact" },
    },
  },

  partner: {
    intro: {
      photo: "/images/community.webp",
      eyebrow: "Partner with us",
      title: "Partner with AIO",
      lead: "AIO works with institutions, companies, diplomatic missions, suppliers and healthcare organizations to get medicines and medical supplies to people in need, with a focus on Afghanistan.",
    },
    why: {
      eyebrow: "Why partner with AIO",
      title: "What partners can expect",
      items: [
        {
          title: "Clear goals",
          description: "We agree goals, scope and reporting with each partner from the start.",
        },
        {
          title: "Appropriate records",
          description:
            "We aim to keep appropriate records of donations, donated goods, spending and recipient institutions, with appropriate oversight.",
        },
        {
          title: "Supplies matched to need",
          description:
            "We aim to connect donors and medical institutions with facilities that have identified needs.",
        },
        {
          title: "Working with local institutions",
          description:
            "We work with hospitals and community organizations in Afghanistan to help supplies reach the people they are meant for.",
        },
      ],
    },
    ways: {
      eyebrow: "Ways to partner",
      title: "Find the right partnership",
      items: [
        {
          title: "Shipment sponsor",
          description:
            "Fund medical supplies or the cost of a shipment, with reporting agreed at the start.",
          href: "/our-work",
          linkLabel: "See how we work",
        },
        {
          title: "Supplier & in-kind partner",
          description:
            "Manufacturers, distributors and healthcare organizations can supply medicines, equipment and consumables.",
          href: "/our-work#what-we-supply",
          linkLabel: "What we supply",
        },
        {
          title: "Institutional & diplomatic partner",
          description:
            "Collaborate on humanitarian and healthcare support for communities in Afghanistan.",
        },
        {
          title: "Healthcare partner",
          description:
            "Hospitals and clinics in Afghanistan can work with us to receive the supplies their patients need.",
        },
      ],
    },
    process: {
      eyebrow: "How it works",
      title: "From first conversation to agreed reporting",
      items: [
        {
          title: "Conversation",
          description: "We learn about your priorities and share where support is needed most.",
        },
        {
          title: "Proposal",
          description:
            "We prepare a short proposal covering goals, budget and how results will be reported.",
        },
        { title: "Agreement", description: "We agree on scope, timeline and reporting together." },
        {
          title: "Reporting",
          description: "We share updates and reports as agreed with you.",
        },
      ],
    },
    cta: {
      title: "Start a conversation",
      body: "Contact our team to discuss a partnership. We'll follow up to arrange a time to talk.",
      action: { label: "Contact our team", href: "/contact" },
    },
  },

  getInvolved: {
    intro: {
      photo: "/images/packing.webp",
      eyebrow: "Get involved",
      title: "There's a place for you in this work",
      lead: "Donate supplies, fund medicines, volunteer or partner with us. Every role helps get medical care to people who need it.",
    },
    ways: {
      eyebrow: "Ways to help",
      title: "Choose how to get involved",
      items: [
        {
          title: "Donate equipment & supplies",
          description:
            "New or gently used medical equipment and supplies, for healthcare facilities in Afghanistan.",
          href: "/our-work#what-we-supply",
          linkLabel: "What we supply",
        },
        {
          title: "Fund medicines",
          description: "Financial support pays for medicines, supplies and the cost of shipping.",
          href: "/donate",
          linkLabel: "Ways to give",
        },
        {
          title: "Volunteer",
          description: "Help with packing, documentation, logistics or outreach.",
          href: "/volunteer",
          linkLabel: "Join the GTA Volunteers Network",
        },
        {
          title: "Partner or sponsor",
          description:
            "Sponsor a shipment or supply medical goods, with reporting agreed at the start.",
          href: "/partner",
          linkLabel: "Partner with us",
        },
      ],
    },
    roles: {
      eyebrow: "Volunteer roles",
      title: "Where volunteers help most",
      items: [
        {
          title: "Logistics coordinator",
          description: "Help collect, pack, document and ship supplies.",
        },
        {
          title: "Healthcare professional",
          description:
            "Advise on what to source, and check that donated equipment is safe and in working condition.",
        },
        {
          title: "Outreach & fundraising",
          description: "Connect us with donors, suppliers and partners in your community.",
        },
      ],
    },
    cta: {
      title: "Ready to help?",
      body: "Tell us how you'd like to get involved and we'll be in touch.",
      action: { label: "Contact us", href: "/contact" },
    },
  },

  donate: {
    intro: {
      photo: "/images/children.webp",
      eyebrow: "Donate",
      title: "Plan a gift",
      lead: "Choose a program and a gift amount in Canadian dollars. You can also offer equipment or discuss a dedicated gift with our team.",
    },
    receipts: {
      title: "About tax receipts",
      body: "AIO is not yet able to issue official tax receipts for donations. We will update this page as soon as that changes.",
    },
    cta: {
      title: "Have a question about giving?",
      body: "We're happy to talk through how your support will be used.",
      action: { label: "Contact us", href: "/contact" },
    },
  },

  contact: {
    intro: {
      photo: "/images/care.webp",
      eyebrow: "Contact",
      title: "Get in touch",
      lead: "We'd love to hear from you, whether you want to donate, supply, volunteer or partner with us.",
    },
    reasons: {
      eyebrow: "How we can help",
      title: "Common reasons to reach out",
      items: [
        {
          title: "Donate supplies",
          description: "Medical equipment and supplies for healthcare facilities in Afghanistan.",
        },
        {
          title: "Fund medicines",
          description: "Financial support for medicines, supplies and shipping.",
        },
        {
          title: "Volunteer",
          description: "In logistics, healthcare or outreach.",
        },
        {
          title: "Partner with us",
          description: "As a sponsor, supplier, institution or healthcare organization.",
        },
      ],
    },
  },

  faq: {
    intro: {
      eyebrow: "FAQ",
      title: "Frequently asked questions",
      lead: "Answers to the questions donors, suppliers and partners ask most.",
    },
    items: [
      {
        question: "What does AIO do?",
        answer:
          "We work to improve access to essential healthcare in Afghanistan: medical supplies for hospitals and clinics, support for treatment, emergency medical aid and training for health workers.",
      },
      {
        question: "Where do the supplies go?",
        answer:
          "To healthcare facilities and communities with identified needs in Afghanistan. Our work is not limited to one province, city or hospital, and may include hospitals, clinics, laboratories, blood banks and rehabilitation centres.",
      },
      {
        question: "Does AIO handle medicines?",
        answer:
          "Only where the applicable laws and regulations permit. We will not knowingly accept or distribute expired medicines or medical supplies.",
      },
      {
        question: "How do I ask for support?",
        answer:
          "Choose Get Help and select medical, food or family assistance. Use an alias if you prefer, and provide an email address where it is safe to reach you. Please keep medical documents private. Availability depends on eligibility and local capacity.",
      },
      {
        question: "Can I pay Zakat through this website?",
        answer:
          "The calculator gives a private estimate. AIO does not currently offer a dedicated Zakat fund. Please confirm any Zakat requirements with a trusted scholar and contact AIO about the intended use of a gift.",
      },
      {
        question: "How can a doctor or medical student take part?",
        answer:
          "Open Healthcare Professionals under Get Involved to express interest in mentorship, training or teaching. Please wait for a secure verification channel before sharing credentials.",
      },
      {
        question: "What can I donate?",
        answer:
          "New or gently used medical equipment and supplies, such as diagnostic, laboratory, monitoring, rehabilitation and patient-care items. Medical items are assessed for safety and condition wherever reasonably practicable. Our work page lists what we seek.",
      },
      {
        question: "Why thalassemia?",
        answer:
          "Thalassemia is an inherited blood disorder that needs regular, lifelong treatment. Supporting patients' access to that treatment is part of our healthcare work.",
      },
      {
        question: "Can I get a tax receipt?",
        answer:
          "Not yet. AIO is not currently able to issue official tax receipts. We will update this answer as soon as that changes.",
      },
      {
        question: "How is my support used?",
        answer:
          "Funds and donated items are to be used for AIO’s authorized purposes, with appropriate records and oversight.",
      },
      {
        question: "How can I volunteer?",
        answer:
          "We welcome help with logistics, healthcare advice and outreach. Visit the GTA Volunteers Network to choose a role and register your interest.",
      },
      {
        question: "Where are you based?",
        answer:
          "Our head office is in Hamilton, Ontario, Canada. Afghanistan is our primary focus.",
      },
    ],
    cta: {
      title: "Still have a question?",
      body: "Get in touch and we'll be glad to help.",
      action: { label: "Contact us", href: "/contact" },
    },
  },

  // TODO(foundation): have the privacy statement reviewed before launch.
  privacy: {
    intro: {
      eyebrow: "Privacy",
      title: "Privacy statement",
      lead: "How Azan International Organization collects, uses and protects your personal information.",
    },
    updated: "December 2026",
    sections: [
      {
        heading: "What we collect",
        paragraphs: [
          "We only collect the information you choose to send us, for example your name, email address, phone number and message when you contact us about donating, volunteering or partnering.",
          "The Zakat calculator runs on your device. AIO does not receive these figures or collect card details here. If you send a giving enquiry, only the details in that message are shared. When online giving is enabled, Stripe handles checkout and shares payment and donor details with AIO for administration and reconciliation.",
        ],
      },
      {
        heading: "How we use it",
        paragraphs: [
          "We use your information to respond to enquiries, coordinate volunteer roles and partnerships, discuss gifts or manage requests for updates. For support enquiries, share only a preferred name, safe contact and the general type of help. Never email medical or identity documents. We do not sell or rent personal information.",
        ],
      },
      {
        heading: "Cookies and tracking",
        paragraphs: [
          "This website does not use advertising cookies or third-party tracking. If we add privacy-respecting analytics in the future, we will update this statement first.",
        ],
      },
      {
        heading: "Sharing and storage",
        paragraphs: [
          "We share information only with service providers needed to operate (for example, email delivery), and only as needed for that purpose. We keep information only as long as needed to respond to you and meet our obligations.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "You can ask to see, correct or delete the personal information we hold about you. Contact us using the details on our contact page.",
        ],
      },
    ],
  },

  accessibility: {
    intro: {
      eyebrow: "Accessibility",
      title: "Accessibility statement",
      lead: "We want everyone to be able to use this website, including people with disabilities.",
    },
    updated: "October 2026",
    sections: [
      {
        heading: "Our commitment",
        paragraphs: [
          "We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA, in line with Ontario's Accessibility for Ontarians with Disabilities Act (AODA).",
        ],
      },
      {
        heading: "What we've done",
        paragraphs: [
          "The site can be used with a keyboard and screen reader, text meets contrast requirements, images have text descriptions, and animations are turned off when your device asks for reduced motion.",
          "Every page is checked automatically for accessibility issues before it is published.",
        ],
      },
      {
        heading: "Feedback and alternate formats",
        paragraphs: [
          "If something on this site is hard to use, or you need information in another format, please contact us. We'll do our best to help.",
        ],
      },
    ],
  },
};

export type PageKey = keyof SitePages;

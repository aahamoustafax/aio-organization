import foodBox from "../../public/images/pantry.webp";
import programHealthcareSupport from "../../public/images/equipment.webp";
import programHumanitarianAssistance from "../../public/images/response.webp";
import programFoodAid from "../../public/images/packing-day.webp";
import programMedicalEducation from "../../public/images/medical-training.webp";
import type { Work } from "./types";

/**
 * The 2027 program list uses the existing deep links. No shipment is implied.
 */
export const work: Work = {
  programs: [
    {
      // Slug kept as "healthcare" so older links to /our-work#healthcare still open this panel.
      slug: "healthcare",
      icon: "care",
      title: "Healthcare Support & Medical Equipment",
      summary: "Medical equipment, supplies and healthcare resources for hospitals in Afghanistan.",
      description:
        "Collecting and donating new and gently used medical equipment, essential supplies, and healthcare resources from Canada and around the world to hospitals and underserved communities in Afghanistan. Medical items are assessed for safety, condition and suitability before distribution wherever reasonably practicable.",
      image: {
        src: programHealthcareSupport,
        alt: "A blood pressure cuff and stethoscope ready for packing.",
      },
      steps: [
        {
          title: "Identify needs",
          description:
            "Hospitals, clinics and community organizations tell us what they need most.",
        },
        {
          title: "Source and assess",
          description: "We seek donated and purchased supplies and check them for safety.",
        },
        {
          title: "Ship",
          description:
            "We arrange packaging, documents and shipping, directly or through partners.",
        },
        {
          title: "Deliver and record",
          description: "Supplies reach recipient facilities, and we aim to keep records of it.",
        },
      ],
      // TODO(foundation): confirm the specific items. The categories come from the Organization Profile.
      needs: {
        id: "what-we-supply",
        title: "What we source and accept",
        note: "Medicines are handled only where the law permits. We will not knowingly accept expired items, and unsafe, damaged, recalled, counterfeit or improperly stored items must not be distributed.",
        groups: [
          {
            category: "Diagnostic and monitoring",
            items: [
              "Diagnostic and laboratory equipment",
              "Blood pressure monitors",
              "Glucometers",
              "Stethoscopes",
            ],
          },
          {
            category: "Surgical and treatment",
            items: [
              "Surgical supplies",
              "Treatment equipment",
              "Wound care and dressings",
              "Gloves, syringes and consumables",
            ],
          },
          {
            category: "Rehabilitation and patient care",
            items: ["Wheelchairs", "Crutches", "Walkers", "Patient-care items"],
          },
          {
            category: "Medicines",
            items: [
              "Essential medicines, only where the law permits",
              "Treatment for blood disorders, only where the law permits",
            ],
          },
        ],
      },
    },
    {
      slug: "humanitarian-assistance",
      icon: "family",
      title: "Life-Saving Healthcare & Humanitarian Assistance",
      summary: "Care for women, children and vulnerable people, including in emergencies.",
      description:
        "Supporting women, children, and vulnerable populations through maternal and child healthcare, essential medicines, vitamins, disease prevention, and medical assistance during emergencies and humanitarian crises.",
      image: {
        src: programHumanitarianAssistance,
        alt: "Gloved hands sort medical supplies.",
      },
      parts: [
        {
          title: "Maternal and child health",
          description: "Supplies, nutrition and health education for mothers and children.",
        },
        {
          title: "Medicines and vitamins",
          description: "Essential medicines and vitamins, only where the law permits.",
        },
        {
          // Thalassemia comes from the draft Memorandum's second purpose.
          title: "Disease prevention",
          description:
            "Prevention, diagnosis and treatment support, including thalassemia and other blood disorders.",
        },
        {
          title: "Emergency medical aid",
          description:
            "Medical assistance for people affected by disasters and humanitarian crises.",
        },
      ],
    },
    {
      slug: "medical-education",
      icon: "education",
      title: "Medical Education & Professional Development",
      summary: "Training and learning opportunities for doctors and healthcare professionals.",
      description:
        "Promoting medical education, professional training, and capacity-building opportunities for doctors and healthcare professionals to improve the quality and accessibility of healthcare services in underserved communities.",

      image: {
        src: programMedicalEducation,
        alt: "Two healthcare workers review an ultrasound image.",
      },
      // TODO(foundation): what the training includes, who it is for and where it runs, once it is set.
    },
    {
      // Added by the owner (2026-12-06, ADR 0014).
      slug: "food-aid",
      icon: "essentials",
      title: "Food Aid and Hunger Relief",
      summary: "Food packages for vulnerable families facing hunger and emergencies.",
      description:
        "AIO plans to help households facing hunger, displacement and emergencies. Depending on assessment and availability, packages may include flour, rice, oil, lentils, beans, chickpeas and salt. Contents and delivery dates are confirmed locally.",
      image: {
        src: programFoodAid,
        alt: "Volunteers sort groceries at a long table.",
      },
      // TODO(foundation): what a package contains, who receives one and how, once it is set.
    },
    {
      slug: "kids-food",
      image: { src: foodBox, alt: "Groceries for a household food box." },
      icon: "family",
      title: "Kids Essential Food Aid",
      summary: "Planned food support for households with children.",
      description:
        "AIO aims to work with families, schools and trusted partners to provide age-appropriate food. Priority needs include households affected by displacement or emergencies. Special nutrition and infant feeding needs require qualified professionals. Package contents and timing depend on local assessment and resources.",
    },
  ],
};

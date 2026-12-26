export const paths = {
  register: [
    "Become a Volunteer",
    "Share your skills, languages and availability. A coordinator will review your registration before offering any assignment.",
  ],
  assistance: [
    "Request Volunteer Assistance",
    "Seniors, individuals, families and authorized representatives can ask for non-medical help with errands, groceries or friendly visits.",
  ],
  organizations: [
    "Request Volunteers for Your Organization",
    "Tell us about your charity, food bank, school or community project. AIO will review the role and safety arrangements with you.",
  ],
  students: [
    "Student Volunteer Placements",
    "Students and schools can propose a placement. Include the learning goals, supervision and required hours. Your school decides which records it accepts.",
  ],
  seniors: [
    "Senior Volunteers",
    "Share your experience through conversation, mentoring or community events. Choose the tasks and pace that suit you.",
  ],
  "home-care": [
    "Home Care Services",
    "Ask about professional, paid care at home. Services depend on assessment, availability, insurance and qualifications. Regulated care requires a qualified professional.",
  ],
  opportunities: [
    "Volunteer Opportunities",
    "Explore possible roles in Hamilton. A coordinator will confirm the task, timing and location with you before you begin.",
  ],
  recognition: [
    "Volunteer Recognition & Achievement",
    "Recognizing Kindness. Appreciating Commitment. Celebrating Community Service.",
  ],
  impact: [
    "Our Community Impact",
    "We will share approved stories and verified results here as the program grows.",
  ],
  policies: [
    "Volunteer Policies and Consent",
    "Read the volunteer agreement and privacy notice before registering.",
  ],
  verify: [
    "Certificate Verification",
    "With the volunteer’s permission, enter the certificate ID to check its validity.",
  ],
  contact: [
    "Contact the Volunteer Coordination Team",
    "Ask a question, suggest a partnership, share feedback or report a concern.",
  ],
  account: ["My dashboard", "Sign in to manage your requests, assignments and service records."],
};
export type SectionKey = keyof typeof paths;
export const sections = Object.keys(paths) as SectionKey[];
export const interests = [
  "Senior assistance and companionship",
  "Grocery shopping and delivery",
  "Food bank support",
  "Food distribution and outreach",
  "Community events",
  "Newcomer and family support",
  "Youth engagement",
  "Education",
  "Community clean-ups",
  "Administration",
  "Fundraising",
  "Qualified healthcare support",
  "Translation and interpretation",
  "Approved transportation",
  "Disability support",
  "Charity support",
  "Special projects",
];
export const areas = [
  "Hamilton",
  "Ancaster",
  "Burlington",
  "Kitchener",
  "Oakville",
  "Brampton",
  "Mississauga",
  "Halton Region",
  "York Region",
  "Other GTA communities",
];
export const services = [
  "Personal support worker",
  "Personal care",
  "Companionship",
  "Respite care",
  "Dementia care",
  "Nursing support",
  "Meal preparation",
  "Bathing and dressing",
  "Mobility support",
  "Medication reminders",
  "Light housekeeping",
  "Laundry",
  "Grocery shopping",
];
export const levels = [
  [10, "Community Supporter"],
  [25, "Dedicated Volunteer"],
  [50, "Community Champion"],
  [100, "Outstanding Volunteer"],
  [200, "Excellence in Community Service"],
] as const;
export const bank = {
  title: "Hamilton Volunteer Bank",
  features: [
    [
      "Healthcare in Afghanistan",
      "What does a clinic need?",
      "A working blood pressure monitor can be as important as a new machine. We ask clinics what they need and assess equipment before arranging delivery.",
      "Explore medical supplies",
    ],
    [
      "Care in Hamilton",
      "Support for everyday life",
      "A grocery run or a friendly visit can help a neighbour stay connected. Families seeking professional home care can make a separate enquiry.",
      "Explore home care",
    ],
  ],
  welcome: "One Community. Many Helping Hands. A Better Hamilton for Everyone.",
  pilot: "Proposed 12-month pilot",
  plan: "Planning targets, subject to funding and readiness",
  goals: [
    ["100–150", "Registered volunteers"],
    ["75–100", "Volunteer assignments"],
    ["1,000–1,500", "Verified volunteer hours"],
  ],
  principles: [
    [
      "Registration and consent",
      "I confirm that I am eligible to apply or have the required permission. I will wait for AIO approval, orientation and any required checks before starting.",
    ],
    [
      "Safety and training",
      "I will follow instructions and work only within my approved role. Training may include confidentiality, boundaries and safety. Work with vulnerable people may require additional screening, references and background checks.",
    ],
    [
      "Code of conduct",
      "I will respect differences, maintain confidentiality and avoid discrimination, harassment and exploitation. I will never ask for gifts or money. I will report concerns to AIO.",
    ],
    [
      "Privacy",
      "AIO uses these details to review requests, coordinate placements and verify service. Only authorized staff may review private applications. Ask the coordination team for access, correction, withdrawal or deletion.",
    ],
    [
      "Safeguarding",
      "Transportation and clinical roles require appropriate qualifications, supervision, insurance and authorization. Never upload identity documents or medical records. A coordinator will request further checks privately if needed.",
    ],
  ],
  award:
    "Only hours confirmed by a coordinator count. Volunteers may request service letters, placement records or certificates. AIO may also recognize exceptional contributions at an annual Hamilton event.",
  process: [
    "Tell us how you can help or what you need.",
    "A coordinator checks the request, availability and safety requirements.",
    "AIO confirms a match and follows up after the activity.",
  ],
  planned: "Planned activities",
  noOpenings: "There are no confirmed openings to display yet.",
  results: "Verified results",
  offline:
    "Online registration and requests are being prepared. This preview does not collect information. Please call or email us with general questions only.",
  intro: "Choose how to get involved",
  privacy:
    "Use general details only. Leave out medical information, private addresses and other people’s contact details.",
  signature:
    "I agree to the volunteer policies, confidentiality and screening requirements. I sign by typing my full legal name.",
  consent:
    "I have permission to share these details and agree to AIO using them to review my request and contact me.",
};
export const labels = {
  name: "Full legal name",
  preferred: "Preferred name",
  phone: "Telephone number",
  area: "City, neighbourhood or postal code",
  language: "Preferred languages",
  translation: "Language assistance needed",
  age: "Age group",
  interests: "Areas of interest",
  locations: "Preferred service areas",
  schedule: "Available days and hours",
  skills: "Skills, qualifications and certifications",
  experience: "Previous experience",
  transport: "Transportation options",
  signature: "Electronic signature",
  date: "Date",
  requester: "Who needs help?",
  details: "General description",
  follow: "Best way and time to reach you",
  org: "Official organization name",
  orgType: "Organization type and registration status",
  position: "Your role",
  address: "Organization address",
  activity: "Activity or project",
  count: "Number of volunteers",
  requirements: "Skills and minimum age",
  when: "Start date",
  time: "Time and duration",
  location: "Activity location",
  training: "Training and supervision",
  safety: "Safety and insurance arrangements",
  school: "School, college or university",
  student: "Student or school representative",
  hours: "Required hours",
  goals: "Learning goals and supervision",
  services: "Requested services",
  topic: "Reason for contacting us",
  email: "Email address",
  preferredTime: "Preferred days and times",
  status: "Status",
  notes: "Notes",
  role: "Role",
  start: "Start",
  end: "End",
  served: "Community served",
  task: "Assignment",
  report: "Activity report",
  reason: "Reason or feedback",
  reference: "Assignment reference",
  verified: "Verified hours",
  certificate: "Certificate",
  levels: "Recognition levels",
  next: "Hours to the next level",
  optional: "Optional",
  send: "Submit for review",
  code: "Email verification code",
  login: "Sign in with email",
  sendCode: "Send code",
  confirm: "Confirm",
  logout: "Sign out",
  save: "Save changes",
  check: "Verify certificate",
  id: "Certificate ID",
  ok: "Saved successfully.",
  failed: "We could not complete this request. Check your details or try again later.",
  sent: "Check your email for a one-time code.",
  valid: "Valid certificate",
  unknown: "No shared certificate found.",
  download: "Download PDF",
  requestLetter: "Request a letter",
  share: "Allow verification by certificate ID",
  unshare: "Stop sharing",
  loading: "Loading…",
  required: "Required fields are marked with an asterisk.",
  choose: "Choose an option",
  review: "Under review",
  approved: "Approved",
  declined: "Declined",
  assigned: "Assigned",
  submitted: "Awaiting verification",
  letter: "Letter of appreciation",
  contact: "Contact",
  signIn: "Verify your email to continue.",
  history: "My records",
  available: "Available opportunities",
  feedback: "Feedback",
  completed: "Completed",
  volunteer: "Volunteer",
  updated: "Last updated",
};
export const options = {
  interests,
  locations: areas,
  services,
  age: ["18 or older", "Under 18 with guardian permission"],
  requester: ["Myself", "A family member", "Someone I represent"],
  topic: [
    "General question",
    "Partnership",
    "Feedback",
    "Complaint or safety concern",
    "Privacy request",
  ],
  student: ["Student", "School representative"],
};
const volunteer = [
  "preferred",
  "age",
  "interests",
  "locations",
  "schedule",
  "skills",
  "experience",
  "transport",
  "signature",
  "date",
] as const;
export const forms = {
  register: volunteer,
  seniors: volunteer,
  assistance: ["requester", "details", "preferredTime", "follow"],
  organizations: [
    "org",
    "orgType",
    "position",
    "address",
    "activity",
    "count",
    "requirements",
    "when",
    "time",
    "location",
    "training",
    "safety",
  ],
  students: ["school", "student", "hours", "goals", "schedule", "interests"],
  "home-care": ["services", "when", "preferredTime", "details", "follow"],
  contact: ["topic", "details", "follow"],
} as const;
export type FormKey = keyof typeof forms;
export type Field = keyof typeof labels;
export const common = ["name", "phone", "area", "language", "translation"] as const;
export const optional: Field[] = [
  "preferred",
  "experience",
  "transport",
  "translation",
  "skills",
  "follow",
];
export const fieldType = (key: Field) =>
  key === "phone"
    ? "tel"
    : key === "date" || key === "when"
      ? "date"
      : key === "hours" || key === "count"
        ? "number"
        : ["details", "goals", "skills", "safety", "activity", "experience"].includes(key)
          ? "textarea"
          : "text";
export const copy = { paths, bank, options, labels, levels };

import type { SectionKey } from "@/lib/content";

const paths = {
  register:
    "M12 20C9 17 2 13 2 7.8 2 2 9 1.6 12 6c3-4.4 10-4 10 1.8C22 13 15 17 12 20Z M9 11h6m-3-3v6",
  assistance:
    "M2 13h4v8H2z M6 15l4-2h4a2 2 0 0 1 0 4h-3m5-1 4-2q3-1 2 2l-7 5H9l-3-1 M13 10C4 5 10 0 13 4c3-4 9 1 0 6Z",
  organizations: "M2 21h20 M4 21V3h11v18m0-13h5v13M8 7h.3m3.3 0h.3M8 11h.3m3.3 0h.3M8 21v-6h4v6",
  students: "M2 9 12 4l10 5-10 5L2 9Z M6 12v5q6 5 12 0v-5 M22 9v7",
  seniors:
    "M3 14h9m2 0h7M12 14a4.5 4.5 0 1 1-9 0l2-8q.6-2 3-1m13 9a4.5 4.5 0 1 1-9 0m9 0-2-8q-.6-2-3-1",
  "home-care": "M2 11 12 3l10 8M5 9v12h14V9 M9 14h6m-3-3v6",
  opportunities: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z M16.5 7.5l-3 6-6 3 3-6Z",
  recognition: "M19 9A7 7 0 1 1 5 9a7 7 0 0 1 14 0Z M7 14 5 22l7-3 7 3-2-8 M9.5 9l1.8 1.8L15 7",
  impact: "M3 20h18M6 16v-4m6 4V9m6 7V5 M3 8l7-5 4 1",
  policies: "M12 2 3.5 5v6Q4 18 12 22q8-4 8.5-11V5Z M8 11l3 3 5-5",
  verify: "M11 18H3V4h18v7M7 8h9m-9 4h3M22 17a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z M15 17l1.5 1.5L19 16",
  contact: "M3 14v-3a9 9 0 0 1 18 0v5q0 5-7 5h-2M3 11h4v6H5q-2 0-2-2zm18 0h-4v6h4",
  account: "M3 3h7v8H3z M14 3h7v5h-7z M3 15h7v6H3z M14 12h7v9h-7z",
  cart: "M2 4h3l3 12h11l3-9H6 M10 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0Zm10 0a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z",
  pantry: "M4 10h16v11H4zM4 10 2 6h5l3 4m10 0 2-4h-5l-3 4M9 14h6M9 6l1-3h4l1 3",
  calendar: "M3 5h18v16H3zM3 10h18M8 3v4m8-4v4m-8 7h.1m4 0h.1m4 0h.1M8 17h.1m4 0h.1",
  family:
    "M9 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM2 20v-3q0-4 5-4m15 7v-3q0-4-5-4m-3 1a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm-6 7q0-4 4-4t4 4",
  youth: "M15 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM3 7l6 5v3l-3 6m15-14-6 5v3l3 6M9 15h6",
  leaf: "M21 3C19 6 11 3 6 8c-7 7 3 17 10 10q6-5 5-15ZM3 21l12-11",
  office: "M8 5H5v16h14V5h-3M8 3h8v4H8zM9 11h6m-6 4h6",
  fund: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-6-4h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9m3-10v12",
  health: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z",
  languages: "M2 5h12M8 2v3m4 0Q11 14 3 17m2-9q2 5 7 7m0 6 5-12 5 12m-8-4h6",
  car: "m3 11 3-6h12l3 6v7H3ZM3 11h18M6 14h1m10 0h1M5 18v2m14-2v2",
  access: "M13 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm-3 2 2 7h6l3 6M11 9h5m-9 1a6 6 0 1 0 8 7",
  charity: "M5 21V11m14 10V11M2 13l10-9 10 9M12 19c-7-4-3-9 0-5 3-4 7 1 0 5Z",
  star: "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z",
} satisfies Record<SectionKey, string> & Record<string, string>;

export const activityIcons = [
  "seniors",
  "cart",
  "pantry",
  "assistance",
  "calendar",
  "family",
  "youth",
  "students",
  "leaf",
  "office",
  "fund",
  "health",
  "languages",
  "car",
  "access",
  "charity",
  "star",
] as const;
export function VolunteerIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="26"
      height="26"
      stroke="currentColor"
      strokeWidth={1.75}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

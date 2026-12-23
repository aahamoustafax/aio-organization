export const photos = [
  ["story-0", "On the road", "Two volunteers beside a food van."],
  ["story-1", "Packing with care", "A volunteer sorts groceries in a warehouse."],
  ["story-2", "A warm meal", "A volunteer offers a meal on a winter day."],
  ["story-3", "At the community table", "Volunteers prepare hot meals together."],
  ["packing", "Many hands", "A team prepares grocery bags at a long table."],
] as const;
export const wishes = [
  "Your kindness travels further than you know.",
  "Thank you for always making room at your table.",
  "Your generosity taught me how to give.",
  "In memory of the light you brought into our lives.",
];
// Add only text cleared by the person named and approved by AIO for public display.
export const tributes: { alias: string; message: string }[] = [];

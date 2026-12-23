export const presets = [1, 10, 20, 45, 80, 120, 170, 350, 500];
export const memberships = [10, 25, 50, 100, 250];

export function cents(value: string, minimum = 100) {
  if (!/^\d{1,6}(?:\.\d{1,2})?$/.test(value)) return null;
  const n = Math.round(Number(value) * 100);
  return n >= minimum ? n : null;
}
export const money = (value: number) =>
  new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(value / 100);

export function estimate(amount: string, monthly: boolean, people: number, unit: string) {
  const gift = cents(amount);
  if (!gift || !Number.isInteger(people) || people < 1 || people > 100) return null;
  const personal = gift * (monthly ? 12 : 1);
  const total = personal * people;
  const price = cents(unit, 1);
  return { gift, personal, total, items: price ? Math.floor(total / price) : null };
}

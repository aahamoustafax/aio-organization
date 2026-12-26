import { z } from "zod";
import { common, forms, optional, options, fieldType, levels, type FormKey } from "@/content/bank";
export function ensure(condition: unknown): asserts condition {
  if (!condition) throw new Error("Invalid operation");
}
export const identifier = (v: unknown) => z.uuid().parse(v);
export function line(data: FormData, k: string, max = 180) {
  return z.string().trim().min(1).max(max).parse(data.get(k));
}
export function application(kind: FormKey, data: FormData) {
  ensure(Object.hasOwn(forms, kind) && data.get("consent") === "on");
  const details: Record<string, string> = {};
  for (const key of [...common, ...forms[kind]]) {
    const type = fieldType(key);
    if (optional.includes(key) && !data.get(key)) continue;
    if (Object.hasOwn(options, key)) {
      const list = options[key as keyof typeof options];
      const values = data.getAll(key);
      ensure(values.length && values.length <= list.length);
      if (!["services", "interests", "locations"].includes(key)) ensure(values.length === 1);
      details[key] = [
        ...new Set(
          values.map((v) => {
            ensure(typeof v === "string" && list.includes(v));
            return v;
          }),
        ),
      ].join(" · ");
      continue;
    }
    const value = line(data, key, type === "textarea" ? 1200 : 180);
    if (type === "date") z.iso.date().parse(value);
    if (type === "number") z.coerce.number().int().positive().max(10000).parse(value);
    if (type === "tel")
      ensure(/^[0-9() +.\-]{7,30}$/.test(value) && value.replace(/\D/g, "").length >= 7);
    if (key === "signature") ensure(value === details.name);
    details[key] = value;
  }
  return details;
}
export function duration(day: string, start: string, end: string, now = Date.now()) {
  z.iso.date().parse(day);
  function minutes(s: string) {
    ensure(/^([01]\d|2[0-3]):[0-5]\d$/.test(s));
    return Number(s.slice(0, 2)) * 60 + Number(s.slice(-2));
  }
  const total = minutes(end) - minutes(start);
  const local = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Toronto",
    dateStyle: "short",
    timeStyle: "short",
    hourCycle: "h23",
  }).format(now);
  ensure(total > 0 && day + " " + end <= local);
  return total;
}
export function standing(minutes: number) {
  const hours = minutes / 60;
  return {
    level: levels.filter(([at]) => hours >= at).length - 1,
    remaining: levels.find(([at]) => hours < at)?.[0],
  };
}

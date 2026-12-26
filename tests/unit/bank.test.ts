import { describe, it, expect } from "vitest";
import { application, duration, standing } from "@/lib/bank/validation";
import { interests, forms, services } from "@/content/bank";
describe("Hamilton Volunteer Bank", () => {
  it("requires consent, a signature and a real role while discarding unrelated data", () => {
    const form = new FormData();
    for (const [k, v] of Object.entries({
      name: "Example Volunteer",
      area: "Hamilton",
      age: "18 or older",
      locations: "Hamilton",
      language: "Arabic",
      phone: "555-0100",
      interests: interests[0]!,
      schedule: "Wednesday evenings",
      signature: "Example Volunteer",
      date: "2026-12-10",
      owner_id: "forged",
      state: "approved",
    }))
      form.set(k, v);
    expect(() => application("register", form)).toThrow();
    form.set("consent", "on");
    form.append("interests", interests[1]!);
    const accepted = application("register", form);
    expect(accepted.interests).toContain(interests[1]);
    expect(accepted).not.toHaveProperty("owner_id");
    expect(accepted).not.toHaveProperty("state");
    form.set("signature", "Other name");
    expect(() => application("seniors", form)).toThrow();
    form.set("signature", "Example Volunteer");
    form.set("interests", "Anything");
    expect(() => application("register", form)).toThrow();
  });
  it("keeps home care and volunteer registration separate", () => {
    expect(interests).toHaveLength(17);
    expect(services).toHaveLength(13);
    expect(forms["home-care"]).not.toContain("interests");
  });
  it("counts only elapsed same-day service in Toronto", () => {
    const now = Date.parse("2026-12-21T19:00:00Z");
    expect(duration("2026-12-21", "10:00", "11:45", now)).toBe(105);
    expect(() => duration("2026-12-21", "13:30", "14:01", now)).toThrow();
    expect(() => duration("2026-12-21", "13:00", "09:00", now)).toThrow();
    expect(() => duration("2026-12-22", "09:00", "10:00", now)).toThrow();
  });
  it("uses verified minutes without rounding across a threshold", () => {
    expect(standing(599).level).toBe(-1);
    expect([10, 25, 50, 100, 200].map((h) => standing(h * 60).level)).toEqual([0, 1, 2, 3, 4]);
    expect(standing(12001).remaining).toBeUndefined();
  });
});

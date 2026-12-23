import { describe, it, expect } from "vitest";
import { cents, estimate, presets } from "@/lib/donations/estimate";
describe("donation estimates", () => {
  it("uses integer cents and includes small presets", () => {
    expect(presets).toEqual(expect.arrayContaining([1, 10, 20]));
    expect(cents("1.09")).toBe(109);
    for (const invalid of ["0.99", "1.001", "-3", "1e3", "", "1000000"])
      expect(cents(invalid)).toBeNull();
  });
  it("projects a year for each person without assuming a unit price", () => {
    expect(estimate("10.35", true, 3, "")).toEqual({
      gift: 1035,
      personal: 12420,
      total: 37260,
      items: null,
    });
  });
  it("rounds down to whole items only with a custom cost", () => {
    expect(estimate("20", false, 4, "15.01")).toEqual({
      gift: 2000,
      personal: 2000,
      total: 8000,
      items: 5,
    });
    for (const count of [0, 101, 1.5]) expect(estimate("20", false, count, "")).toBeNull();
  });
});

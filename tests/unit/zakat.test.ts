import { expect, it } from "vitest";
import { estimateZakat } from "@/lib/zakat";
it("requires a threshold and rejects invalid amounts", () => {
  expect(estimateZakat([5000], 0, 0)?.due).toBeNull();
  expect(estimateZakat([-1], 0, 1000)).toBeNull();
  expect(estimateZakat([NaN], 0, 1000)).toBeNull();
});
it("applies 2.5% to all net assets at or above nisab", () => {
  expect(estimateZakat([900, 200], 100, 1000)?.due).toBe(25);
  expect(estimateZakat([1000], 0.01, 1000)?.due).toBe(0);
  expect(estimateZakat([1000], 1500, 1000)?.net).toBe(0);
  expect(estimateZakat([10000, 2500], 500, 3000)?.due).toBe(300);
});

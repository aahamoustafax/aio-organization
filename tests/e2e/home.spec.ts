import { expect, test } from "@playwright/test";

import { expectNoSeriousA11yViolations } from "./a11y";

test.describe("home page", () => {
  test("hero has the headline, photo and two buttons", async ({ page }) => {
    await page.goto("/en");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Healthcare for the people who need it most",
    );
    const hero = page.getByRole("region", { name: /Healthcare for the people who need it most/ });
    await expect(hero.getByRole("img", { name: /smiles broadly/ })).toBeVisible();
    await expect(hero.getByRole("link", { name: "Our programs" })).toHaveAttribute(
      "href",
      "/en/our-work",
    );
    await expect(hero.getByRole("link", { name: "Contact us" })).toHaveAttribute(
      "href",
      "/en/contact",
    );
  });

  test("shows the three healthcare programs, each linked to its panel", async ({ page }) => {
    await page.goto("/en");
    const programs = page.getByRole("region", { name: "Our programs" });
    await expect(programs.getByRole("listitem")).toHaveCount(3);
    await expect(programs.getByText("Coming soon")).toHaveCount(0);
    await expect(programs.getByRole("link", { name: /Learn more/ })).toHaveCount(3);
    await expect(programs.getByRole("link", { name: /Learn more/ }).first()).toHaveAttribute(
      "href",
      "/en/our-work#healthcare",
    );
  });

  test("has no serious accessibility violations", async ({ page }) => {
    await expectNoSeriousA11yViolations(page, "/en");
  });
});

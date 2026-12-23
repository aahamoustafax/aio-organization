import { expect, test } from "@playwright/test";

import { expectNoSeriousA11yViolations } from "./a11y";

test.describe("home page", () => {
  test("hero has the headline, photo and two buttons", async ({ page }) => {
    await page.goto("/en");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Supporting Communities.");
    const hero = page.getByRole("region", { name: /Supporting Communities./ });
    await expect(hero.getByRole("img", { name: /sharing a smile/ })).toBeVisible();
    await expect(hero.getByRole("link", { name: "Donate Now" })).toHaveAttribute(
      "href",
      "/en/donate",
    );
    await expect(hero.getByRole("link", { name: "Get Help" })).toHaveAttribute(
      "href",
      "/en/get-help",
    );
  });

  test("shows the six programs, each linked to its panel", async ({ page }) => {
    await page.goto("/en");
    const programs = page.getByRole("region", { name: "Explore our programs" });
    await expect(programs.getByRole("listitem")).toHaveCount(6);
    await expect(programs.getByText("Coming soon")).toHaveCount(0);
    await expect(programs.getByRole("link", { name: /Learn more/ })).toHaveCount(6);
    await expect(programs.getByRole("link", { name: /Learn more/ }).first()).toHaveAttribute(
      "href",
      "/en/our-work#healthcare",
    );
  });

  test("has no serious accessibility violations", async ({ page }) => {
    await expectNoSeriousA11yViolations(page, "/en");
  });
});

test("a monthly plan can be reviewed and edited before contact", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("button", { name: "Monthly" }).click();
  await page.getByLabel("Amount in Canadian dollars").fill("75");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByRole("dialog")).toContainText("$900.00");
  await page.getByRole("button", { name: "Edit gift" }).click();
  await expect(page.getByLabel("Amount in Canadian dollars")).toHaveValue("75");
});
test("Zakat uses the selected threshold and clears all amounts", async ({ page }) => {
  await page.goto("/en/zakat-calculator");
  await page.getByLabel("Cash & savings").fill("10000");
  await page.getByLabel("Current nisab in CAD").fill("2000");
  await expect(page.locator("output")).toHaveText("$250.00");
  await page.getByRole("button", { name: "Clear all amounts" }).click();
  await expect(page.locator("output")).toHaveText("—");
});

test("community ribbon can be paused and respects reduced motion", async ({ page }) => {
  await page.goto("/en");
  const ribbon = page.getByRole("complementary", { name: "AIO in action" });
  await ribbon.getByRole("button", { name: "Pause community updates" }).click();
  await expect(ribbon.locator(".ribbon-track")).toHaveCSS("animation-play-state", "paused");
  await ribbon.getByRole("button", { name: "Play community updates" }).click();
  await expect(ribbon.locator(".ribbon-track")).toHaveCSS("animation-play-state", "running");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(ribbon.locator(".ribbon-track")).toHaveCSS("animation-name", "none");
});
test("an invalid return never confirms a donation", async ({ page }) => {
  await page.goto("/en/donate/return?session_id=invalid");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Payment not confirmed");
});

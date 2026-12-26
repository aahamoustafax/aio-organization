import { expect, test } from "@playwright/test";

import { expectNoSeriousA11yViolations } from "./a11y";

test.describe("home page", () => {
  test("hero has the headline, photo and three actions", async ({ page }) => {
    await page.goto("/en");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Supporting Communities.");
    const hero = page.getByRole("region", { name: /Supporting Communities./ });
    await expect(hero.getByRole("img", { name: /sharing a warm meal/ })).toBeVisible();
    await expect(hero.getByRole("link", { name: /Volunteer/ })).toHaveAttribute(
      "href",
      "/en/volunteer",
    );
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
  await page.getByRole("button", { name: "Monthly", exact: true }).click();
  await page.getByLabel("Amount in Canadian dollars").fill("75");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByRole("dialog")).toContainText("$900.00");
  await expect(page.getByRole("dialog").locator("a[href*=stripe]")).toHaveCount(0);
  await page.getByRole("button", { name: "Edit gift" }).click();
  await expect(page.getByLabel("Amount in Canadian dollars")).toHaveValue("75");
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

test("small preset and custom amounts go to a review before Stripe", async ({ page }) => {
  await page.goto("/en");
  const form = page.locator("#gift");
  const amount = form.locator("#custom-donation");
  const dialog = page.getByRole("dialog");
  await expect(form.getByRole("button", { name: /^\$\d+$/ })).toHaveCount(9);
  for (const [value, minor] of [
    ["1", "100"],
    ["10", "1000"],
    ["20", "2000"],
    ["13.50", "1350"],
    ["1.09", "109"],
  ] as const) {
    if (value.includes(".")) await amount.fill(value);
    else await form.getByRole("button", { name: "$" + value, exact: true }).click();
    await expect(amount).toHaveValue(value);
    await form.getByRole("button", { name: "Continue" }).click();
    await expect(dialog).toContainText("$" + Number(value).toFixed(2) + " CAD");
    await expect(dialog.getByRole("link", { name: /Donate on Stripe/ })).toHaveAttribute(
      "href",
      "https://buy.stripe.com/4gM28reRialbfpydfh1B600?prefilled_amount=" + minor,
    );
    await dialog.getByRole("button", { name: "Edit gift" }).click();
  }
  await amount.fill("0.50");
  await form.getByRole("button", { name: "Continue" }).click();
  await expect(dialog).not.toBeVisible();
});
test("a legacy calculator link opens giving and language changes keep the page", async ({
  page,
}) => {
  await page.goto("/en/zakat-calculator");
  await expect(page).toHaveURL(/\/en\/donate$/);
  await expect(page.locator("body")).not.toContainText(/zakat/i);
  const picker = page.locator(".language-picker select");
  await expect(picker.locator("option")).toHaveCount(21);
  await picker.selectOption("ar");
  await expect(page).toHaveURL(/\/ar\/donate$/);
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("#gift")).toContainText(/تبر/);
});

import { expect, test } from "@playwright/test";
test("home prioritizes two care sections and keeps the archive separate from leadership", async ({
  page,
}) => {
  await page.goto("/en");
  await expect(page.locator("#medical-services + #home-care + #volunteer-gallery")).toHaveCount(1);
  await expect(page.locator(".photo-row figure")).toHaveCount(5);
  await expect(page.locator('main img[src*="founder-meeting"]')).toHaveCount(0);
  await expect(page.locator("footer")).toContainText(
    "All site content © 2026 AZAN INTERNATIONAL ORGANIZATION.",
  );
  await expect(page.locator("footer")).not.toContainText("AI illustrations");
  for (const url of ["about", "partner"]) {
    await page.goto("/en/" + url);
    await expect(page.locator('main img[src*="founder-meeting"]')).toHaveCount(1);
  }
});
test("pilot intake is preview only without an approved private connection", async ({ page }) => {
  test.skip(process.env.AIO_BANK_OPEN === "true", "Intake enabled in this environment");
  for (const name of [
    "register",
    "assistance",
    "organizations",
    "students",
    "seniors",
    "home-care",
    "contact",
    "verify",
  ]) {
    await page.goto("/en/volunteer/" + name);
    await expect(page.locator(".bank-notice")).toContainText("does not collect information");
    await expect(page.locator(".bank-form button")).toBeDisabled();
    await expect(page.locator("#bank-contact a[href^='tel:']")).toHaveAttribute(
      "href",
      "tel:+12042981145",
    );
  }
});
test("Arabic Volunteer Bank links stay in the selected language", async ({ page }) => {
  await page.goto("/ar/volunteer");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("h1")).toHaveText("بنك المتطوعين في هاميلتون");
  await expect(page.locator(".bank-cards a")).toHaveCount(13);
  await expect(page.locator(".bank-cards a:not([href^='/ar/volunteer/'])")).toHaveCount(0);
});
test("volunteer choices are concise and the portraits work without automatic motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  const bank = page.locator("#hamilton");
  await expect(bank.locator("a")).toHaveCount(2);
  await expect(bank).not.toContainText("↗");
  await expect(bank.locator("a").first()).toHaveAttribute("href", "/en/volunteer/register");
  await expect(bank.locator("a").last()).toHaveAttribute("href", "/en/volunteer");
  const deck = page.locator("#medical-services");
  await expect(deck.locator(".portrait")).toHaveCount(3);
  await expect(deck.locator(".portrait-controls button")).toHaveAccessibleName(
    "Play photo stories",
  );
  await deck.locator(".portrait").nth(1).focus();
  await page.keyboard.press("Enter");
  await expect(deck.locator(".portrait-controls a")).toHaveAttribute(
    "href",
    "/en/our-work#medical-education",
  );
  await deck.locator(".portrait-controls button").click();
  await expect(deck.locator(".portrait-controls button")).toHaveAccessibleName(
    "Pause photo stories",
  );
});

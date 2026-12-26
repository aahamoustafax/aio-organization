import { expect, test } from "@playwright/test";
test("home prioritizes two care sections and keeps the archive separate from leadership", async ({
  page,
}) => {
  await page.goto("/en");
  await expect(
    page.locator("#medical-services + #home-care + #where-we-work + #volunteer-gallery"),
  ).toHaveCount(1);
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
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("#volunteer-picker")).toBeVisible();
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

test("locations and donation steps work on the Arabic and English homepages", async ({ page }) => {
  for (const locale of ["en", "ar"]) {
    await page.goto("/" + locale);
    const map = page.locator("#where-we-work");
    await expect(map.locator("#place-focus a")).toHaveAttribute(
      "href",
      "/" + locale + "/volunteer",
    );
    await map.locator("button").last().click();
    await expect(map.locator("#place-focus a")).toHaveAttribute("href", "/" + locale + "/impact");
    await expect(map.locator("button").last()).toHaveAttribute("aria-pressed", "true");
    const journey = page.locator("#donation-journey");
    for (const n of [1, 2, 3, 0]) {
      await journey.locator("summary").nth(n).click();
      await expect(journey.locator("p").nth(n)).toBeVisible();
      await expect(journey.locator("details[open]")).toHaveCount(1);
      await expect(journey.locator("img").nth(n)).toHaveCSS("opacity", "1");
    }
    await expect(journey.locator("a")).toHaveAttribute("href", "#gift");
  }
});
test("closed account preview calculates levels without creating hours", async ({ page }) => {
  test.skip(process.env.AIO_BANK_OPEN === "true", "Live accounts use only verified hours");
  await page.goto("/en/volunteer/account");
  await expect(page.locator(".bank-notice")).toContainText("does not collect information");
  await page.locator(".service-progress input").fill("25");
  await expect(page.locator(".service-progress b")).toHaveText("Dedicated Volunteer");
  await page.reload();
  await expect(page.locator(".service-progress input")).toHaveValue("0");
  await expect(page.locator("form.bank-form")).toHaveCount(0);
});

test("visual volunteer catalogue filters and opens the requested service", async ({ page }) => {
  await page.goto("/en/volunteer");
  const cards = page.locator("#volunteer-shelf a");
  await expect(cards).toHaveCount(13);
  await expect(cards.locator("svg")).toHaveCount(13);
  await expect(cards.locator("img")).toHaveCount(8);
  const filters = page.locator(".vol-filters button");
  for (const [index, count] of [
    [1, 4],
    [3, 5],
    [0, 13],
    [2, 4],
  ] as const) {
    await filters.nth(index).click();
    await expect(filters.nth(index)).toHaveAttribute("aria-pressed", "true");
    await expect(cards).toHaveCount(count);
  }
  await page.locator("#volunteer-shelf [data-section=assistance]").click();
  await expect(page).toHaveURL(/\/en\/volunteer\/assistance$/);
});
test("activity tiles carry an interest into a new registration without submitting", async ({
  page,
}) => {
  test.skip(process.env.AIO_BANK_OPEN === "true", "Authenticated registration only");
  await page.goto("/ar/volunteer/opportunities");
  const activities = page.locator(".vol-activities a");
  await expect(activities).toHaveCount(17);
  await expect(activities.locator("svg")).toHaveCount(17);
  await activities.nth(3).click();
  await expect(page).toHaveURL(/\/ar\/volunteer\/register#activity-4$/);
  await expect(page.locator(".interest-picker input:checked")).toHaveValue(
    "Food distribution and outreach",
  );
  await expect(page.locator(".bank-form button")).toBeDisabled();
});

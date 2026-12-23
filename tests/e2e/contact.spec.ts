import { expect, test } from "@playwright/test";

test("preview requires consent and prepares a draft without sending", async ({ page }) => {
  await page.goto("/en/contact");
  await expect(page.getByRole("heading", { name: "Contact details" })).toBeVisible();
  const form = page.locator("main form");
  await form.getByLabel("Name").fill("Test visitor");
  await form.getByLabel("Email", { exact: true }).fill("visitor@example.org");
  await form.getByRole("button", { name: "Prepare email" }).click();
  await expect(form).toBeVisible();
  await form.getByRole("checkbox").check();
  await form.getByRole("button", { name: "Prepare email" }).click();
  await expect(page.getByRole("link", { name: "Open email app" })).toHaveAttribute(
    "href",
    /^mailto:info@azaninternational.org/,
  );
});

test("medical enquiry offers RTL help without requesting documents", async ({ page }) => {
  await page.goto("/en/get-help#food");
  await expect(page.locator("main select").first()).toHaveValue("1");
  await page.getByRole("button", { name: "دری" }).click();
  await expect(page.locator('main [dir="rtl"]')).toBeVisible();
  await expect(page.locator('input[type="file"]')).toHaveCount(0);
});

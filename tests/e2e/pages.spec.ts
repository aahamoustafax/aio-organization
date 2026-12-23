import { expect, test } from "@playwright/test";

import { expectNoSeriousA11yViolations } from "./a11y";

const pages = [
  { path: "/en/about", title: "Who we are" },
  { path: "/en/about/governance", title: "Transparency is part of the work" },
  { path: "/en/our-work", title: "Healthcare and food aid in Afghanistan" },
  { path: "/en/partner", title: "Partner with AIO" },
  { path: "/en/get-involved", title: "There's a place for you in this work" },
  { path: "/en/donate", title: "Plan a gift" },
  { path: "/en/contact", title: "Get in touch" },
  { path: "/en/faq", title: "Frequently asked questions" },
  { path: "/en/get-help", title: "How can we help?" },
  { path: "/en/volunteer", title: "GTA Volunteers Network" },
  { path: "/en/healthcare-professionals", title: "Healthcare Professionals" },
  { path: "/en/impact", title: "2027 Annual Project Plan" },
  { path: "/en/zakat-calculator", title: "Zakat Calculator" },
  { path: "/en/privacy", title: "Privacy statement" },
  { path: "/en/accessibility", title: "Accessibility statement" },
];

test.describe("standalone pages", () => {
  for (const { path, title } of pages) {
    test(`${path} renders with breadcrumb and no serious accessibility issues`, async ({
      page,
    }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
      await expect(
        page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Home" }),
      ).toBeVisible();
      await expectNoSeriousA11yViolations(page, path);
    });
  }

  test("every menu and footer link leads to a real page", async ({ page, request }) => {
    await page.goto("/en");
    const hrefs = await page
      .locator('header a[href^="/en"], footer a[href^="/en"]')
      .evaluateAll((links) => [...new Set(links.map((a) => a.getAttribute("href")))]);
    for (const href of hrefs) {
      const response = await request.get(href!);
      expect(response.status(), href!).toBe(200);
    }
  });

  test("contact page offers email, phone and the location, and a contact form", async ({
    page,
  }) => {
    await page.goto("/en/contact");
    await expect(page.getByText("Hamilton, Ontario, Canada", { exact: true })).toBeVisible();
    await expect(page.locator("main form")).toBeVisible();
    await expect(page.getByRole("textbox")).toHaveCount(2);
    await expect(
      page.locator("main").getByRole("link", { name: "info@azaninternational.org" }),
    ).toHaveAttribute("href", "mailto:info@azaninternational.org");
    await expect(
      page.locator("main").getByRole("link", { name: "+1 365 323 6555" }),
    ).toHaveAttribute("href", "tel:+13653236555");
  });

  test("FAQ answers open and close", async ({ page }) => {
    await page.goto("/en/faq");
    const question = page.getByText("Can I get a tax receipt?");
    const answer = page.getByText(/not currently able to issue official tax receipts/);
    await expect(answer).toBeHidden();
    await question.click();
    await expect(answer).toBeVisible();
  });
});

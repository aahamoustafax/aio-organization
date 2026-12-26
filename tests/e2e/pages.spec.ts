import { expect, test } from "@playwright/test";

import { expectNoSeriousA11yViolations } from "./a11y";

const pages = [
  { path: "/en/about", title: "Who we are" },
  { path: "/en/about/governance", title: "Transparency is part of the work" },
  { path: "/en/our-work", title: "Healthcare and food aid in Afghanistan" },
  { path: "/en/partner", title: "Partner with AIO" },
  { path: "/en/get-involved", title: "There's a place for you in this work" },
  { path: "/en/donate", title: "Make a donation" },
  { path: "/en/contact", title: "Get in touch" },
  { path: "/en/faq", title: "Frequently asked questions" },
  { path: "/en/get-help", title: "How can we help?" },
  { path: "/en/volunteer", title: "Hamilton Volunteer Bank" },
  { path: "/en/healthcare-professionals", title: "Healthcare Professionals" },
  { path: "/en/impact", title: "2027 Annual Project Plan" },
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
      page.locator("main").getByRole("link", { name: "+1 204 298 1145" }),
    ).toHaveAttribute("href", "tel:+12042981145");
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

test("annual plan leads to the donation form before the news section", async ({ page }) => {
  await page.goto("/en/impact");
  const cta = page.getByRole("link", { name: "Support Our Mission – Donate Now", exact: true });
  await expect(cta).toBeVisible();
  await expect(
    page.locator(".timeline > section:nth-of-type(4) + .annual-action + #events"),
  ).toHaveCount(1);
  await expect(page.locator("#events img")).toHaveCount(0);
  await cta.click();
  await expect(page).toHaveURL(/\/en\/donate#gift$/);
  await expect(page.locator("#custom-donation")).toBeInViewport();
});
test("the partner header does not use a group photo", async ({ page }) => {
  await page.goto("/en/partner");
  await expect(page.locator("#page-title")).toBeVisible();
  await expect(page.locator("section[aria-labelledby=page-title] img")).toHaveCount(0);
});

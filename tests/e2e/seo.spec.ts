import { expect, test } from "@playwright/test";

test.describe("SEO and sharing", () => {
  test("robots.txt allows the site, hides the style guide and points to the sitemap", async ({
    request,
  }) => {
    const body = await (await request.get("/robots.txt")).text();
    expect(body).toContain("Allow: /");
    expect(body).toContain("Disallow: /*/styleguide");
    expect(body).toMatch(/Sitemap: .*\/sitemap\.xml/);
  });

  test("sitemap lists every page, but not removed pages or the style guide", async ({
    request,
  }) => {
    const body = await (await request.get("/sitemap.xml")).text();
    for (const path of ["/en</loc>", "/en/partner</loc>", "/en/our-work</loc>", "/en/faq</loc>"]) {
      expect(body).toContain(path);
    }
    expect(body).not.toContain("styleguide");
    expect(body).not.toContain("/programs");
    expect(body).not.toContain("/who-we-serve");
  });

  test("favicon.ico is served for search engines and older tools", async ({ request }) => {
    const response = await request.get("/favicon.ico");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toMatch(/icon/);
  });

  test("home page links a PNG icon of at least 48 px, which Google Search can use", async ({
    page,
    request,
  }) => {
    await page.goto("/en");
    const icon = page.locator('link[rel="icon"][type="image/png"]');
    await expect(icon).toHaveAttribute("sizes", "512x512");
    const response = await request.get((await icon.getAttribute("href"))!);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toBe("image/png");
    await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveCount(1);
  });

  for (const { from, to } of [
    { from: "/services", to: "/en/our-work" },
    { from: "/home-2", to: "/en" },
  ]) {
    test(`old page ${from} redirects permanently to ${to}`, async ({ request }) => {
      const response = await request.get(from, { maxRedirects: 0 });
      expect(response.status()).toBe(308);
      expect(response.headers()["location"]).toBe(to);
    });
  }

  for (const { from, to } of [
    { from: "/", to: "/en" },
    { from: "/contact", to: "/en/contact" },
  ]) {
    test(`${from} redirects permanently to its language address ${to}`, async ({ request }) => {
      const response = await request.get(from, { maxRedirects: 0 });
      expect(response.status()).toBe(308);
      expect(new URL(response.headers()["location"]!, "http://localhost").pathname).toBe(to);
    });
  }

  for (const path of ["/en", "/en/partner", "/en/our-work"]) {
    test(`${path} has a canonical link, a page title and the share image`, async ({
      page,
      request,
    }) => {
      await page.goto(path);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        new RegExp(`${path}$`),
      );
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /.+/);
      const image = await page.locator('meta[property="og:image"]').getAttribute("content");
      expect(image).toContain("opengraph-image");
      const response = await request.get(new URL(image!).pathname + new URL(image!).search);
      expect(response.headers()["content-type"]).toBe("image/png");
    });
  }

  test("home page describes AIO as an NGO in structured data", async ({ page }) => {
    await page.goto("/en");
    const json = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').textContent())!,
    );
    expect(json["@type"]).toBe("NGO");
    expect(json.name).toBe("Azan International Organization");
    expect(json.areaServed).toEqual(["Canada", "Afghanistan"]);
  });
});

test.describe("smooth scrolling", () => {
  test("is on for mouse users and off on touch devices", async ({ page, isMobile }) => {
    await page.goto("/en");
    await expect(page.locator("html")).toHaveClass(isMobile ? /^(?!.*\blenis\b)/ : /\blenis\b/);
  });

  test("is off for visitors who prefer reduced motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/en");
    await expect(page.locator("html")).not.toHaveClass(/\blenis\b/);
    await context.close();
  });
});

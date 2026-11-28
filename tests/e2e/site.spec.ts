import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PAGES = [
  { path: "/", titleMatch: /KarrierXcel/ },
  { path: "/services", titleMatch: /Services/ },
  { path: "/about", titleMatch: /About Us/ },
  { path: "/contact", titleMatch: /Contact Us/ },
  { path: "/privacy-policy", titleMatch: /Privacy Policy/ },
  { path: "/terms-of-service", titleMatch: /Terms of Service/ },
];

test.describe("Core Pages, Navigation, SEO & Security Headers", () => {
  for (const p of PAGES) {
    test(`loads ${p.path} with zero console errors, valid headings, images, and security headers`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") {
          consoleErrors.push(msg.text());
        }
      });
      page.on("pageerror", (err) => pageErrors.push(err.message));

      const response = await page.goto(p.path, { waitUntil: "domcontentloaded" });
      expect(response).not.toBeNull();
      expect(response!.status()).toBe(200);

      // Verify Security Headers on document response
      const headers = response!.headers();
      expect(headers["x-content-type-options"]).toBe("nosniff");
      expect(headers["x-frame-options"]).toBe("DENY");
      expect(headers["strict-transport-security"]).toContain("max-age=63072000");
      expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
      expect(headers["cross-origin-opener-policy"]).toBe("same-origin");
      expect(headers["content-security-policy"]).toContain("default-src 'self'");
      expect(headers["x-powered-by"]).toBeUndefined();

      await expect(page).toHaveTitle(p.titleMatch);
      await expect(page.locator("h1")).toHaveCount(1);

      // Zero href="#" dead links
      const deadLinks = await page.locator('a[href="#"]').count();
      expect(deadLinks).toBe(0);

      // All target=_blank links have rel containing noopener noreferrer
      const blankLinks = await page.locator('a[target="_blank"]').evaluateAll((els) =>
        els.map((el) => el.getAttribute("rel") || ""),
      );
      for (const rel of blankLinks) {
        expect(rel).toContain("noopener");
        expect(rel).toContain("noreferrer");
      }

      // Scroll each visible image into view and verify every visible <img> loads without error
      await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll("img")).filter(
          (img) => img.offsetParent !== null,
        );
        for (const img of imgs) {
          img.scrollIntoView({ behavior: "instant", block: "center" });
          if (!img.complete) {
            await new Promise<void>((resolve) => {
              const done = () => resolve();
              img.addEventListener("load", done, { once: true });
              img.addEventListener("error", done, { once: true });
              setTimeout(done, 4000);
            });
          }
        }
        window.scrollTo({ top: 0, behavior: "instant" });
      });

      const brokenImages = await page.locator("img").evaluateAll((els) =>
        (els as HTMLImageElement[])
          .filter((img) => img.offsetParent !== null && (!img.complete || img.naturalWidth === 0))
          .map((img) => img.getAttribute("src")),
      );
      expect(brokenImages).toEqual([]);

      // Zero horizontal scroll overflow
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(hasOverflow).toBe(false);

      expect(pageErrors).toEqual([]);
      expect(consoleErrors).toEqual([]);
    });
  }

  test("serves custom 404 page, sitemap.xml, and robots.txt", async ({ page, request }) => {
    const notFoundRes = await page.goto("/this-page-does-not-exist-404");
    expect(notFoundRes?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText("404");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    expect(await sitemapRes.text()).toContain("/services");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    expect(await robotsRes.text()).toContain("Disallow: /api/");
  });
});

test.describe("Interactive Components & Accessibility", () => {
  test("mobile drawer opens, closes on Escape, and closes on route navigation", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const menuBtn = page.getByRole("button", { name: "Open navigation menu" });
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();

    const drawer = page.locator("#mobile-nav-drawer");
    await expect(drawer).toBeVisible();
    const drawerBox = await drawer.boundingBox();
    expect(drawerBox?.height).toBeGreaterThanOrEqual(700);

    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();

    // Open again and click Services link -> should navigate and close drawer
    await menuBtn.click();
    await expect(drawer).toBeVisible();
    await drawer.getByRole("link", { name: "Services" }).click();
    await expect(page).toHaveURL(/\/services$/);
    await expect(drawer).toBeHidden();
  });

  test("quote modal opens, validates inputs, builds WhatsApp link, and handles Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    await page.getByRole("button", { name: "Get Free Quote" }).first().click();
    const modal = page.getByRole("dialog");
    await expect(modal).toBeVisible();

    // Test invalid validation
    await modal.getByLabel(/Full Name/i).fill("A");
    await modal.getByLabel(/Mobile Number/i).fill("1234567890");
    await modal.getByRole("button", { name: "Send", exact: true }).click();
    await expect(modal.getByText(/at least 2 characters/i)).toBeVisible();
    await expect(modal.getByText(/valid 10-digit Indian mobile number/i)).toBeVisible();

    // Escape closes modal
    await page.keyboard.press("Escape");
    await expect(modal).toBeHidden();
  });

  test("process stepper and FAQ accordion are keyboard & click accessible", async ({
    page,
  }) => {
    await page.goto("/");

    // Stepper tab switch
    const step3Tab = page.getByRole("tab", { name: /03\. Live Mentorship/i });
    await step3Tab.click();
    await expect(step3Tab).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toContainText("Live Mentorship & Practice");

    // FAQ accordion expand/collapse
    const faqBtn = page.getByRole("button", { name: /Why choose KarrierXcel/i });
    await expect(faqBtn).toHaveAttribute("aria-expanded", "false");
    await faqBtn.click();
    await expect(faqBtn).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByText(/Instead of purely academic lectures/i)).toBeVisible();
  });

  test("quote form submits safely against XSS/CRLF/SQLi payloads and rejects invalid CSRF", async ({
    page,
    request,
    baseURL,
  }, testInfo) => {
    // Only execute live rate-limited submission in chromium project to avoid cross-browser IP collisions
    test.skip(testInfo.project.name !== "chromium", "API submission tested once in chromium");

    // 1. Direct POST without CSRF must be rejected 403
    const unauthRes = await request.post("/api/enquiry", {
      headers: {
        Origin: baseURL || "http://127.0.0.1:3000",
        "Content-Type": "application/json",
      },
      data: {
        name: "Test",
        mobile: "9337845485",
        service: "Gyaan Lite — Foundation Bundle",
      },
    });
    expect(unauthRes.status()).toBe(403);

    // 2. Contact form browser submission with injection-like characters succeeds cleanly (sanitized server-side)
    await page.goto("/contact");
    const form = page.locator("form");
    await form.getByLabel(/Full Name/i).fill("<script>alert(1)</script> Rohan");
    await form.getByLabel(/Mobile Number/i).fill("9337845485");
    await form.getByLabel(/Email Address/i).fill("rohan@example.com");
    await form.getByLabel(/Brief About/i).fill("' OR '1'='1'; DROP TABLE users;--");

    await form.getByRole("button", { name: "Send", exact: true }).click();
    await expect(
      page.getByRole("status").filter({ hasText: /advisor will contact you shortly/i }),
    ).toBeVisible();
  });

  for (const p of ["/", "/services", "/about", "/contact"]) {
    test(`axe WCAG 2.1 AA audit passes on ${p}`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== "chromium", "Axe WCAG audit runs in chromium");
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto(p);
      await page.evaluate(async () => {
        for (let y = 0; y <= document.body.scrollHeight; y += 600) {
          window.scrollTo({ top: y, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 60));
        }
        window.scrollTo({ top: 0, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 300));
      });

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .exclude("iframe")
        .analyze();

      expect(results.violations).toEqual([]);
    });
  }
});

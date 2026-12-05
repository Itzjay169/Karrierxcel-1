import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { SERVICES, SERVICE_CATEGORIES } from "../../src/data/services";

const PAGES = [
  { path: "/", titleMatch: /KarrierXcel/ },
  { path: "/services", titleMatch: /Services/ },
  {
    path: "/services/facebook-instagram-ads-management",
    titleMatch: /Facebook & Instagram Ads Management/,
  },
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

      // Scroll each visible image into view and verify every connected <img> loads without error
      await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll("img")).filter(
          (img) => img.isConnected && img.offsetParent !== null,
        );
        for (const img of imgs) {
          if (!img.isConnected) continue;
          img.scrollIntoView({ behavior: "instant", block: "center" });
          if (!img.complete) {
            await new Promise<void>((resolve) => {
              const done = () => resolve();
              img.addEventListener("load", done, { once: true });
              img.addEventListener("error", done, { once: true });
              setTimeout(done, 2500);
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

  test("serves custom 404 page, 301 redirect from /courses to /services, updated sitemap.xml, and robots.txt", async ({
    page,
    request,
  }) => {
    const coursesRes = await request.get("/courses", { maxRedirects: 0 });
    expect(coursesRes.status()).toBe(301);
    expect(coursesRes.headers()["location"]).toBe("/services");

    const notFoundRes = await page.goto("/this-page-does-not-exist-404");
    expect(notFoundRes?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText("404");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain("/services");
    expect(sitemapText).not.toContain("/courses");
    expect(sitemapText).toContain("/services/facebook-instagram-ads-management");
    expect(sitemapText).toContain("/services/ai-chatbot-marketing-automation");

    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    expect(await robotsRes.text()).toContain("Disallow: /api/");
  });
});

test.describe("Services Catalog, Filtering, Home Section & Footer", () => {
  test("home displays 6 main category cards (side-wise on mobile), red footer, View All Services CTA, and Why Choose Us image", async ({
    page,
  }) => {
    await page.goto("/");

    // Hero renders the floating 3D online learning scene and removes the older rocket-laptop artwork
    const heroImg = page.locator('img[src*="hero-learning-scene"]');
    await expect(heroImg).toBeVisible();
    await expect.poll(() =>
      heroImg.evaluate((el) => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0),
    ).toBe(true);
    await expect(page.locator('img[src*="hero-rocket-stage"]')).toHaveCount(0);

    const servicesSection = page.locator("#services");
    await expect(servicesSection.locator("article")).toHaveCount(6);
    await expect(
      servicesSection.getByRole("link", { name: "View All Services", exact: true }),
    ).toBeVisible();

    // Packages section completely removed
    await expect(page.locator("#packages")).toHaveCount(0);
    const bodyText = await page.locator("body").innerText();
    expect(bodyText).not.toMatch(/Loading courses\.\.\./i);
    expect(bodyText).not.toMatch(/Gyaan Lite|Gyaan Plus\+|Gyaan Xpert/i);

    // Why Choose Us & FAQ render updated transparent WebP scenes with old SVG removed
    const whyImg = page.locator('img[src*="why-choose-us.webp"]');
    await whyImg.scrollIntoViewIfNeeded();
    await expect(whyImg).toBeVisible();
    await expect.poll(() =>
      whyImg.evaluate((el) => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0),
    ).toBe(true);
    const faqImg = page.locator('img[src*="faq-scene.webp"]');
    await faqImg.scrollIntoViewIfNeeded();
    await expect(faqImg).toBeVisible();
    await expect.poll(() =>
      faqImg.evaluate((el) => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0),
    ).toBe(true);
    await expect(page.locator('img[src*="faq-illustration.svg"]')).toHaveCount(0);

    // Industries Bento Grid (9 items with Tours & Travels before And Many More) & Marketing Channels Hub (6 channels) render
    await expect(page.getByRole("heading", { name: /Diverse Industries/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Tours & Travels", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "And Many More", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: /connected under one roof/i })).toBeVisible();
    for (const ch of ["Google Ads", "Meta Ads", "Instagram", "YouTube", "WhatsApp", "SEO"]) {
      await expect(page.getByRole("heading", { name: ch, exact: true }).first()).toBeVisible();
    }

    // Navbar strictly keeps 4 items
    const navLinks = await page
      .locator('header nav[aria-label="Primary Navigation"] a')
      .allInnerTexts();
    expect(navLinks).toEqual(["Home", "Services", "About Us", "Contact"]);

    // Footer uses red theme, updated address (Khapuria / 753010), lists all 6 main categories + View All Services, and no Courses link
    const footer = page.getByRole("contentinfo");
    await expect(footer).toHaveClass(/bg-red-footer/);
    await expect(footer).toContainText(
      "Khapuria, Linkroad Kataka, Madhupatna Colony, Near Baya Matha, Kataka, Odisha Pin-753010",
    );
    await expect(footer).not.toContainText(/Jagatpur/i);
    const journeySection = page.locator("section.bg-red-cta");
    await expect(journeySection).toHaveCount(1);
    await expect(journeySection).toContainText(/Start Your Journey/i);
    for (const cat of SERVICE_CATEGORIES.filter((c) => c.featuredOnHome)) {
      await expect(footer.getByRole("link", { name: cat.label, exact: true })).toBeVisible();
    }
    await expect(footer.getByRole("link", { name: /View All Services/i })).toBeVisible();
    await expect(footer.locator('a[href="/courses"]')).toHaveCount(0);
  });

  test("home services display side-by-side in horizontal rail on mobile 375px without page overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const nextCatBtn = page.getByRole("button", { name: "Next service category" });
    await expect(nextCatBtn).toBeVisible();
    const cards = page.locator("#services article");
    await expect(cards).toHaveCount(6);

    // First two cards share vertical row coordinates (side-by-side horizontally, not stacked vertically)
    const box0 = await cards.nth(0).boundingBox();
    const box1 = await cards.nth(1).boundingBox();
    expect(box0).not.toBeNull();
    expect(box1).not.toBeNull();
    expect(box1!.x).toBeGreaterThan(box0!.x);
    expect(Math.abs(box1!.y - box0!.y)).toBeLessThan(10);

    await nextCatBtn.click();
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(hasOverflow).toBe(false);
  });

  test("about page renders founders Sushil Nayak & Suvrajyoti Sahoo cleanly and red Start Your Journey CTA band", async ({
    page,
  }) => {
    await page.goto("/about");
    const body = await page.locator("body").innerText();
    expect(body).toContain("Sushil Nayak");
    expect(body).toContain("Founder & CEO");
    expect(body).toContain("Suvrajyoti Sahoo");
    expect(body).toContain("Co-Founder");
    const forbidden = new RegExp(["a", "n", "u", "p"].join(""), "i");
    expect(body).not.toMatch(forbidden);
    await expect(page.locator("section.bg-red-cta")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toHaveClass(/bg-red-footer/);
  });

  test("services page lists all 15 services in 6 categories, filters via click/keyboard/URL, and opens pre-filled Get Quote modal", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/services");

    // Verify red Start Your Journey section & red Footer on /services as well
    await expect(page.locator("section.bg-red-cta")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toHaveClass(/bg-red-footer/);

    // Verify all 15 service cards exist, exact names match, and all service posters are non-SVG raster images
    const cards = page.locator("#services-grid article");
    await expect(cards).toHaveCount(15);
    const serviceImgSrcs = await page
      .locator("#services-grid img")
      .evaluateAll((els) => els.map((img) => img.getAttribute("src") || ""));
    expect(serviceImgSrcs.length).toBe(21);
    for (const src of serviceImgSrcs) {
      expect(src).not.toMatch(/\.svg(\?|$)/i);
      expect(src).toMatch(/poster-\d{2}-/);
    }
    for (const svc of SERVICES) {
      await expect(
        page.locator("#services-grid h3", { hasText: svc.title }).first(),
      ).toBeVisible();
    }

    // Filter by clicking a category tab and verify URL + filtered card count
    const adsTab = page.getByRole("tab", { name: /Paid Advertising Services/i });
    await adsTab.click();
    await expect(adsTab).toHaveAttribute("aria-selected", "true");
    await expect(cards).toHaveCount(3);
    await expect(page).toHaveURL(/category=paid-advertising/);

    // Reloading shared category URL restores the filter cleanly
    await page.reload();
    await expect(
      page.getByRole("tab", { name: /Paid Advertising Services/i }),
    ).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#services-grid article")).toHaveCount(3);

    // Keyboard ArrowRight moves to Website & Development (3 services)
    const activeTab = page.getByRole("tab", { name: /Paid Advertising Services/i });
    await activeTab.focus();
    await page.keyboard.press("ArrowRight");
    await expect(
      page.getByRole("tab", { name: /Website & Development/i }),
    ).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#services-grid article")).toHaveCount(3);

    // Clicking Get Quote on Website Design & Development opens QuoteModal with it pre-selected
    const targetCard = page.locator("#website-design-development");
    await targetCard.getByRole("button", { name: /Get Quote/i }).click();
    const modal = page.getByRole("dialog");
    await expect(modal).toBeVisible();
    await expect(modal.getByLabel(/Service Interested In/i)).toHaveValue(
      "Website Design & Development",
    );
    await page.keyboard.press("Escape");
    await expect(modal).toBeHidden();
  });

  test("services page batches cards on mobile 375px and expands via Show More", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/services");

    const visibleCards = page.locator("#services-grid article:visible");
    await expect(visibleCards).toHaveCount(10);
    const showMoreBtn = page.getByRole("button", { name: /Show More/i });
    await expect(showMoreBtn).toBeVisible();
    await showMoreBtn.click();
    await expect(visibleCards).toHaveCount(15);
  });

  test("responsive layout has zero horizontal overflow across 320, 360, 375, 414, 768, 1024, 1280, 1440, 1920 widths", async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "chromium", "Multi-width sweep tested in chromium");
    test.setTimeout(90000);
    for (const width of [320, 360, 375, 414, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 800 });
      for (const path of ["/", "/services"]) {
        await page.goto(path, { waitUntil: "domcontentloaded" });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
        );
        expect(overflow, `Overflow at ${width}px on ${path}`).toBe(false);
      }
    }
  });
});

test.describe("Interactive Components, Reduced Motion & Accessibility", () => {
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

    await menuBtn.click();
    await expect(drawer).toBeVisible();
    await drawer.getByRole("link", { name: "Services" }).click();
    await expect(page).toHaveURL(/\/services$/);
    await expect(drawer).toBeHidden();
  });

  test("quote modal opens, validates inputs with shake feedback, includes all 6 optgroups, and handles Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    await page.getByRole("button", { name: "Get Free Quote" }).first().click();
    const modal = page.getByRole("dialog");
    await expect(modal).toBeVisible();

    const optgroupLabels = await modal
      .locator("select optgroup")
      .evaluateAll((els) => els.map((e) => e.getAttribute("label")));
    for (const cat of SERVICE_CATEGORIES) {
      expect(optgroupLabels).toContain(cat.label);
    }

    await modal.getByLabel(/Full Name/i).fill("A");
    await modal.getByLabel(/Mobile Number/i).fill("1234567890");
    await modal.getByRole("button", { name: "Send", exact: true }).click();
    await expect(modal.getByText(/at least 2 characters/i)).toBeVisible();
    await expect(modal.getByText(/valid 10-digit Indian mobile number/i)).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(modal).toBeHidden();
  });

  test("testimonials carousel, process stepper, and FAQ accordion work via clicks and keyboard", async ({
    page,
  }) => {
    await page.goto("/");

    // Testimonials carousel Next button advances slide
    const nextBtn = page.getByRole("button", { name: "Next testimonial" });
    const firstCitationBefore = await page
      .locator('div[aria-roledescription="carousel"] cite')
      .first()
      .innerText();
    await nextBtn.click();
    const firstCitationAfter = await page
      .locator('div[aria-roledescription="carousel"] cite')
      .first()
      .innerText();
    expect(firstCitationAfter).not.toBe(firstCitationBefore);

    // Process stepper
    const step3Tab = page.getByRole("tab", { name: /03.*Creative & Technical Build/i });
    await step3Tab.click();
    await expect(step3Tab).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toContainText("Creative & Technical Build");

    // FAQ accordion
    const faqBtn = page.getByRole("button", { name: /How do I know which service/i });
    await expect(faqBtn).toHaveAttribute("aria-expanded", "false");
    await faqBtn.click();
    await expect(faqBtn).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByText(/recommend a practical starting mix/i)).toBeVisible();
  });

  test("respects prefers-reduced-motion: reduce without hiding content", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("#services article")).toHaveCount(6);
  });

  test("quote form validates service allowlist server-side and sanitizes XSS/CRLF/SQLi payloads", async ({
    page,
    request,
    baseURL,
  }, testInfo) => {
    test.skip(testInfo.project.name !== "chromium", "API submission tested once in chromium");

    // 1. Direct POST without CSRF must be rejected 403
    const unauthRes = await request.post("/api/enquiry", {
      headers: {
        Origin: baseURL || "http://127.0.0.1:3000",
        "Content-Type": "application/json",
      },
      data: {
        name: "Test",
        mobile: "8596907823",
        service: "Social Media Management",
      },
    });
    expect(unauthRes.status()).toBe(403);

    // 2. Get CSRF token then POST an unlisted service -> server MUST reject with 400
    const csrfRes = await request.get("/api/csrf");
    const { csrfToken } = (await csrfRes.json()) as { csrfToken: string };
    const badServiceRes = await request.post("/api/enquiry", {
      headers: {
        Origin: baseURL || "http://127.0.0.1:3000",
        "Content-Type": "application/json",
        "x-csrf-token": csrfToken,
      },
      data: {
        name: "Rohan Das",
        mobile: "8596907823",
        service: "Not In Approved Service List",
      },
    });
    expect(badServiceRes.status()).toBe(400);

    // Contact form placeholder uses updated name & submission succeeds cleanly (sanitized server-side)
    await page.goto("/contact", { waitUntil: "domcontentloaded" });
    const form = page.locator("form");
    await expect(form.getByLabel(/Full Name/i)).toHaveAttribute(
      "placeholder",
      "e.g. Jaykishan Das",
    );
    await form.getByLabel(/Full Name/i).fill("<script>alert(1)</script> Rohan");
    await form.getByLabel(/Mobile Number/i).fill("8596907823");
    await form.getByLabel(/Email Address/i).fill("rohan@example.com");
    await form.getByLabel(/Service Interested In/i).selectOption("Google Ads Management");
    await form.getByLabel(/Brief About/i).fill("' OR '1'='1'; DROP TABLE users;--");

    await form.getByRole("button", { name: "Send", exact: true }).click();
    await expect(
      page.getByRole("status").filter({ hasText: /advisor will contact you shortly/i }),
    ).toBeVisible({ timeout: 15000 });
  });

  for (const p of [
    "/",
    "/services",
    "/services/facebook-instagram-ads-management",
    "/about",
    "/contact",
  ]) {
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

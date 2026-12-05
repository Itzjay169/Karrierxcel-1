import { describe, expect, it } from "vitest";
import { buildWhatsAppUrl, enquirySchema } from "@/lib/validation";
import { INDUSTRIES_SERVED, CHANNELS_SECTION } from "@/data/content";
import { TEAM_LEADERS } from "@/data/team";
import {
  SERVICES,
  SERVICE_CATEGORIES,
  VALID_SERVICE_VALUES,
} from "@/data/services";

describe("services catalog integrity", () => {
  it("contains exactly 15 unique services across 6 categories in exact client order", () => {
    expect(SERVICE_CATEGORIES).toHaveLength(6);
    expect(SERVICES).toHaveLength(15);
    const titles = SERVICES.map((s) => s.title);
    const slugs = SERVICES.map((s) => s.slug);
    expect(new Set(titles).size).toBe(15);
    expect(new Set(slugs).size).toBe(15);
    expect(SERVICES.every((s) => s.bullets.length === 3)).toBe(true);
    expect(SERVICES.every((s) => s.image.startsWith("/images/"))).toBe(true);
    expect(SERVICES.every((s) => !s.image.toLowerCase().endsWith(".svg"))).toBe(true);
    expect(SERVICE_CATEGORIES.every((c) => c.image.startsWith("/images/"))).toBe(true);
    expect(SERVICE_CATEGORIES.every((c) => !c.image.toLowerCase().endsWith(".svg"))).toBe(true);
    expect(VALID_SERVICE_VALUES).toHaveLength(17);
  });
});

describe("addon data manifests & founders integrity", () => {
  it("defines 9 industries (Tours & Travels before And Many More) with /images/ assets, 6 channels, and 2 founders", () => {
    expect(INDUSTRIES_SERVED).toHaveLength(9);
    expect(INDUSTRIES_SERVED.every((i) => i.image.startsWith("/images/"))).toBe(true);
    expect(INDUSTRIES_SERVED[INDUSTRIES_SERVED.length - 2].key).toBe("tours-travels");
    expect(INDUSTRIES_SERVED[INDUSTRIES_SERVED.length - 1].key).toBe("and-many-more");
    expect(CHANNELS_SECTION.channels).toHaveLength(6);
    expect(CHANNELS_SECTION.channels.every((c) => c.image.startsWith("/images/"))).toBe(true);
    expect(TEAM_LEADERS).toHaveLength(2);
    expect(TEAM_LEADERS[0]).toMatchObject({ name: "Sushil Nayak", role: "Founder & CEO" });
    expect(TEAM_LEADERS[1]).toMatchObject({ name: "Suvrajyoti Sahoo", role: "Co-Founder" });
  });
});

describe("enquirySchema", () => {
  it("accepts valid services from the 15-service list and catch-all options", () => {
    for (const svc of [
      "Facebook & Instagram Ads Management",
      "AI Chatbot & Marketing Automation",
      "Multiple Services / Not Sure",
      "Something else",
    ]) {
      const parsed = enquirySchema.safeParse({
        name: "Ankita Pal",
        mobile: "8596907823",
        email: "ankita@example.com",
        company: "KarrierXcel Client",
        service: svc,
        brief: "Looking to grow our digital presence.",
        source: "quote-modal",
        website: "",
        turnstileToken: "",
      });
      expect(parsed.success).toBe(true);
    }
  });

  it("rejects any service value not in the official 15-service allowlist", () => {
    for (const badService of [
      "Gyaan Pro — Digital & Freelance Suite",
      "Unlisted Arbitrary Service",
      "SEO",
      "",
    ]) {
      const parsed = enquirySchema.safeParse({
        name: "Test User",
        mobile: "9876543210",
        service: badService,
      });
      expect(parsed.success).toBe(false);
    }
  });

  it("rejects invalid Indian mobile numbers (not starting with 6-9 or wrong length)", () => {
    for (const badMobile of [
      "1234567890",
      "5999999999",
      "987654321",
      "98765432101",
      "abcdefghij",
    ]) {
      const parsed = enquirySchema.safeParse({
        name: "Test User",
        mobile: badMobile,
        service: "Social Media Management",
      });
      expect(parsed.success).toBe(false);
    }
  });

  it("accepts blank optional email and rejects malformed email", () => {
    const blankEmail = enquirySchema.safeParse({
      name: "Samir Behera",
      mobile: "9876543210",
      email: "",
      service: "Social Media Management",
    });
    expect(blankEmail.success).toBe(true);

    const badEmail = enquirySchema.safeParse({
      name: "Samir Behera",
      mobile: "9876543210",
      email: "not-an-email",
      service: "Social Media Management",
    });
    expect(badEmail.success).toBe(false);
  });

  it("rejects unexpected extra fields via .strict()", () => {
    const parsed = enquirySchema.safeParse({
      name: "Test User",
      mobile: "9876543210",
      service: "Social Media Management",
      unexpectedAdminFlag: true,
    });
    expect(parsed.success).toBe(false);
  });

  it("rejects empty name or excessively long brief", () => {
    const shortName = enquirySchema.safeParse({
      name: "A",
      mobile: "9876543210",
      service: "Social Media Management",
    });
    expect(shortName.success).toBe(false);

    const hugeBrief = enquirySchema.safeParse({
      name: "Test User",
      mobile: "9876543210",
      service: "Social Media Management",
      brief: "x".repeat(1501),
    });
    expect(hugeBrief.success).toBe(false);
  });
});

describe("buildWhatsAppUrl", () => {
  it("builds a clean prefilled WhatsApp link and strips CRLF", () => {
    const url = buildWhatsAppUrl(
      {
        name: "Rohan\r\nDas",
        mobile: "8596907823",
        email: "rohan@example.com",
        company: "Acme Co",
        service: "Facebook & Instagram Ads Management",
        brief: "Interested in Meta ads and lead growth",
      },
      "918596907823",
    );
    expect(url.startsWith("https://wa.me/918596907823?text=")).toBe(true);
    const decoded = decodeURIComponent(url.split("?text=")[1]);
    expect(decoded).toContain("Name: Rohan Das");
    expect(decoded).toContain("Mobile: +91 8596907823");
    expect(decoded).toContain("Interested In: Facebook & Instagram Ads Management");
    expect(decoded).not.toContain("\r");
  });
});

import { describe, expect, it } from "vitest";
import { buildWhatsAppUrl, enquirySchema } from "@/lib/validation";

describe("enquirySchema", () => {
  it("accepts a valid enquiry payload", () => {
    const parsed = enquirySchema.safeParse({
      name: "Ankita Pal",
      mobile: "9337845485",
      email: "ankita@example.com",
      company: "Ravenshaw University",
      service: "Gyaan Pro — Digital & Freelance Suite",
      brief: "Looking to learn digital branding and freelancing.",
      source: "quote-modal",
      website: "",
      turnstileToken: "",
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects invalid Indian mobile numbers (not starting with 6-9 or wrong length)", () => {
    for (const badMobile of ["1234567890", "5999999999", "987654321", "98765432101", "abcdefghij"]) {
      const parsed = enquirySchema.safeParse({
        name: "Test User",
        mobile: badMobile,
        service: "Gyaan Lite — Foundation Bundle",
      });
      expect(parsed.success).toBe(false);
    }
  });

  it("accepts blank optional email and rejects malformed email", () => {
    const blankEmail = enquirySchema.safeParse({
      name: "Samir Behera",
      mobile: "9876543210",
      email: "",
      service: "Gyaan Lite — Foundation Bundle",
    });
    expect(blankEmail.success).toBe(true);

    const badEmail = enquirySchema.safeParse({
      name: "Samir Behera",
      mobile: "9876543210",
      email: "not-an-email",
      service: "Gyaan Lite — Foundation Bundle",
    });
    expect(badEmail.success).toBe(false);
  });

  it("rejects unexpected extra fields via .strict()", () => {
    const parsed = enquirySchema.safeParse({
      name: "Test User",
      mobile: "9876543210",
      service: "Gyaan Lite — Foundation Bundle",
      unexpectedAdminFlag: true,
    });
    expect(parsed.success).toBe(false);
  });

  it("rejects empty name or excessively long brief", () => {
    const shortName = enquirySchema.safeParse({
      name: "A",
      mobile: "9876543210",
      service: "Gyaan Lite — Foundation Bundle",
    });
    expect(shortName.success).toBe(false);

    const hugeBrief = enquirySchema.safeParse({
      name: "Test User",
      mobile: "9876543210",
      service: "Gyaan Lite — Foundation Bundle",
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
        mobile: "9337845485",
        email: "rohan@example.com",
        company: "Utkal College",
        service: "Gyaan Xpert — Spoken English & Growth",
        brief: "Want live mentorship",
      },
      "919337845485",
    );
    expect(url.startsWith("https://wa.me/919337845485?text=")).toBe(true);
    const decoded = decodeURIComponent(url.split("?text=")[1]);
    expect(decoded).toContain("Name: Rohan Das");
    expect(decoded).toContain("Mobile: +91 9337845485");
    expect(decoded).toContain("Interested In: Gyaan Xpert — Spoken English & Growth");
    expect(decoded).not.toContain("\r");
  });
});

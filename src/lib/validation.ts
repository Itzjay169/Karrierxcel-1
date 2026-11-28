import { z } from "zod";
import { stripCrlf } from "./security";
import { VALID_SERVICE_VALUES } from "@/data/services";

export const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

export const ENQUIRY_SOURCES = [
  "quote-modal",
  "home-brief",
  "contact-page",
] as const;

/** Set of accepted service values for server-side validation */
const validServiceSet = new Set<string>(VALID_SERVICE_VALUES);

export const enquirySchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Please enter your full name (at least 2 characters).")
      .max(100, "Name must be 100 characters or fewer."),
    mobile: z
      .string()
      .trim()
      .regex(
        INDIAN_MOBILE_REGEX,
        "Please enter a valid 10-digit Indian mobile number starting with 6–9.",
      ),
    email: z
      .union([
        z.literal(""),
        z
          .string()
          .trim()
          .email("Please enter a valid email address.")
          .max(150, "Email must be 150 characters or fewer."),
      ])
      .optional()
      .default(""),
    company: z
      .string()
      .trim()
      .max(120, "Company or website must be 120 characters or fewer.")
      .optional()
      .default(""),
    service: z
      .string()
      .trim()
      .min(2, "Please select a service you are interested in.")
      .max(120, "Service name must be 120 characters or fewer.")
      .refine(
        (val) => validServiceSet.has(val),
        "Please select a valid service from the list.",
      ),
    brief: z
      .string()
      .trim()
      .max(1500, "Message must be 1,500 characters or fewer.")
      .optional()
      .default(""),
    source: z.enum(ENQUIRY_SOURCES).optional().default("quote-modal"),
    website: z.string().max(200).optional().default(""),
    turnstileToken: z.string().max(2048).optional().default(""),
  })
  .strict();

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryPayload = z.output<typeof enquirySchema>;

export interface WhatsAppPayload {
  name: string;
  mobile: string;
  email?: string;
  company?: string;
  service: string;
  brief?: string;
}

/**
 * Builds a prefilled WhatsApp click-to-chat URL with sanitized form values.
 */
export function buildWhatsAppUrl(
  payload: WhatsAppPayload,
  whatsappDigits = "918596907823",
): string {
  const cleanDigits = whatsappDigits.replace(/\D/g, "");
  const lines = [
    "Hello KarrierXcel Team, I would like a free consultation / quote.",
    `Name: ${stripCrlf(payload.name)}`,
    `Mobile: +91 ${stripCrlf(payload.mobile)}`,
    payload.email ? `Email: ${stripCrlf(payload.email)}` : "",
    payload.company ? `Organization/Website: ${stripCrlf(payload.company)}` : "",
    `Interested In: ${stripCrlf(payload.service)}`,
    payload.brief ? `Project / Learning Brief: ${stripCrlf(payload.brief)}` : "",
  ].filter(Boolean);

  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(lines.join("\n"))}`;
}

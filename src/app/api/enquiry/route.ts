import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { enquirySchema } from "@/lib/validation";
import {
  escapeHtml,
  isAllowedOrigin,
  sanitizeMultiline,
  stripCrlf,
  verifyCsrfToken,
} from "@/lib/security";
import { extractClientIp, getEnquiryRateLimiter } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 16_384; // 16 KB

function jsonError(message: string, status: number, extraHeaders?: HeadersInit) {
  return NextResponse.json(
    { ok: false, error: message },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        ...extraHeaders,
      },
    },
  );
}

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    return true;
  }
  if (!token) {
    return false;
  }
  const body = new URLSearchParams({
    secret,
    response: token,
    remoteip: ip,
  });

  const verifyRes = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    },
  );

  if (!verifyRes.ok) {
    return false;
  }
  const result = (await verifyRes.json()) as { success?: boolean };
  return result.success === true;
}

async function deliverEnquiryEmail(payload: {
  name: string;
  mobile: string;
  email: string;
  company: string;
  service: string;
  brief: string;
  source: string;
}) {
  const safeName = stripCrlf(payload.name);
  const safeMobile = stripCrlf(payload.mobile);
  const safeEmail = stripCrlf(payload.email);
  const safeCompany = stripCrlf(payload.company);
  const safeService = stripCrlf(payload.service);
  const safeSource = stripCrlf(payload.source);
  const safeBrief = sanitizeMultiline(payload.brief);

  const subject = stripCrlf(
    `[KarrierXcel Enquiry] ${safeService} — ${safeName}`,
  );
  const toEmail =
    process.env.ENQUIRY_TO_EMAIL?.trim() || "info.karrierxcel@gmail.com";
  const fromEmail =
    process.env.ENQUIRY_FROM_EMAIL?.trim() ||
    "KarrierXcel Website <info.karrierxcel@gmail.com>";

  const textBody = [
    "New KarrierXcel Website Enquiry",
    "------------------------------",
    `Name: ${safeName}`,
    `Mobile: +91 ${safeMobile}`,
    `Email: ${safeEmail || "Not provided"}`,
    `Organization / Website: ${safeCompany || "Not provided"}`,
    `Service Interested In: ${safeService}`,
    `Form Source: ${safeSource}`,
    "",
    "Brief:",
    safeBrief || "Not provided",
  ].join("\n");

  const htmlBody = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
      <div style="background:#B3263A;color:#ffffff;padding:20px 24px;">
        <h2 style="margin:0;font-size:18px;">New Website Enquiry — KarrierXcel</h2>
      </div>
      <div style="padding:24px;color:#111827;font-size:14px;line-height:1.6;">
        <p><strong>Name:</strong> ${escapeHtml(safeName)}</p>
        <p><strong>Mobile:</strong> +91 ${escapeHtml(safeMobile)}</p>
        <p><strong>Email:</strong> ${escapeHtml(safeEmail || "Not provided")}</p>
        <p><strong>Organization / Website:</strong> ${escapeHtml(safeCompany || "Not provided")}</p>
        <p><strong>Interested In:</strong> ${escapeHtml(safeService)}</p>
        <p><strong>Source:</strong> ${escapeHtml(safeSource)}</p>
        <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0;" />
        <p><strong>Brief:</strong></p>
        <p style="white-space:pre-line;color:#4b5563;">${escapeHtml(safeBrief || "Not provided")}</p>
      </div>
    </div>
  `;

  // Priority 1: Web3Forms API
  const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (web3formsKey) {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: web3formsKey,
        name: safeName,
        email: safeEmail || toEmail,
        subject,
        message: textBody,
        from_name: "KarrierXcel Website",
        replyto: safeEmail || undefined,
        // Additional structured fields for Web3Forms dashboard
        mobile: `+91 ${safeMobile}`,
        company: safeCompany || "Not provided",
        service: safeService,
        source: safeSource,
        brief: safeBrief || "Not provided",
      }),
    });

    const rawResponse = await res.text();
    let result: { success?: boolean; message?: string } = {};
    try {
      result = JSON.parse(rawResponse) as { success?: boolean; message?: string };
    } catch {
      throw new Error(`Web3Forms returned non-JSON (${res.status})`);
    }

    if (!res.ok || !result.success) {
      throw new Error(
        `Web3Forms rejected (${res.status}): ${result.message || "unknown error"}`,
      );
    }
    return "web3forms";
  }

  // Priority 2: Resend API
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: safeEmail || undefined,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Resend API error ${res.status}: ${errText}`);
    }
    return "resend";
  }

  // Priority 3: SMTP via Nodemailer
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpHost && smtpUser && smtpPass) {
    const port = Number(process.env.SMTP_PORT || "465");
    const secure = process.env.SMTP_SECURE !== "false";

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number.isFinite(port) ? port : 465,
      secure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: safeEmail || undefined,
      subject,
      text: textBody,
      html: htmlBody,
    });
    return "smtp";
  }

  console.info("[enquiry] Validated enquiry received (no email provider configured)", {
    source: safeSource,
    service: safeService,
  });
  return "logged";
}

export async function POST(request: NextRequest) {
  try {
    // 1. Enforce Same-Origin
    if (!isAllowedOrigin(request.headers, request.nextUrl.origin)) {
      return jsonError("Forbidden origin.", 403);
    }

    // 2. Enforce JSON Content-Type
    const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
    if (!contentType.includes("application/json")) {
      return jsonError("Unsupported content type.", 415);
    }

    // 3. Enforce CSRF double-submit + signed HMAC token
    const cookieCsrf = request.cookies.get("kx_csrf")?.value;
    const headerCsrf = request.headers.get("x-csrf-token");
    if (
      !cookieCsrf ||
      !headerCsrf ||
      cookieCsrf.length !== headerCsrf.length ||
      !crypto.timingSafeEqual(
        Buffer.from(cookieCsrf),
        Buffer.from(headerCsrf),
      ) ||
      !verifyCsrfToken(headerCsrf)
    ) {
      return jsonError("Invalid or expired security token. Please refresh and try again.", 403);
    }

    // 4. Rate limit per client IP (5 requests / 10 minutes)
    const clientIp = extractClientIp(request.headers);
    const rateResult = getEnquiryRateLimiter().consume(clientIp);
    if (!rateResult.allowed) {
      return jsonError(
        "Too many enquiry requests. Please wait a few minutes or message us directly on WhatsApp.",
        429,
        {
          "Retry-After": String(rateResult.retryAfterSeconds),
        },
      );
    }

    // 5. Enforce body size limit before JSON parsing
    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return jsonError("Request payload is too large.", 413);
    }

    let rawJson: unknown;
    try {
      rawJson = JSON.parse(rawBody);
    } catch {
      return jsonError("Invalid JSON request payload.", 400);
    }

    // 6. Strict Zod validation (rejects unexpected keys)
    const parsed = enquirySchema.safeParse(rawJson);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Please verify your details.";
      return jsonError(firstIssue, 400);
    }

    // 7. Honeypot trap — silent neutral acceptance without forwarding
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          message: "Thank you! Your enquiry has been received.",
        },
        { status: 200, headers: { "Cache-Control": "no-store" } },
      );
    }

    // 8. Optional Cloudflare Turnstile verification
    const turnstileOk = await verifyTurnstile(
      parsed.data.turnstileToken,
      clientIp,
    );
    if (!turnstileOk) {
      return jsonError("Security verification failed. Please retry.", 400);
    }

    // 9. Sanitized email delivery
    await deliverEnquiryEmail({
      name: parsed.data.name,
      mobile: parsed.data.mobile,
      email: parsed.data.email,
      company: parsed.data.company,
      service: parsed.data.service,
      brief: parsed.data.brief,
      source: parsed.data.source,
    });

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you! Our KarrierXcel advisor will contact you shortly.",
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("[enquiry] Failed to process enquiry", {
      message: error instanceof Error ? error.message : "Unknown error",
    });
    return jsonError(
      "Unable to submit your enquiry right now. Please try WhatsApp or call +91 8596907823.",
      500,
    );
  }
}

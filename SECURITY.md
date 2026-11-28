# Security Policy — KarrierXcel

## Security Headers

All responses include the following security headers (configured in `next.config.ts`):

| Header | Value |
|---|---|
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` |
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `DENY` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | Camera, microphone, geolocation denied |
| `Cross-Origin-Opener-Policy` | `same-origin` |

## Content Security Policy (CSP)

Implemented via `src/proxy.ts` (Next.js 16 proxy):

- **script-src**: `'self' 'nonce-<random>' 'strict-dynamic'`
- **style-src**: `'self' 'nonce-<random>' 'unsafe-inline'`
- **img-src**: `'self' data: blob:`
- **frame-src**: Google Maps, Cloudflare Turnstile
- **upgrade-insecure-requests**: Enabled

A fresh cryptographic nonce is generated per request.

## CSRF Protection

Double-submit cookie pattern:

1. Client fetches `/api/csrf` → receives a signed token + httpOnly cookie
2. Client sends the token in the `x-csrf-token` request header
3. Server verifies timing-safe double-submit equality, HMAC-SHA256 signature, and TTL (10 minutes)

Implementation: `src/lib/security.ts`

## Rate Limiting

Sliding-window IP-based rate limiter:
- **5 requests per 10-minute window** per IP
- Applies to form submission endpoint (`/api/enquiry`)

Implementation: `src/lib/rate-limit.ts`

## Form Security

- **Zod schema validation** — strict input validation with Indian mobile regex
- **Honeypot field** — invisible `website` field traps bots
- **Input sanitisation** — CRLF stripping, HTML escaping
- **Body size limit** — 16 KB max
- **Same-origin enforcement** — `Origin` header check
- **Content-Type enforcement** — `application/json` only
- **Optional Cloudflare Turnstile** — CAPTCHA challenge

## Bot Protection

- Honeypot field (invisible to users, bots fill it)
- Rate limiting (prevents automated flooding)
- Optional Cloudflare Turnstile CAPTCHA
- CSP prevents inline script injection

## Email Security (DNS — configure separately)

| Record | Purpose |
|---|---|
| SPF | `v=spf1 include:_spf.google.com ~all` |
| DKIM | Configure via email provider |
| DMARC | `v=DMARC1; p=quarantine; rua=mailto:dmarc@karrierxcel.com` |

## Reporting a Vulnerability

If you discover a security vulnerability, please email **info.karrierxcel@gmail.com** with details. Do not open a public issue.

## Checklist Before Go-Live

- [ ] Set strong `CSRF_SECRET` in production environment
- [ ] Configure `WEB3FORMS_ACCESS_KEY` (or Resend / SMTP credentials)
- [ ] Set up SPF, DKIM, DMARC DNS records
- [ ] Enable Cloudflare Turnstile (optional but recommended)
- [ ] Verify HTTPS redirect is active
- [ ] Run Lighthouse security audit
- [ ] Review CSP report-uri for violations

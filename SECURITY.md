# Security Architecture & Audit Report

This document summarizes the security controls implemented across the portfolio frontend, Vercel edge headers, and optional Express contact API.

---

## 1. HTTP Security Headers (`vercel.json`)

All responses served through Vercel enforce the following headers:

| Header | Policy | Purpose |
| --- | --- | --- |
| `Content-Security-Policy` | `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests` | Prevents arbitrary script execution (XSS), inline script injection, clickjacking via frames, and plugin/object abuse. Theme initialization runs from an external static script (`/theme-init.js`) so `script-src 'self'` requires **no** `'unsafe-inline'`. |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | Enforces HTTPS across browsers for 2 years. |
| `X-Content-Type-Options` | `nosniff` | Prevents MIME-type confusion attacks. |
| `X-Frame-Options` | `DENY` | Legacy clickjacking protection complementing `frame-ancestors 'none'`. |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Avoids leaking full path/query strings to external links. |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()` | Disables unused browser hardware APIs and FLoC/Topics tracking. |
| `Cross-Origin-Opener-Policy` | `same-origin` | Isolates browsing context from cross-origin popups. |
| `Cross-Origin-Resource-Policy` | `same-origin` | Prevents unauthorized cross-origin embedding of static assets. |

---

## 2. Frontend Input, Link & DOM Safety

- **No unsafe HTML sinks**: Zero usage of `dangerouslySetInnerHTML`, `innerHTML`, `eval`, or `new Function` anywhere in `src/`. JSON-LD structured data in `src/components/common/SeoHead.tsx` is written via `textContent`.
- **URL allowlist validation**: `isSafeUrl` and `isSafeApiEndpoint` in `src/lib/utils.ts` restrict clickable links (`Button`, `SocialLinks`, `ProjectCard`, `ProjectDetails`, `ExperienceTimeline`, `Achievements`) and `VITE_CONTACT_API_URL` to safe protocols (`https:`, `http:`, `mailto:`, or root-relative `/` paths), blocking `javascript:`, `data:`, and `vbscript:` URIs.
- **Reverse-tabnabbing protection**: All external `target="_blank"` anchors enforce `rel="noopener noreferrer"` (including automatic fallback in `src/components/common/Button.tsx`).
- **Schema-validated contact form**: `src/lib/validation.ts` enforces strict Zod length, format, and email rules before submission, strips `<` / `>` characters via `sanitizeText`, and includes a hidden honeypot field (`website`) to drop automated bot submissions.

---

## 3. Optional Backend Hardening (`server/index.ts`)

- **Request size limit**: `express.json({ limit: '16kb' })` prevents oversized payload memory exhaustion.
- **Server-side Zod validation & honeypot check**: Never trusts client-side validation alone.
- **Bounded rate limiting**: Limits each IP to 5 requests per 15-minute window and caps map growth (`MAX_RATE_MAP_SIZE = 5000`) to prevent memory-exhaustion DoS.
- **SSRF protection**: `isValidHttpsWebhook` enforces `https://` and blocks loopback/private/link-local metadata addresses (`localhost`, `127.0.0.1`, `::1`, `169.254.*`, `10.*`, `192.168.*`), with an 8-second `AbortSignal.timeout(8000)`.
- **Security headers & disabled fingerprinting**: `app.disable('x-powered-by')` plus `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Cache-Control: no-store`.

---

## 4. Secrets & Repository Hygiene

- `.gitignore` excludes `.env`, `.env.local`, `.env.*.local`, build outputs, and non-codebase local files (`LWScreenShot*.png`, `prompt.txt`, `promt.txt/`).
- No API keys, tokens, or personal credentials are committed in source files. Any environment values must be configured in Vercel Project Settings (**Settings → Environment Variables**) or local `.env` files.
- **Token hygiene**: Never paste GitHub or Vercel tokens in chat, commits, or client `VITE_*` variables; revoke and rotate any token immediately if exposed.

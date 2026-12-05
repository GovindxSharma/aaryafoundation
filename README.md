# Aarya Foundation — Full-Stack NGO & Gaushala Web Platform

A full-stack **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4** web application built for **Aarya Foundation** (Shirwal, Maharashtra), supporting cow welfare (*Gauseva*), natural cow-based product showcases with direct WhatsApp ordering, UPI/bank donation workflows with payment screenshot uploads, volunteer onboarding, and Nodemailer-backed email notifications.

---

## Table of Contents

- [Tech Stack & Design Choices](#tech-stack--design-choices)
- [Folder & File Structure](#folder--file-structure)
- [Architecture & Request Flows](#architecture--request-flows)
- [Pages & Component Breakdown](#pages--component-breakdown)
- [API Routes & Email Workflow](#api-routes--email-workflow)
- [Key Engineering Decisions ("What & Why")](#key-engineering-decisions-what--why)
- [Getting Started & Scripts](#getting-started--scripts)
- [Environment Variables](#environment-variables)
- [Bugs Fixed & Security Hardening](#bugs-fixed--security-hardening)
- [Future Optimization Opportunities](#future-optimization-opportunities)
- [Interview & Resume Quick-Prep Guide](#interview--resume-quick-prep-guide)

---

## Tech Stack & Design Choices

| Layer | Technology | Version | Why It Was Chosen |
|---|---|---|---|
| **Framework** | Next.js (App Router) | `16.1.6` | File-based routing, static prerendering for content pages (`/`, `/about`, `/products`, `/careers`, `/contact`, `/donation`), and co-located serverless API routes (`/api/contact`, `/api/donation`). |
| **Language** | TypeScript (`strict: true`) | `^5` | Compile-time type safety across product data (`Product`), form events, API handlers, and Next.js config (`NextConfig`). |
| **UI Library** | React + React DOM | `19.2.3` | Server Components by default for fast static HTML; `"use client"` opted in only for interactive UI (navigation drawer, carousels, contact/donation forms). |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/postcss`) | `^4` | Utility-first styling with reusable `@apply` helpers (`.btn-primary`, `.input`, `.card`) and custom `@keyframes` (`fadeIn`, `marquee`) in `app/globals.css`. |
| **Icons** | `lucide-react` | `^0.563.0` | Crisp, tree-shakeable SVG icons across navbar, outlets, team carousel, impact cards, and WhatsApp CTAs. |
| **Email & Uploads** | `nodemailer` | `^8.0.2` | Handles Gmail SMTP notifications, user auto-replies, and binary `Buffer` payment screenshot attachments from `multipart/form-data`. |
| **Linting** | ESLint (`eslint-config-next`) | `^9` / `16.1.6` | Enforces Next.js Core Web Vitals, TypeScript rules, and React 19 hooks discipline (`react-hooks/set-state-in-effect`). |

---

## Folder & File Structure

```text
aaryafoundation/
├── next.config.ts                      # Typed NextConfig (images.unoptimized: true for static/Node portability)
├── tsconfig.json                       # Strict TypeScript configuration with @/* path alias
├── eslint.config.mjs                   # ESLint 9 flat config extending core-web-vitals & typescript
├── postcss.config.mjs                  # PostCSS plugin loading @tailwindcss/postcss (Tailwind v4)
├── package.json                        # Scripts (dev, build, start, lint) and dependencies
├── package-lock.json                   # Exact locked npm dependency tree
├── .env.example                        # Template for EMAIL_USER and EMAIL_PASS
├── .gitignore                          # Excludes node_modules/, .next/, out/, .env*, tsbuildinfo
├── README.md                           # Complete technical documentation & interview prep guide
├── public/                             # Static images served from / (logo, hero, gallery, team, products, UPI QR)
└── app/
    ├── layout.tsx                      # Root HTML layout wrapping all pages with persistent Navbar & Footer
    ├── globals.css                     # Tailwind v4 import, reusable component classes, fadeIn & marquee animations
    ├── icon.svg                        # App favicon
    ├── page.tsx                        # Home page composing Hero, SevaSection, Gallery, Story, ProductPreview, PartnerBrands, TeamSection, TestimonialImpact
    ├── about/page.tsx                  # Foundation story & alternating profiles of key trustees/strategists
    ├── products/page.tsx               # Full natural cow-based product catalog + WhatsApp pre-filled enquiry CTAs + OutletStores
    ├── careers/page.tsx                # Volunteer/Seva onboarding page with WhatsApp integration
    ├── contact/page.tsx                # Contact info, WhatsApp CTA, embedded Google Map, and /api/contact form
    ├── donation/page.tsx               # Quick donation buttons, Gau Gullak initiative, Bank/UPI QR details, and /api/donation screenshot upload form
    ├── data/
    │   └── products.ts                 # Typed Product interface & catalog array (8 products)
    ├── lib/
    │   └── mailer.ts                   # Shared Gmail Nodemailer transporter, HTML escaping, and email validation helpers
    ├── api/
    │   ├── contact/route.ts            # POST /api/contact -> admin email + user auto-reply
    │   └── donation/route.ts           # POST /api/donation -> multipart FormData parsing + payment screenshot attachment email
    └── components/
        ├── Navbar.tsx                  # Sticky header, active pathname highlight, mobile slide-in drawer with Escape dismissal
        ├── Hero.tsx                    # Full-viewport hero banner with overlay & Donate / Story CTAs
        ├── SevaSection.tsx             # Hindi cultural & Bhagavad Gita teachings on Gauseva
        ├── Gallery.tsx                 # Responsive 3-column Gaushala photo grid
        ├── Story.tsx                   # Split-layout founder journey preview
        ├── ProductPreview.tsx          # Home page 3-product preview slicing data/products.ts
        ├── PartnerBrands.tsx           # Seamless CSS infinite marquee of partner brand logos
        ├── TeamSection.tsx             # Responsive multi-card Core Team carousel (1/2/4 cards by viewport)
        ├── TestimonialImpact.tsx       # Matched-height grid pairing donation impact tiers with auto-rotating Hindi/English testimonials
        ├── Outlet.tsx                  # Physical outlet store directory (Mulund Mumbai & Shirwal)
        └── Footer.tsx                  # 4-column footer with quick links, address, dynamic year copyright & Donate CTA
```

---

## Architecture & Request Flows

### Application & Route Architecture

```mermaid
flowchart TD
    Layout["app/layout.tsx (RootLayout: Navbar + children + Footer)"] --> Home["/ (app/page.tsx - Static)"]
    Layout --> About["/about (app/about/page.tsx - Static)"]
    Layout --> Products["/products (app/products/page.tsx - Static)"]
    Layout --> Careers["/careers (app/careers/page.tsx - Static)"]
    Layout --> Contact["/contact (app/contact/page.tsx - Client Form)"]
    Layout --> Donation["/donation (app/donation/page.tsx - Client Form + Upload)"]

    Products --> Data["app/data/products.ts"]
    Home --> ProductPreview["ProductPreview (slices top 3)"]
    ProductPreview --> Data

    Contact -->|"POST JSON"| ApiContact["/api/contact/route.ts (Dynamic)"]
    Donation -->|"POST multipart/form-data"| ApiDonation["/api/donation/route.ts (Dynamic)"]

    ApiContact --> Mailer["app/lib/mailer.ts (Nodemailer + escapeHtml)"]
    ApiDonation --> Mailer
    Mailer -->|"Gmail SMTP"| Inbox["aaryagaushala@gmail.com + Auto-reply"]
```

### Form & Upload Sequences

```mermaid
sequenceDiagram
    participant User
    participant ContactUI as /contact (Client)
    participant DonationUI as /donation (Client)
    participant API as /api/contact & /api/donation
    participant Mailer as lib/mailer.ts (Nodemailer)
    participant Gmail as Gmail SMTP

    User->>ContactUI: Submit name, email, phone, message
    ContactUI->>API: POST /api/contact (JSON)
    API->>Mailer: Validate, escapeHtml, getMailTransporter()
    Mailer->>Gmail: Send admin email + user auto-reply
    API-->>ContactUI: 200 { success: true }

    User->>DonationUI: Select quick amount, fill details & upload UPI screenshot
    DonationUI->>API: POST /api/donation (multipart/form-data)
    API->>Mailer: Validate File (<=5MB), convert arrayBuffer() to Buffer
    Mailer->>Gmail: Send admin email with screenshot attachment
    API-->>DonationUI: 200 { success: true }
```

---

## Pages & Component Breakdown

- **Home (`app/page.tsx`):** Server Component assembling 9 sections cleanly (`Hero` → `SevaSection` → `Gallery` → `Story` → `ProductPreview` → `PartnerBrands` → `TeamSection` → `TestimonialImpact` → Final CTA).
- **About (`app/about/page.tsx`):** Showcases the foundation's mission and alternating biography sections for Prasad Govind Purohit, Seema Prasad Purohit, and Gaupalak Niraj Kantilal Purohit.
- **Products (`app/products/page.tsx`) & `app/data/products.ts`:** Centralized typed product catalog (`Product[]` with 8 cow-based items like Pure A2 Ghee, Gomay Dhoop Tikki, Gobar Diya, Shatdhaut Ghrit Cream). `ProductPreview` renders the first 3 items (`slice(0, 3)`) on Home, while `/products` renders the full grid with pre-filled WhatsApp enquiry URLs (`encodeURIComponent`) and `OutletStores`.
- **Donation (`app/donation/page.tsx`):**
  - Interactive quick-select amount pills (`₹101`, `₹251`, `₹501`, `₹1001`, `₹2100`) bound to the form amount input.
  - Bilingual Hindi/English **Gau Gullak** initiative explainer, Union Bank transfer details, UPI QR code (`/upi.jpeg`), and custom drag-style file upload submitting `FormData` to `/api/donation`.
- **Contact (`app/contact/page.tsx`):** Displays Shirwal address, phone, email, WhatsApp instant chat button, visiting hours, embedded Google Maps `<iframe>`, and form connected to `/api/contact`.
- **Careers (`app/careers/page.tsx`):** Volunteer onboarding flow highlighting *Gaushala Seva*, *Rescue Support*, *Event Volunteer*, and *Digital Seva* with WhatsApp redirection.
- **Interactive Client Components:**
  - `Navbar.tsx`: Uses `usePathname()` for active link styling and manages mobile slide-in drawer + `Escape` dismissal.
  - `PartnerBrands.tsx`: Duplicates the 4-logo array (`3x`) with CSS `animate-marquee` (`translateX(-33.333%)`) and left/right gradient masks for a seamless infinite loop without JS timers.
  - `TeamSection.tsx`: Tracks responsive breakpoints (`1` card mobile, `2` tablet, `4` desktop) and slides horizontally via `translateX` across a duplicated array (`team.concat(team)`).
  - `TestimonialImpact.tsx`: Auto-rotates bilingual Hindi/English testimonials every `4000ms` with dot controls alongside matched-height impact cards.

---

## API Routes & Email Workflow

### 1. `POST /api/contact` (`app/api/contact/route.ts`)
- **Input:** JSON `{ name, email, phone, message }`
- **Validation:** Ensures all 4 fields are non-empty strings and `email` passes format validation (`400` if invalid).
- **Action:** Escapes all user fields via `escapeHtml()` and sends:
  1. Notification email to `aaryagaushala@gmail.com`.
  2. Confirmation auto-reply email to the visitor.
- **Responses:** `200 { success: true }`, `400` validation error, `503` missing SMTP env vars, `500` send failure.

### 2. `POST /api/donation` (`app/api/donation/route.ts`)
- **Input:** `multipart/form-data` (`name`, `email`, `phone`, `amount`, optional `address`, `screenshot` `File`).
- **Validation:** Validates required fields, email format, `screenshot instanceof File && screenshot.size > 0`, and `<= 5 MB` file size limit.
- **Action:** Converts the uploaded `File` to a Node `Buffer` (`Buffer.from(await screenshot.arrayBuffer())`) and emails `aaryagaushala@gmail.com` with the screenshot attached.

---

## Key Engineering Decisions ("What & Why")

1. **Server Components by Default, `"use client"` at Leaf Boundaries:**
   - Pages like `/`, `/about`, and `/products` remain Server Components (shipping zero client JS for static content), while only `Navbar`, `TeamSection`, `TestimonialImpact`, `PartnerBrands`, `Contact`, `Donation`, and `Careers` opt into `"use client"`.
2. **Single Source of Truth for Product Data (`app/data/products.ts`):**
   - Both `ProductPreview` (home page) and `/products` read from one typed array, preventing data drift between preview cards and the full catalog.
3. **WhatsApp Deep-Linking + Direct UPI/Bank Over Payment Gateways:**
   - Instead of integrating Razorpay/Stripe (and incurring gateway fees/KYC delays for an NGO), donations use zero-fee direct UPI QR / NEFT + proof upload, and product enquiries open pre-populated WhatsApp chats (`wa.me/...?text=...`).
4. **Shared Mailer Utility (`app/lib/mailer.ts`):**
   - Centralizes Nodemailer Gmail transport setup, environment variable checking, email validation, and HTML escaping across both `/api/contact` and `/api/donation`.
5. **CSS-Driven Infinite Marquee (`PartnerBrands.tsx`):**
   - Uses GPU-friendly CSS `@keyframes marquee` on a `3x` duplicated strip instead of `setInterval` DOM updates.

---

## Getting Started & Scripts

```bash
# 1. Install dependencies
npm install

# 2. Configure Gmail SMTP credentials
cp .env.example .env.local
# Edit .env.local with EMAIL_USER and EMAIL_PASS (Gmail App Password)

# 3. Start local dev server
npm run dev

# 4. Run ESLint
npm run lint

# 5. Type-check TypeScript
npx tsc --noEmit

# 6. Build for production
npm run build

# 7. Start production server
npm start
```

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `EMAIL_USER` | Yes (for `/api/*`) | Gmail address used by Nodemailer to send contact & donation emails. |
| `EMAIL_PASS` | Yes (for `/api/*`) | Gmail App Password (16-char credential for SMTP authentication). |

---

## Bugs Fixed & Security Hardening

Recent audit fixes verified with `eslint .`, `tsc --noEmit`, and `next build` (0 errors, 0 warnings):

1. **Fixed `next.config.ts` export & static-export conflict:** Replaced `module.exports = nextConfig` and abandoned `output: "export"` (which conflicted with dynamic `/api/contact` & `/api/donation` routes) with valid TypeScript `export default nextConfig`.
2. **Fixed ESLint `react-hooks/set-state-in-effect` error (`Navbar.tsx`):** Removed synchronous `setIsOpen(false)` inside `useEffect` and closed the mobile drawer cleanly via link `onClick` handlers + `Escape` key support.
3. **Fixed broken HTML/XSS injection & crash risks in API routes (`lib/mailer.ts`, `api/contact`, `api/donation`):** Added `escapeHtml()`, email/field validation, `5 MB` file-size & empty-file guards (preventing `screenshot.arrayBuffer()` crashes), `EMAIL_USER`/`EMAIL_PASS` checks (`503`), and proper `400`/`500` HTTP status codes.
4. **Wired up Quick Donation Amount buttons & fixed hidden `required` input (`donation/page.tsx`):** Clicking preset amounts (`₹101`–`₹2100`) now highlights the active button and fills the amount input; replaced `required` on the hidden `<input type="file">` (which triggers non-focusable form errors) with explicit client validation and visible error alerts.
5. **Fixed alternating grid order (`about/page.tsx`) & missing CSS animation (`globals.css`):** Replaced `md:flex-row-reverse` (no-op on CSS Grid) with `md:order-1` / `md:order-2`, and defined the missing `@keyframes fadeIn` / `.animate-fadeIn` used by `Hero.tsx` and `app/page.tsx`.
6. **Added error feedback, headers & accessibility (`contact/page.tsx`, `careers/page.tsx`, `TeamSection.tsx`, `TestimonialImpact.tsx`, `Hero.tsx`):** Added `Content-Type: application/json`, visible API/network error alerts, `iframe` `title`, `noopener,noreferrer` on external tabs, and `type="button"` / `aria-label` on interactive controls.

---

## Future Optimization Opportunities

- **Image Compression & Cleanup:** Large PNG assets in `public/` (such as `herotest.png`, `about.png`, `main.png`) and unused Next.js template SVGs (`next.svg`, `vercel.svg`, `window.svg`) can be compressed to WebP or pruned, allowing removal of `images: { unoptimized: true }` when hosted on Vercel/Node with image optimization.
- **Rate Limiting / Spam Protection on `/api/*`:** Add honeypot fields, CAPTCHA, or IP rate limiting on `/api/contact` and `/api/donation` to protect Gmail SMTP daily send limits.
- **Payment Gateway Upgrade:** Optionally integrate Razorpay Donation links/webhooks alongside manual UPI QR for automated 80G tax receipts.

---

## Interview & Resume Quick-Prep Guide

### 30-Second Project Pitch
> "I collaborated in a team workflow (Git PRs and branch reviews) to build the full-stack web platform for **Aarya Foundation**, an NGO and Gaushala in Maharashtra, using **Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and Nodemailer**. We balanced static Server Component rendering for fast page loads across 6 routes with dynamic API route handlers (`/api/contact` and `/api/donation`) supporting multipart payment-screenshot uploads, automated bilingual donor engagement, and WhatsApp product enquiries."

### Expected Interview Questions & Strong Answers

1. **Why Next.js App Router instead of a plain React SPA?**
   - An NGO needs strong SEO and fast initial load for pages like `/about`, `/products`, and `/donation`, plus server-side SMTP email handling (`/api/contact`, `/api/donation`) without deploying a separate Express server. App Router gives us static Server Components for content and co-located Node API routes in one TypeScript codebase.
2. **How did you handle file uploads on the Donation page without cloud storage (S3/Cloudinary)?**
   - The client submits `multipart/form-data` (`FormData`) to `POST /api/donation`. On the server, we validate the uploaded `File` instance and `5 MB` size cap, convert it via `Buffer.from(await screenshot.arrayBuffer())`, and stream it directly as a Nodemailer email attachment—eliminating S3 storage costs and cleanup jobs.
3. **Why did `output: "export"` cause an issue in `next.config.ts`?**
   - `output: "export"` forces Next.js into pure static HTML generation (`out/`), which cannot execute `POST` Route Handlers with Node.js libraries like `nodemailer`. Aligning `next.config.ts` as a proper TypeScript default export without `output: "export"` keeps pages statically prerendered while enabling dynamic `/api/*` endpoints.
4. **How did you fix the `react-hooks/set-state-in-effect` ESLint error in `Navbar.tsx`?**
   - Resetting `setIsOpen(false)` inside a `useEffect([pathname])` causes an unnecessary cascading re-render after navigation. Moving drawer dismissal directly into the `<Link onClick={() => setIsOpen(false)}>` handler (plus an `Escape` key listener) eliminates the extra render cycle and satisfies React 19's strict effect rules.
5. **What security risks exist in custom email API routes, and how did you mitigate them?**
   - Unescaped user strings injected into HTML email templates create HTML injection/XSS risks in mail clients, and missing file/size checks can crash `arrayBuffer()` or exhaust memory. I added `escapeHtml()`, strict field/email validation, a `5 MB` file limit, and proper `400`/`503`/`500` error responses.

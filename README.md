# Aarya Foundation — Static Next.js NGO & Gaushala Web Platform

A **statically exported Next.js 16 (App Router) + TypeScript + Tailwind CSS v4** web application built for **Aarya Foundation** (Shirwal, Maharashtra), supporting cow welfare (*Gauseva*), natural cow-based product showcases with direct WhatsApp ordering, UPI/bank donation workflows, volunteer onboarding, and zero-backend static hosting on **Render Static Site** (`out/`).

---

## Table of Contents

- [Tech Stack & Design Choices](#tech-stack--design-choices)
- [Folder & File Structure](#folder--file-structure)
- [Architecture & User Flows](#architecture--user-flows)
- [Pages & Component Breakdown](#pages--component-breakdown)
- [Key Engineering Decisions ("What & Why")](#key-engineering-decisions-what--why)
- [Getting Started, Build & Render Static Deployment](#getting-started-build--render-static-deployment)
- [Bugs Fixed & Static-Export Hardening](#bugs-fixed--static-export-hardening)
- [Future Optimization Opportunities](#future-optimization-opportunities)
- [Interview & Resume Quick-Prep Guide](#interview--resume-quick-prep-guide)

---

## Tech Stack & Design Choices

| Layer | Technology | Version | Why It Was Chosen |
|---|---|---|---|
| **Framework** | Next.js (App Router, `output: "export"`) | `16.1.6` | File-based routing, React Server Components compiled at build time into pure static HTML/JS/CSS (`out/`) with zero runtime server cost. |
| **Language** | TypeScript (`strict: true`) | `^5` | Compile-time type safety across product data (`Product`), form events, components, and typed `NextConfig`. |
| **UI Library** | React + React DOM | `19.2.3` | Static HTML generation by default; `"use client"` opted in only for interactive controls (mobile nav drawer, carousels, contact/donation forms). |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/postcss`) | `^4` | Utility-first styling with reusable `@apply` helpers (`.btn-primary`, `.input`, `.card`) and custom `@keyframes` (`fadeIn`, `marquee`) in `app/globals.css`. |
| **Icons** | `lucide-react` | `^0.563.0` | Crisp, tree-shakeable SVG icons across navbar, outlets, team carousel, impact cards, and WhatsApp CTAs. |
| **Enquiry & Donation Flow** | Pre-filled WhatsApp Deep Links (`wa.me`) | — | Enables direct contact queries, product orders, volunteer inquiries, and donation confirmations without requiring a Node.js backend or SMTP server on static hosting. |
| **Linting** | ESLint (`eslint-config-next`) | `^9` / `16.1.6` | Enforces Next.js Core Web Vitals, TypeScript rules, and React 19 hooks discipline (`react-hooks/set-state-in-effect`). |
| **Hosting** | Render Static Site (`Publish directory: out`) | — | Serves pre-rendered HTML/CSS/JS globally with zero cold starts and zero server maintenance. |

---

## Folder & File Structure

```text
aaryafoundation/
├── next.config.ts                      # Typed NextConfig with output: "export" and images.unoptimized: true
├── tsconfig.json                       # Strict TypeScript configuration with @/* path alias
├── eslint.config.mjs                   # ESLint 9 flat config extending core-web-vitals & typescript
├── postcss.config.mjs                  # PostCSS plugin loading @tailwindcss/postcss (Tailwind v4)
├── package.json                        # Scripts (dev, build, start, lint) and dependencies
├── package-lock.json                   # Exact locked npm dependency tree
├── .gitignore                          # Excludes node_modules/, .next/, out/, .env*, tsbuildinfo
├── README.md                           # Complete static-site documentation & interview prep guide
├── public/                             # Static images served from / (logo, hero, gallery, team, products, UPI QR)
└── app/
    ├── layout.tsx                      # Root HTML layout wrapping all pages with persistent Navbar & Footer
    ├── globals.css                     # Tailwind v4 import, reusable component classes, fadeIn & marquee animations
    ├── icon.svg                        # App favicon
    ├── page.tsx                        # Home page composing Hero, SevaSection, Gallery, Story, ProductPreview, PartnerBrands, TeamSection, TestimonialImpact
    ├── about/page.tsx                  # Foundation story & alternating profiles of key trustees/strategists
    ├── products/page.tsx               # Full natural cow-based product catalog + WhatsApp pre-filled enquiry CTAs + OutletStores
    ├── careers/page.tsx                # Volunteer/Seva onboarding page with WhatsApp integration
    ├── contact/page.tsx                # Contact info, WhatsApp CTA, embedded Google Map, and WhatsApp-connected query form
    ├── donation/page.tsx               # Quick donation buttons, Gau Gullak initiative, Bank/UPI QR details, and WhatsApp donation confirmation form
    ├── data/
    │   └── products.ts                 # Typed Product interface & catalog array (8 products)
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

## Architecture & User Flows

### Static Export Route Architecture (`out/`)

```mermaid
flowchart TD
    Build["next build (output: 'export')"] --> Out["out/ Static Bundle"]
    Out --> Home["/ (index.html)"]
    Out --> About["/about (about.html)"]
    Out --> Products["/products (products.html)"]
    Out --> Careers["/careers (careers.html)"]
    Out --> Contact["/contact (contact.html)"]
    Out --> Donation["/donation (donation.html)"]

    Products --> Data["app/data/products.ts"]
    Home --> ProductPreview["ProductPreview (slices top 3)"]
    ProductPreview --> Data

    Products -->|"Pre-filled product enquiry"| WA["WhatsApp (+91 8618457301)"]
    Careers -->|"Volunteer onboarding"| WA
    Contact -->|"Formatted query message"| WA
    Donation -->|"Formatted donation + screenshot reminder"| WA
```

### Form Interaction Sequence (Zero-Backend Static Hosting)

```mermaid
sequenceDiagram
    participant User
    participant ContactUI as /contact (Client)
    participant DonationUI as /donation (Client)
    participant WhatsApp as WhatsApp (wa.me/918618457301)

    User->>ContactUI: Fill name, email, phone, message & submit
    ContactUI->>WhatsApp: Open pre-filled WhatsApp enquiry (window.open + fallback button)
    ContactUI-->>User: Render Thank-You state with direct fallback link

    User->>DonationUI: Pick quick amount, fill details & select screenshot
    DonationUI->>WhatsApp: Open pre-filled WhatsApp confirmation (reminding to attach screenshot)
    DonationUI-->>User: Render Thank-You state with "Open WhatsApp & Attach Screenshot" link
```

---

## Pages & Component Breakdown

- **Home (`app/page.tsx`):** Server Component statically compiled into `out/index.html`, assembling 9 sections cleanly (`Hero` → `SevaSection` → `Gallery` → `Story` → `ProductPreview` → `PartnerBrands` → `TeamSection` → `TestimonialImpact` → Final CTA).
- **About (`app/about/page.tsx`):** Showcases the foundation's mission and alternating biography sections for Prasad Govind Purohit, Seema Prasad Purohit, and Gaupalak Niraj Kantilal Purohit.
- **Products (`app/products/page.tsx`) & `app/data/products.ts`:** Centralized typed product catalog (`Product[]` with 8 cow-based items like Pure A2 Ghee, Gomay Dhoop Tikki, Gobar Diya, Shatdhaut Ghrit Cream). `ProductPreview` renders the first 3 items (`slice(0, 3)`) on Home, while `/products` renders the full grid with pre-filled WhatsApp enquiry URLs (`encodeURIComponent`) and `OutletStores`.
- **Donation (`app/donation/page.tsx`):**
  - Interactive quick-select amount pills (`₹101`, `₹251`, `₹501`, `₹1001`, `₹2100`) bound to the form amount input.
  - Bilingual Hindi/English **Gau Gullak** initiative explainer, Union Bank transfer details, UPI QR code (`/upi.jpeg`), and payment confirmation form with screenshot selector that composes a structured WhatsApp confirmation message (plus fallback button).
- **Contact (`app/contact/page.tsx`):** Displays Shirwal address, phone, email, WhatsApp instant chat button, visiting hours, embedded Google Maps `<iframe>`, and query form generating a pre-filled WhatsApp message.
- **Careers (`app/careers/page.tsx`):** Volunteer onboarding flow highlighting *Gaushala Seva*, *Rescue Support*, *Event Volunteer*, and *Digital Seva* with WhatsApp redirection.
- **Interactive Client Components:**
  - `Navbar.tsx`: Uses `usePathname()` for active link styling and manages mobile slide-in drawer + `Escape` dismissal.
  - `PartnerBrands.tsx`: Duplicates the 4-logo array (`3x`) with CSS `animate-marquee` (`translateX(-33.333%)`) and left/right gradient masks for a seamless infinite loop without JS timers.
  - `TeamSection.tsx`: Tracks responsive breakpoints (`1` card mobile, `2` tablet, `4` desktop) and slides horizontally via `translateX` across a duplicated array (`team.concat(team)`).
  - `TestimonialImpact.tsx`: Auto-rotates bilingual Hindi/English testimonials every `4000ms` with dot controls alongside matched-height impact cards.

---

## Key Engineering Decisions ("What & Why")

1. **Static Site Export (`output: "export"` + `images: { unoptimized: true }`):**
   - Compiling the entire Next.js App Router app to `out/` enables free/fast static CDN hosting on **Render Static Site** with zero server cold starts or runtime Node.js maintenance. `images.unoptimized: true` is required because Next.js's dynamic `/_next/image` optimization server is unavailable in pure static exports.
2. **Server Components by Default, `"use client"` at Leaf Boundaries:**
   - Content routes (`/`, `/about`, `/products`, `/careers`) stay Server Components (pre-rendered into static HTML with minimal client hydration), while only `Navbar`, `TeamSection`, `TestimonialImpact`, `PartnerBrands`, `Contact`, `Donation`, and `Careers` opt into `"use client"`.
3. **Single Source of Truth for Product Data (`app/data/products.ts`):**
   - Both `ProductPreview` (home page) and `/products` read from one typed array, preventing data drift between preview cards and the full catalog.
4. **WhatsApp Deep-Linking + Direct UPI/Bank Over Payment Gateways & Backend SMTP:**
   - Instead of maintaining a Node.js backend or paying payment gateway fees, donations use zero-fee direct UPI QR / NEFT, and product enquiries, volunteer signups, and contact forms route directly to the team's WhatsApp (`wa.me/918618457301?text=...`).
5. **CSS-Driven Infinite Marquee (`PartnerBrands.tsx`):**
   - Uses GPU-friendly CSS `@keyframes marquee` on a `3x` duplicated strip instead of `setInterval` DOM updates.

---

## Getting Started, Build & Render Static Deployment

### Local Development
```bash
# 1. Install dependencies
npm install

# 2. Start local dev server
npm run dev

# 3. Run ESLint
npm run lint

# 4. Type-check TypeScript
npx tsc --noEmit

# 5. Build static export into out/
npm run build
```

### Render Static Site Configuration
- **Service Type:** Static Site
- **Build Command:** `npm install && npm run build` (or `npm install; npm run build`)
- **Publish Directory:** `out`
- **Environment Variables:** None required.

---

## Bugs Fixed & Static-Export Hardening

Recent audit fixes verified with `eslint .`, `tsc --noEmit`, and `next build` (`9/9` static pages exported into `out/` with 0 errors and 0 warnings):

1. **Fixed broken `next.config.ts` static export (`output: "export"`):** Previously `next.config.ts` used CommonJS `module.exports = nextConfig` alongside leftover `/api/*` dynamic routes, causing `next build` to emit `.next/` dynamic server routes instead of `out/` (failing Render Static Site deploys with `Publish directory out does not exist!`). Fixed `next.config.ts` to valid TypeScript `export default nextConfig` with `output: "export"`, removed `/api/*` server routes, and connected Contact/Donation forms to pre-filled WhatsApp workflows so `next build` cleanly generates `out/`.
2. **Fixed ESLint `react-hooks/set-state-in-effect` error (`Navbar.tsx`):** Removed synchronous `setIsOpen(false)` inside `useEffect` and closed the mobile drawer cleanly via link `onClick` handlers + `Escape` key support.
3. **Wired up Quick Donation Amount buttons & fixed hidden `required` input (`donation/page.tsx`):** Clicking preset amounts (`₹101`–`₹2100`) now highlights the active button and fills the amount input; replaced `required` on the hidden `<input type="file">` (which triggers non-focusable form control browser errors) with explicit validation and visible error alerts.
4. **Fixed alternating grid order (`about/page.tsx`) & missing CSS animation (`globals.css`):** Replaced `md:flex-row-reverse` (no-op on CSS Grid) with `md:order-1` / `md:order-2`, and defined the missing `@keyframes fadeIn` / `.animate-fadeIn` used by `Hero.tsx` and `app/page.tsx`.
5. **Added form validation, fallback links & accessibility (`contact/page.tsx`, `careers/page.tsx`, `TeamSection.tsx`, `TestimonialImpact.tsx`, `Hero.tsx`):** Added visible validation alerts, Thank-You fallback WhatsApp links (in case popup blockers block `window.open`), `iframe` `title`, `noopener,noreferrer` on external tabs, and `type="button"` / `aria-label` on interactive controls.

---

## Future Optimization Opportunities

- **Image Compression & Cleanup:** Large PNG assets in `public/` (such as `herotest.png`, `about.png`, `main.png`) and unused Next.js template SVGs (`next.svg`, `vercel.svg`, `window.svg`) can be compressed to WebP or pruned to speed up static page loads.
- **Remove Unused `nodemailer` Dependency:** `package.json` still includes `nodemailer` and `@types/nodemailer` from the earlier server-route attempt; removing them will shrink `npm install` time on Render.
- **Optional Serverless Forms:** If automated email submissions without opening WhatsApp are desired later while staying on Render Static Site, forms can point directly to Formspree or Web3Forms.

---

## Interview & Resume Quick-Prep Guide

### 30-Second Project Pitch
> "I collaborated in a GitHub PR workflow to build the **Aarya Foundation** web platform using **Next.js 16 (App Router), TypeScript, and Tailwind CSS v4**, compiled with `output: 'export'` as a fast static site hosted on Render (`out/`). We paired pre-rendered React Server Components across 6 routes with interactive client carousels, a bilingual donor experience, centralized typed product data (`products.ts`), and zero-backend WhatsApp deep-linking for product orders, volunteer onboarding, and donation confirmations."

### Expected Interview Questions & Strong Answers

1. **Why use Next.js `output: "export"` instead of a Node.js server?**
   - An NGO showcase site benefits from static pre-rendered HTML for fast loading, high reliability, and free CDN hosting on Render Static Site with zero cold starts. Using Next.js App Router with `output: "export"` gives us TypeScript, file-based routing, and Server Component build-time compilation while outputting pure static files (`out/`).
2. **Why is `images: { unoptimized: true }` required in `next.config.ts`?**
   - Next.js's default `<Image>` optimization relies on a runtime server endpoint (`/_next/image`) to resize images on demand. In a pure static export (`output: "export"`), there is no Node.js image server, so `unoptimized: true` instructs Next.js to serve `public/` assets directly.
3. **Why did `next.config.ts` previously fail to generate `out/` on Render?**
   - Two reasons: `next.config.ts` used CommonJS `module.exports = nextConfig` instead of TypeScript `export default nextConfig`, and `app/api/*` dynamic `POST` route handlers are incompatible with Next.js static exports. Migrating the forms to WhatsApp deep links and fixing `export default nextConfig` restored clean `out/` generation.
4. **How did you fix the `react-hooks/set-state-in-effect` ESLint error in `Navbar.tsx`?**
   - Resetting `setIsOpen(false)` inside a `useEffect([pathname])` causes an unnecessary cascading re-render after navigation. Moving drawer dismissal directly into `<Link onClick={() => setIsOpen(false)}>` (plus an `Escape` key listener) eliminates the extra render cycle and satisfies React 19's strict effect rules.
5. **Why keep `products.ts` separate from page components?**
   - Single source of truth: `ProductPreview` slices the first 3 items (`products.slice(0, 3)`) on the home page while `/products` renders the full typed `Product[]` catalog, eliminating duplicated product arrays.

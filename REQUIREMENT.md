# REQUIREMENT SPECIFICATION
## SmartOSC x Zoholics Vietnam 2026 Website

---

## 1. Document Purpose

This document captures the **functional**, **non-functional**, **content**, and **acceptance** requirements for the Zoholics Vietnam 2026 website. It is the contractual reference for design, development, testing, and sign-off. Companion document: [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md).

> **Scope note (Phase 1):** This is a **frontend-only** build. There is no custom backend, database, CMS, or payment gateway. All form submissions (registration, contact, demo request) are handled by **Google Forms**, with responses stored in a Google Sheet owned by SmartOSC.

---

## 2. Site Map & Page Requirements

### 2.1 Homepage
**Goal:** First impression + conversion funnel entry.

| # | Requirement |
|---|-------------|
| FR-HP-01 | Hero section with event title, date (24 Apr 2026), venue, primary CTA "Register Now" |
| FR-HP-02 | Live countdown timer to event start |
| FR-HP-03 | SmartOSC introduction block (≤ 3 sentences + logo) |
| FR-HP-04 | Event highlights (3–6 cards) |
| FR-HP-05 | Previous-year teaser/recap video (optional, embedded) |
| FR-HP-06 | Partner & sponsor logo strip |
| FR-HP-07 | Newsletter signup |

### 2.2 About SmartOSC
**Goal:** Credibility.

- Company introduction
- Official Zoho partner status and partnership history
- Key metrics (years, clients, implementations)
- Successful Zoho project showcase
- Expert team introduction
- Certifications & awards
- Customer testimonials (min 3)
- Core values, vision, mission

### 2.3 Zoho Products
**Goal:** Educate visitors on the full Zoho ecosystem.

**Taxonomy (6 categories):**

| Category | Products |
|----------|----------|
| Sales & Marketing | CRM, SalesIQ, Campaigns, Social, Marketing Automation |
| Finance & Operations | Books, Invoice, Expense, Inventory |
| Human Resources | People, Recruit, Payroll |
| Collaboration | Cliq, Meeting, WorkDrive, Mail |
| Customer Support | Desk, Assist |
| Business Intelligence | Analytics, Creator |

**Per-product card must include:**
- Product name + logo
- 2–3 line description
- Key features (bullet list)
- Use cases / applications
- Demo video or screenshot
- Link to product detail
- Pricing (when applicable)

**Catalog features (client-side only):**
- Filter by industry
- Filter by company size
- Product search
- Product comparison (side-by-side, ≥ 2 items)
- "Request demo" CTA — opens the embedded Google Form (pre-filled with product name where possible)

### 2.4 Event Agenda
**Goal:** Provide a clear, interactive schedule.

- Timeline view (08:30 check-in through closing)
- Speaker list with bio + photo
- Session details, tracks, workshops, breakouts
- Networking breaks, lunch, exhibition hall
- **Interactions:** filter by track, add-to-calendar (iCal/Google), favorite sessions, download PDF agenda

### 2.5 Registration
**Goal:** Convert visitors into attendees.

**Ticket tiers (display only — payment handled offline after form submission):**
| Tier | Price |
|------|-------|
| Standard Pass | USD 295 |
| VIP Pass | USD 495 |
| Group Pass (5+) | TBD |
| Student / Startup Pass | TBD |

**Registration flow:**
1. Visitor selects a ticket tier on the website.
2. Clicks **Register** → embedded Google Form opens (inline `<iframe>` or new tab).
3. Form fields: full name, email, phone, company, job title, industry, ticket tier, product interests, dietary requirements, special accommodations, how they heard about the event.
4. Submission lands in the Google Sheet; Google Forms sends the attendee an automatic email confirmation.
5. SmartOSC team reviews submissions daily and follows up manually for payment instructions (bank transfer / invoice).

**Static page content (no backend logic):**
- Early-bird dates and discount stated as copy (not enforced programmatically)
- Group registration instructions (single form submission per group, contact info for coordinator)
- Cancellation / refund policy displayed near the Register CTA
- Clear note that payment is arranged via email after registration — not collected online

### 2.6 Practical Information
- Venue: embedded Google Map, directions, parking, public transport
- Recommended hotels with special rates + booking links
- FAQ (dress code, what to bring, networking tips)
- Contact: hotline, email, chat support

### 2.7 Gallery / Media
- Previous-year event photos
- Video highlights
- Press releases & media coverage
- Live social feed (hashtag `#ZoholicsVietnam2026`)

### 2.8 Blog / Resources
- Zoho product articles
- Case studies & customer success stories
- Industry insights
- Event updates
- Tips & tricks
- SEO-optimized article pages with structured data

---

## 3. Functional Requirements

### 3.1 Core Features (MUST)
| ID | Requirement |
|----|-------------|
| FR-01 | Responsive layout: mobile, tablet, desktop |
| FR-02 | Bilingual content: Vietnamese + English, per-page toggle, persisted in URL |
| FR-03 | SEO: meta tags, OG tags, sitemap.xml, robots.txt, canonical URLs, structured data |
| FR-04 | SSL/HTTPS on all pages (provided by static host) |
| FR-05 | Analytics: Google Analytics 4 + Facebook Pixel |
| FR-06 | Registration handled by an embedded Google Form — no custom form backend |
| FR-07 | Contact / demo-request handled by Google Form(s) — may be the same or separate forms |
| FR-08 | Social sharing (OG + Twitter cards) on every shareable page |
| FR-09 | Outbound link from each "Register" / "Contact" / "Request demo" CTA to the correct Google Form, with URL params pre-filled where meaningful |
| FR-10 | All page content maintained in the Git repo (Markdown / JSON / content files). No CMS. |
| FR-11 | 404 error page, branded |
| FR-12 | Cookie consent banner (GDPR/PDPA compliant) |

### 3.2 Integrations
| System | Purpose |
|--------|---------|
| **Google Forms** | Registration, contact, and demo-request submissions (primary form backend) |
| **Google Sheets** | Response storage; SmartOSC reviews and exports manually |
| Google Maps (embed) | Venue map on Practical Information page |
| Google Analytics 4 | Traffic + conversion tracking |
| Facebook Pixel | Ad attribution |
| Social embeds (FB, LinkedIn, IG, YT) | Share buttons, optional feed embeds |

**Explicitly out:** custom API, database, payment gateway, Zoho CRM/Campaigns/Forms direct integration. (A future phase may automate the Google Sheet → Zoho CRM handoff via Zoho Flow or Zapier.)

### 3.3 Nice-to-Have (Phase 2 candidates)
- Automated Google Sheet → Zoho CRM sync (Zoho Flow / Zapier)
- Online payment gateway (Stripe / PayPal / local VN banks)
- Headless CMS so non-technical editors can update copy without code changes
- Live chat support
- Virtual venue tour
- Attendee networking (pre-event meetup)
- Mobile app companion
- Gamification (points, leaderboard)
- Live streaming
- On-demand post-event content portal
- AI chatbot for FAQ

---

## 4. Non-Functional Requirements

### 4.1 Performance
| Metric | Target |
|--------|--------|
| Page load time (first contentful paint) | < 3 s on 4G |
| Largest contentful paint | < 2.5 s |
| Cumulative layout shift | < 0.1 |
| Mobile PageSpeed Insights score | ≥ 85 |
| Lighthouse SEO score | ≥ 90 |

**Implementation:** image optimization (WebP/AVIF), lazy loading, CDN, HTTP caching, code splitting.

### 4.2 Security
- HTTPS everywhere, HSTS enabled (provided by static host)
- No user data stored by the website itself — all PII lives in Google Forms / Sheets under SmartOSC's Google account
- GDPR / PDPA compliance — clear privacy policy explaining that submissions are processed by Google, data processing disclosures, and a documented right-to-erasure workflow (manual deletion from the response sheet)
- Anti-bot protection on forms (Google Forms built-in reCAPTCHA + honeypot on any non-Google CTAs)
- No API keys or credentials in client-side code; any third-party embed IDs (Maps, Analytics) are non-sensitive public keys
- Google Sheet access restricted to named SmartOSC accounts; no public link sharing

### 4.3 Accessibility
- WCAG 2.1 **Level AA** compliance
- Alt text for all meaningful images
- Full keyboard navigation
- Screen-reader tested (NVDA + VoiceOver)
- Color contrast ratio ≥ 4.5:1 for body text, 3:1 for large text
- Focus indicators visible on all interactive elements

### 4.4 Browser Support
- Chrome, Edge, Firefox, Safari — latest 2 major versions
- iOS Safari and Android Chrome — latest 2 major versions
- Graceful degradation for older browsers (no hard errors)

### 4.5 SEO
- Clean URL structure
- XML sitemap auto-generated
- Robots.txt
- Schema.org markup (Event, Organization, Product, Article)
- Canonical tags
- Hreflang for vi/en variants

### 4.6 Scalability
- Must sustain **10× average traffic** during pre-event marketing peaks without degradation
- Achieved automatically via static hosting + CDN (Vercel / Netlify / Cloudflare Pages)
- Form throughput limited only by Google Forms quotas (effectively non-binding at expected volume)

---

## 5. Technology Stack (Proposed)

| Layer | Choice |
|-------|--------|
| Frontend | Next.js (React) with static export — preferred — or Vite + React / Vue |
| Styling | Tailwind CSS (or equivalent utility framework) |
| Content | Markdown / JSON / TypeScript files in the repo (vi + en pairs) |
| Forms | Google Forms (embedded via `<iframe>` or linked with pre-filled URLs) |
| Hosting | Vercel, Netlify, or Cloudflare Pages (static + CDN + HTTPS out of the box) |
| CI/CD | GitHub Actions — build and deploy on push to `main` |
| Monitoring | Host-provided analytics + Google Analytics 4; simple uptime check (UptimeRobot or equivalent) |

**Explicitly not in the stack:** backend runtime, database, CMS, payment SDK.

**Final stack to be confirmed in Phase 1 kickoff.**

---

## 6. Design Requirements

### 6.1 Visual Identity
- **Primary:** Zoho brand red `#E42527`
- **Secondary:** SmartOSC brand palette
- **Accent:** CTA colors (high contrast)
- **Neutrals:** backgrounds, body text

### 6.2 Typography
- Modern, legible sans-serif
- Headings: bold, eye-catching
- Body: professional, high legibility at 16px base

### 6.3 Imagery
- Professional event photography (high-res)
- Product screenshots (authentic, current versions)
- Custom infographics for stats
- Consistent icon set

### 6.4 UX Patterns
- Sticky header with primary nav
- Breadcrumbs on content pages
- Footer with quick links, legal, social
- Smooth scroll behavior
- Purposeful hover and micro-interactions
- Skeleton loaders on async content
- Inline validation + clear error messages

---

## 7. Content Requirements

### 7.1 Copy
- **Tone:** professional, friendly, inspiring
- **Languages:** Vietnamese + English (parity required)
- **SEO:** keyword-researched headings and meta descriptions
- **CTAs:** action-oriented, benefit-led

### 7.2 Assets to be Supplied by Client
- SmartOSC logo (vector)
- Zoho logo (vector, with usage rights)
- Event key visual
- Product images / screenshots
- Team photos
- Speaker photos + bios
- Venue photos
- Video content (recap, testimonials)

### 7.3 Copy Deliverables
- Company description
- Product descriptions (all Zoho products in scope)
- Event information
- Speaker biographies
- Full agenda detail
- FAQ content
- Legal pages (Privacy Policy, Terms of Use, Cookie Policy)
- Email templates (confirmation, reminders, post-event)

---

## 8. Deliverables

### 8.1 Design
- [ ] Sitemap
- [ ] Wireframes — all pages
- [ ] High-fidelity mockups
- [ ] Style guide + design system
- [ ] Asset library

### 8.2 Development
- [ ] Fully functional static website
- [ ] Google Forms configured (Registration, Contact, Demo Request) with response Sheet(s)
- [ ] Source code in client-owned Git repo
- [ ] Deployment pipeline (push to `main` → production)

### 8.3 Documentation
- [ ] Technical architecture document (short — it's a static site)
- [ ] Content editing guide ("how to update text and images in the repo")
- [ ] Google Forms & Sheets operating guide (who owns the sheet, how to review submissions, how to export)
- [ ] Deployment guide

### 8.4 Testing Artifacts
- [ ] QA test plan + results
- [ ] Performance report (Lighthouse)
- [ ] Accessibility audit report
- [ ] UAT sign-off

### 8.5 Training & Support
- [ ] Handover session covering content edits + Google Forms workflow (recorded)
- [ ] Written content editing guide
- [ ] 30-day post-launch hypercare

---

## 9. Acceptance Criteria

The website is considered **accepted** when **all** of the following are true:

1. All FR-* and page-level requirements are implemented and demoed.
2. Performance targets in §4.1 are met on staging (verified via Lighthouse).
3. WCAG 2.1 AA audit passes with no Level A or AA blockers.
4. A test registration submitted from the live site reaches the designated Google Sheet within seconds, and the submitter receives Google Forms' confirmation email.
5. Content in **both** Vietnamese and English is published for every page.
6. All deliverables in §8 are handed over.
7. UAT is signed off by the Project Sponsor.

---

## 10. Change Management

Any change to this document after sign-off follows the **Change Request** process:

1. Written CR describing change, impact, cost, timeline.
2. Review by PM + Technical Lead.
3. Sponsor approval before implementation.
4. Document version incremented and stakeholders notified.

---

## 11. Approval

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Project Sponsor | | | |
| Project Manager | | | |
| Technical Lead | | | |
| Design Lead | | | |

---

**Document Version:** 1.0
**Last Updated:** 2026-04-23
**Status:** Draft — Pending Approval
**Related:** [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md) · [Source brief](yeu_cau_du_an_website_zoholics.md)

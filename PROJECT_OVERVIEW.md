# PROJECT OVERVIEW
## SmartOSC x Zoholics Vietnam 2026 Website

---

## 1. Project Identity

| Field | Detail |
|-------|--------|
| **Project Name** | Website giới thiệu SmartOSC và Sự kiện Zoholics Vietnam 2026 |
| **Client** | SmartOSC — Official Zoho Partner |
| **Audience** | Zoho users, business leaders, IT professionals, partners |
| **Document Version** | 1.0 |
| **Last Updated** | 2026-04-23 |
| **Status** | Draft — Pending Approval |

---

## 2. Business Context

SmartOSC, as an official Zoho partner, is commissioning a dedicated website to:

1. **Position SmartOSC** as the authoritative Zoho implementation partner in Vietnam.
2. **Promote the Zoho product ecosystem** across Sales, Finance, HR, Collaboration, Support, and BI.
3. **Drive attendance** to Zoholics Vietnam 2026 — the annual Zoho user conference.
4. **Capture qualified leads** for SmartOSC's consulting and implementation services.

The website is both a **marketing asset** (brand + event promotion) and a **conversion funnel** (registration + lead capture into Zoho CRM).

---

## 3. The Event — Zoholics Vietnam 2026

| Attribute | Value |
|-----------|-------|
| **Date** | 24 April 2026 |
| **Hours** | 09:00 — 18:00 (ICT) |
| **Venue** | Pan Pacific Hanoi, Vietnam |
| **Format** | In-person annual user conference |
| **Program** | Keynotes, product updates, workshops, breakout tracks, networking |

**Target attendees:** existing Zoho users, businesses evaluating management solutions, executives, IT specialists, and channel partners.

---

## 4. Scope at a Glance

### In Scope
- Public-facing marketing website (8 primary sections — see REQUIREMENT.md §2)
- Static/JAMstack frontend only — **no custom backend, no database**
- Form submissions (registration, contact, demo requests) routed to **Google Forms**
- Bilingual content (Vietnamese / English), managed via in-repo content files
- Responsive design (mobile-first), SEO, analytics

### Out of Scope (Phase 1)
- Custom backend / API server
- Database
- Online payment processing (ticket payment handled offline or via Google Form follow-up)
- Headless CMS / admin panel
- Direct Zoho CRM / Zoho Campaigns integration (may be wired later via Google Forms → Zoho Flow)
- Native mobile app
- Post-event on-demand video portal
- Gamification / leaderboard
- Live streaming infrastructure
- AI chatbot (listed as nice-to-have)

---

## 5. High-Level Architecture

**Frontend-only, serverless.** All dynamic behavior (registration, contact, demo requests) is handled by embedding or posting to **Google Forms**. Responses land in a Google Sheet that SmartOSC owns and reviews manually.

```
┌──────────────────────────────────────────────────────────┐
│                     Visitor Browser                       │
│                (Desktop / Tablet / Mobile)                │
└───────────────────────────┬──────────────────────────────┘
                            │  HTTPS + CDN
                            ▼
┌──────────────────────────────────────────────────────────┐
│          Static Frontend (Next.js SSG / Vite / Vue)       │
│  Pages · i18n (vi/en) · Analytics · Content in repo       │
└──────────┬───────────────────────────────┬───────────────┘
           │                               │
           ▼                               ▼
┌────────────────────┐            ┌─────────────────────────┐
│   Static Hosting   │            │    Google Forms         │
│  (Vercel / Netlify │            │  (embed or redirect)    │
│   / S3+CloudFront) │            └──────────┬──────────────┘
└────────────────────┘                       │
                                             ▼
                                  ┌─────────────────────────┐
                                  │    Google Sheets        │
                                  │  (response repository)  │
                                  └─────────────────────────┘
```

**Why this shape:**
- Zero server to operate → lower cost, minimal attack surface.
- Static hosting scales trivially for pre-event traffic spikes.
- SmartOSC team can review and export submissions from Google Sheets without engineering support.

---

## 6. Delivery Timeline

| Phase | Duration | Key Outcomes |
|-------|----------|--------------|
| **1. Planning & Design** | Week 1 | Sitemap, wireframes, high-fidelity mockups, content outline |
| **2. Development** | Weeks 2–4 | Frontend build, Google Forms setup & embed, content integration |
| **3. Testing** | Week 5 | Functional, cross-browser, mobile, performance, UAT |
| **4. Launch** | Week 6 | Go-live, monitoring, marketing push |
| **5. Post-Launch Support** | Ongoing | Content updates, analytics, optimization |

**Critical path:** Content + Google Forms configuration from client → frontend integration → UAT sign-off. Timeline shortened vs. original 8-week plan because backend/CMS/payment work is removed.

---

## 7. Success Metrics

| Category | KPI | Target |
|----------|-----|--------|
| **Performance** | Page load time | < 3s |
| **Performance** | Bounce rate | < 50% |
| **Performance** | Avg. session duration | > 2 min |
| **Conversion** | Form completion rate | > 70% |
| **Event** | Early-bird registrations | ≥ XX% of total |
| **Event** | Post-event satisfaction | > 85% |
| **Engagement** | Email open rate | > 25% |
| **Engagement** | Email click rate | > 3% |

---

## 8. Stakeholders

| Role | Organization | Responsibility |
|------|--------------|----------------|
| Project Sponsor | SmartOSC | Budget approval, strategic direction |
| Project Manager | SmartOSC | Day-to-day coordination, sign-offs |
| Technical Lead | SmartOSC / Vendor | Architecture, delivery quality |
| Design Lead | SmartOSC / Vendor | UI/UX, brand alignment |
| Content Owner | SmartOSC | Copy, imagery, speaker info |
| Event Operations | SmartOSC | Agenda, venue, logistics inputs |

---

## 9. Key Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Late content delivery | Delay launch | Firm deadlines, placeholder content |
| Scope creep | Budget / timeline overrun | Signed requirements, change-request process |
| Low registrations | Event ROI | Early-bird incentives, paid ads, partner co-marketing |
| Google Forms downtime / quota | Registration form unreachable | Monitor form availability; provide fallback email/phone contact |
| Response data in Google Sheets not reviewed in time | Missed leads | Assign owner + daily review cadence; enable email notifications on new submissions |

---

## 10. Assumptions & Dependencies

**Assumptions**
- Client supplies all brand assets and copy per the agreed schedule.
- Brand guidelines exist and are current.
- Google Forms and Google Maps remain available.
- No major scope changes after sign-off.
- Ticket payment (if any) is handled outside the website — bank transfer, invoice, or direct contact follow-up after Google Form submission.

**Dependencies**
- Finalized event agenda and confirmed speakers
- Venue photography and logistics info
- Sponsor logos with usage rights
- Domain registration + static hosting access (Vercel / Netlify / equivalent)
- Google account to own the Forms and response Sheets
- Designated owner to review Google Sheet responses on a set cadence

---

**Prepared for:** SmartOSC — Zoho Partner
**Project:** Zoholics Vietnam 2026 Website

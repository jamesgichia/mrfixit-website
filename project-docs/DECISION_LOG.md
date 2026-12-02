
# MrFixIt IT Solutions — Decision Log

This document records approved business, design and technical decisions.

> **Governance note:** Decisions 001–017 below reflect business, design, and technical choices approved by the project owner during documentation and reconciliation. **Approval to begin website implementation (Decision 018) has not yet been granted.**

## Decision 001 — Independent Business Identity

Status: Approved  
Date: Baseline (prior to log creation)  
Reasoning: Keeps the business brand distinct and credible rather than tied to a personal developer portfolio.

MrFixIt IT Solutions will operate with its own business identity, separate from the owner's personal portfolio.

## Decision 002 — Business Contact Information

Status: Approved  
Date: Baseline (prior to log creation)  
Reasoning: Centralises customer enquiries through official business channels.

- Email: <main.mrfixit@gmail.com>
- Phone/WhatsApp: +254 791 326 693

Personal contact and portfolio information must not be used as business contact information.

## Decision 003 — Service Divisions

Status: Approved  
Date: Baseline (prior to log creation)  
Reasoning: Organises offerings into four clear categories for individuals, businesses, and institutions.

The business has four service divisions:

1. IT Support, Diagnostics & Computer Maintenance.
2. Cybersecurity & Computer Security Consulting.
3. Website Design & Development.
4. Network & IT Infrastructure.

## Decision 004 — Hardware Service Boundary

Status: Approved  
Date: Baseline (prior to log creation)  
Reasoning: Prevents misrepresentation of services the business does not perform.

MrFixIt does not physically repair hardware or replace components.

It provides diagnostics, fault isolation and recommendations.

## Decision 005 — Service Delivery

Status: Approved  
Date: Baseline (prior to log creation)  
Reasoning: Matches practical on-site reach in Ruiru/Kamakis while enabling wider remote support across Kenya.

Both remote and on-site services are offered.

Initial on-site coverage is Kamakis, Ruiru and nearby areas.

Remote services can reach customers throughout Kenya where practical.

## Decision 006 — Operating Model

Status: Approved  
Date: Baseline (prior to log creation; updated 2026-12-02)  
Reasoning: Ensures clear customer expectations around availability, pricing approval, and scheduled visits.

- Monday–Friday, 7:00 AM–7:00 PM EAT (Kenya time).
- Quotation-based pricing.
- Customer approval required before chargeable work.
- On-site visits strictly by appointment and confirmed in advance.

## Decision 007 — Brand Colours

Status: Approved  
Date: Baseline (prior to log creation; accessibility rules updated 2026-12-02)  
Reasoning: Establishes a consistent visual identity while meeting WCAG 2.2 AA contrast standards.

- Navy: #061B43
- Cyan: #00B8EF (with Accessible Cyan #007399 for text/links on light backgrounds)
- White: #FFFFFF

## Decision 008 — Website Technology

Status: Approved  
Date: Baseline (prior to log creation)  
Reasoning: Provides a modern, maintainable, zero-cost static web stack.

- Next.js.
- TypeScript.
- Tailwind CSS.
- Lucide React.
- Git and GitHub.

## Decision 009 — Hosting

Status: Approved  
Date: Baseline (prior to log creation)  
Reasoning: Free static hosting with global CDN and HTTPS at KES 0.

Cloudflare Pages will host the initial static website.

## Decision 010 — Project Budget

Status: Approved  
Date: Baseline (prior to log creation)  
Reasoning: Keeps initial launch cost at zero using free tools and services.

The initial project budget is KES 0.

Paid services and subscriptions must not be introduced without explicit approval.

## Decision 011 — Website Scope

Status: Approved  
Date: Baseline (prior to log creation)  
Reasoning: Focuses the initial launch on essential customer-facing pages and enquiry conversion.

The initial release contains five primary pages (plus a custom static 404/not-found page):

1. Home.
2. Services.
3. Business IT Support.
4. About.
5. Contact.

## Decision 012 — AI Collaboration

Status: Approved  
Date: Baseline (prior to log creation)  
Reasoning: Assigns clear roles across planning, implementation, and review within free access limits.

ChatGPT coordinates project planning and technical review.

Google Antigravity assists with implementation.

Claude is used as an independent development and review assistant through free access where available.

## Decision 013 — Initial Rendering Strategy

Status: Approved  
Date: Baseline (prior to log creation; updated 2026-12-02)  
Reasoning: Eliminates backend/server complexity and keeps hosting compatible with Cloudflare Pages at KES 0.

The initial website will use Next.js static export (`output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: false`, `out/` output directory) and must remain compatible with Cloudflare Pages.

## Decision 014 — No Physical Office or Walk-In Service

Status: Approved  
Date: 2026-12-02  
Reasoning: Accurately reflects operations and prevents customers from expecting a physical walk-in location.

MrFixIt has no physical office or public walk-in address. Walk-in customers are not accepted; all on-site visits are strictly by appointment and confirmed in advance.

## Decision 015 — Network Service Boundaries

Status: Approved  
Date: 2026-12-02  
Reasoning: Clarifies that network offerings are limited to troubleshooting and configuration, avoiding physical installation claims.

MrFixIt provides network troubleshooting and configuration only (LAN/Wi-Fi troubleshooting, router/switch configuration, fault diagnosis/isolation, internet diagnostics, performance assessment, security configuration, and troubleshooting existing infrastructure). It does not offer Wi-Fi, internet, router/switch, structured cabling, LAN deployment, or fibre installation.

## Decision 016 — Static Contact Channels (No Backend Form)

Status: Approved  
Date: 2026-12-02  
Reasoning: Avoids backend dependencies and paid form-processing services while supporting immediate customer enquiries.

The initial release uses direct WhatsApp links (with prefilled general and service-specific messages), `mailto:`, and `tel:` links rather than a backend enquiry form.

## Decision 017 — Production Base URL Strategy

Status: Approved  
Date: 2026-12-02  
Reasoning: Enables valid static `sitemap.xml`, `robots.txt`, and Open Graph metadata at KES 0 without purchasing a custom domain upfront.

Use a configurable production base URL (`NEXT_PUBLIC_SITE_URL`), initially pointing to the free Cloudflare Pages `*.pages.dev` subdomain after deployment.

## Decision 018 — Website Implementation Approval

Status: Pending Owner Approval  
Date: 2026-12-02  
Reasoning: Project governance requires explicit owner sign-off on reconciled documentation before coding begins.

Website implementation and Next.js project scaffolding remain paused until the project owner reviews and approves the reconciled documentation.

## Future Decisions

New decisions must include:

- Decision number.
- Description.
- Reasoning.
- Status.
- Date.

Do not silently override approved decisions.

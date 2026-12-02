
# MrFixIt IT Solutions — Technical Architecture

## 1. Architecture Overview

The initial MrFixIt website will be a statically generated, multi-page Next.js application.

The architecture prioritises:

- Zero-cost deployment.
- Performance.
- Security.
- Maintainability.
- Responsive design.
- Search engine optimisation.
- Simplicity.

## 2. Technology Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js |
| UI library | React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Version control | Git |
| Repository | GitHub |
| Hosting | Cloudflare Pages |
| Deployment | Static export |
| Package manager | npm |

Use compatible, deliberately selected dependency versions; verify environment compatibility during scaffolding rather than assuming or inventing version numbers in advance.

## 3. Rendering Strategy

Use Next.js static export.

The website must generate HTML, CSS, JavaScript and assets during the build process.

Configuration requirements (`next.config.ts`):

- Enable `output: 'export'` in Next.js configuration.
- Configure `images: { unoptimized: true }` for static-export image compatibility.
- Configure `trailingSlash: false` as the project's chosen URL convention so generated routes (`/services`, `/business-it-support`, `/about`, `/contact`) align with `sitemap.ts` and canonical URLs; verify the generated output and deployed URLs on Cloudflare Pages during implementation.
- Generate the production website into the `out/` directory.
- Use `npx next build` as the production build command.
- Use `out` as the Cloudflare Pages build output directory.
- Ensure `sitemap.xml` and `robots.txt` are generated in the `out/` static output (`src/app/sitemap.ts` and `src/app/robots.ts` metadata routes are cached by default and should be verified during the actual static build).

Do not introduce server-side rendering dependencies, dynamic API routes, or paid services into the initial release.

## 4. Proposed Folder Structure

mrfixit-website/
├── AGENTS.md
├── project-docs/
├── public/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── services/
│   │   │   └── page.tsx
│   │   ├── business-it-support/
│   │   │   └── page.tsx
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── not-found.tsx
│   │   ├── globals.css
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── services/
│   │   └── ui/
│   ├── data/
│   ├── lib/
│   └── types/
├── package.json
├── package-lock.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
└── README.md

This is a proposed structure. Finalise it during environment setup.

## 5. Component Architecture

Build reusable components rather than duplicating interface code.

### Layout

- Navbar
- MobileNavigation
- Footer
- WhatsAppButton

### UI

- Button
- Container
- SectionHeading
- ServiceCard
- ContactCard

### Sections

- Hero
- ServicesOverview
- WhyChooseUs
- BusinessSupport
- HowItWorks
- ContactCTA

Components must have clear responsibilities and appropriate TypeScript types.

## 6. Routing

Use Next.js App Router with `trailingSlash: false`.

Initial routes:

- /
- /services
- /business-it-support
- /about
- /contact

Also implement `src/app/not-found.tsx` to generate a custom static `404.html` experience served by Cloudflare Pages for unmatched URLs.

Use descriptive and consistent URL structures.

## 7. Styling Architecture

Use Tailwind CSS for layout, responsive behaviour and component styling.

Centralise the approved brand and neutral design tokens from `DESIGN_SYSTEM.md` (including `#061B43`, `#00B8EF`, `#007399` accessible cyan, `#FFFFFF`, and the neutral scale).

Avoid arbitrary styling values when an approved design token exists.

Use `next/font/google` (Inter) or local fonts in `public/fonts/` consistently with `DESIGN_SYSTEM.md`.

## 8. Contact Architecture

The initial website will not use a database, backend, or backend enquiry form.

Use:

- WhatsApp links (`https://wa.me/254791326693`) with prefilled enquiry messages for general enquiries and each of the four service divisions.
- `mailto:` links for email enquiries (`main.mrfixit@gmail.com`).
- Telephone links using `tel:` (`+254791326693`).

Do not collect sensitive customer information through unapproved third-party services.

## 9. Image Architecture

- Store approved local images (logo, icons, OG image, and photographs) in `public/images/`.
- Optimise images before deployment.
- Use descriptive filenames and alternative text.
- Ensure all images are appropriately licensed at KES 0.
- Prefer authentic Kenyan/African business imagery.
- Configure `images: { unoptimized: true }` in `next.config.ts` so Next.js image handling is compatible with static export.

## 10. SEO Architecture

Implement:

- Configurable production base URL (e.g., `NEXT_PUBLIC_SITE_URL` in environment/config, initially set to the free Cloudflare Pages `*.pages.dev` subdomain after deployment).
- Page-specific metadata (`metadataBase` using the configured base URL).
- Semantic HTML.
- Static `sitemap.ts` (cached by default; verify `sitemap.xml` is generated in `out/`).
- Static `robots.ts` (cached by default; verify `robots.txt` is generated in `out/`).
- Open Graph metadata.
- Descriptive page URLs.
- Organization structured data (including applicable business name, telephone, email, website URL, and service information; do not invent or publish a physical business address. Reconsider LocalBusiness structured data only if the business later establishes a genuine eligible physical location).

## 11. Security Architecture

- No exposed secrets.
- No unnecessary third-party scripts.
- No unauthorised customer-data collection.
- No backend functionality without approval.
- External links should use appropriate security attributes.
- Keep dependencies minimal and maintained.

## 12. Cloudflare Pages Deployment

Deployment configuration:

- Framework: Next.js static export.
- Build command: `npx next build`.
- Output directory: `out`.
- Repository: GitHub.
- Hosting: Cloudflare Pages.

Confirm the current Cloudflare Pages compatibility requirements during deployment.

## 13. Explicitly Deferred Features

Not included in the initial architecture:

- Customer login and authentication.
- Database-backed applications.
- Online payment processing.
- Customer support ticketing systems.
- Automated appointment booking.
- Server-side API routes.
- Complex e-commerce functionality.
- Paid form processing services.

These features require a separate architectural and cost review before implementation.

## 14. Architecture Change Control

Major changes to the framework, rendering strategy, hosting platform or backend requirements require documented justification and project-owner approval.

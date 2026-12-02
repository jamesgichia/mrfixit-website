
# MrFixIt IT Solutions — Website Test Plan

## 1. Purpose

This document defines how the website will be tested before deployment and after significant updates.

The objective is to ensure the website is functional, responsive, secure, accessible and consistent with approved business requirements.

## 2. Functional Testing

### Navigation

- Verify all navigation links.
- Verify the logo links to the homepage.
- Verify mobile navigation opens and closes.
- Verify all five primary pages load correctly and the custom static 404/not-found page renders for unknown routes.
- Verify there are no broken internal links.

### Homepage

- Verify the hero content is displayed correctly.
- Verify all four service divisions appear.
- Verify enquiry buttons work.
- Verify sections display correctly on different screen sizes.

### Services

- Verify all four service divisions are represented.
- Verify service descriptions are accurate.
- Verify service-specific enquiry links work.
- Verify no physical hardware repair claims appear.
- Verify no network, Wi-Fi, internet, structured cabling, or fibre installation claims appear.

### Business IT Support

- Verify business and institutional support information.
- Verify one-off and recurring support descriptions.
- Verify the quotation and approval process is clear.

### About

- Verify business identity and messaging.
- Verify no personal portfolio or CV content appears.

### Contact

- Verify business email address (`mailto:main.mrfixit@gmail.com`).
- Verify telephone number (`tel:+254791326693`).
- Verify WhatsApp links with prefilled messages (general and all four service divisions).
- Verify operating days and hours (`Monday–Friday, 7:00 AM–7:00 PM EAT`) and service area.
- Verify appointment-only on-site notice and absence of any physical/walk-in office address.
- Verify enquiry instructions.

## 3. Responsive Testing

Test at:

- Small mobile: 320px–375px.
- Standard mobile: 390px–430px.
- Tablet: 768px.
- Laptop: 1024px–1440px.
- Large desktop: 1440px and above.

Check:

- Navigation.
- Typography.
- Images.
- Cards.
- Spacing.
- Buttons.
- Horizontal overflow.
- Section alignment.

## 4. Accessibility Testing (WCAG 2.2 AA)

Check:

- WCAG 2.2 AA colour contrast (confirm `#00B8EF` is not used as normal text on `#FFFFFF`).
- Keyboard navigation.
- Visible focus indicators.
- Semantic headings.
- Image alternative text.
- Descriptive links.
- Accessible interactive controls.
- Reduced-motion preferences.

## 5. Performance Testing

Check:

- Page loading performance.
- Image optimisation.
- Unnecessary JavaScript.
- Console errors.
- Excessive layout shifts.
- Overall responsiveness on slower connections.

Use browser developer tools and available free testing tools.

## 6. SEO Testing

Check:

- Page titles.
- Meta descriptions.
- Heading hierarchy.
- Canonical URLs where applicable.
- Sitemap.
- Robots.txt.
- Open Graph metadata.
- Image alt attributes.
- Structured data accuracy.

## 7. Security Testing

Check:

- No credentials or secrets in source code.
- No unnecessary third-party scripts.
- No unauthorised data collection.
- Secure external links.
- Current and reasonable dependency versions.
- HTTPS on deployment.

## 8. Build Testing

Run the project's lint script (matching the actual script defined in `package.json` during scaffolding, e.g. `npm run lint`), plus type-checking and the static build:

`npm run lint` (or the configured `package.json` lint script)
`npx tsc --noEmit`
`npx next build`

Confirm:

- Linting passes.
- TypeScript reports no errors.
- Production build completes.
- Static output is generated in the `out/` directory.
- All expected pages (including `404.html`, `sitemap.xml`, and `robots.txt`) are present.

## 9. Deployment Testing

After deployment:

- Verify the Cloudflare Pages URL.
- Verify HTTPS.
- Open every page.
- Test navigation.
- Test WhatsApp and email links.
- Test on mobile.
- Check browser console errors.
- Verify that static assets load correctly.

## 10. Business Accuracy Review

Before launch, confirm:

- Correct business name.
- Correct business contact details.
- Correct service descriptions.
- No physical hardware repair claims.
- No network, Wi-Fi, internet, structured cabling, or fibre installation claims.
- No invented physical office address or walk-in claims.
- No fabricated testimonials or credentials.
- Correct operating days and hours (Monday–Friday, 7:00 AM–7:00 PM EAT).
- Correct service areas.
- Correct quotation process.
- No unsupported guarantees.

## 11. Final Approval

The website is ready for launch only when:

- All critical functional tests pass.
- No critical accessibility or security issues remain.
- The production build succeeds.
- Deployment works correctly.
- Business information is accurate.
- The project owner approves publication.

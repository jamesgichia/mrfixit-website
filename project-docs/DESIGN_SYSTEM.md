
# MrFixIt IT Solutions — Visual Design System

## 1. Design Philosophy

The website should communicate:

- Technical competence.
- Professionalism.
- Reliability.
- Clarity.
- Approachability.
- Modern technology.

The visual experience should be premium, clean and purposeful without unnecessary decoration.

## 2. Brand Colours and Accessible Tokens

All colour pairings must meet **WCAG 2.2 AA** contrast requirements (at least 4.5:1 for normal text and 3:1 for large text and UI components).

### Primary Brand Palette

| Token | Hex | Usage |
| --- | --- | --- |
| Navy (`--color-navy`) | `#061B43` | Primary dark backgrounds, headings on light surfaces, navigation, primary text on cyan |
| Electric Cyan (`--color-cyan`) | `#00B8EF` | Brand accents, cyan buttons (with `#061B43` text), icons/highlights on `#061B43` |
| White (`--color-white`) | `#FFFFFF` | Main light backgrounds, card surfaces, primary text on `#061B43` |

### Accessible Text & Accent Rules

- **Do NOT use `#00B8EF` directly on `#FFFFFF` (or light neutral surfaces) for normal text** — its contrast ratio (~2.2:1) fails WCAG 2.2 AA.
- Use **Accessible Cyan (`#007399`)** for inline text links or cyan-tinted text accents on `#FFFFFF` / `#F8FAFC` surfaces (~5.3:1 contrast).
- Use **Navy (`#061B43`)** for text on `#00B8EF` buttons or badges (~7.5:1 contrast), or use `#FFFFFF` text on `#061B43` primary buttons (~16:1 contrast).
- Use `#00B8EF` on `#061B43` dark surfaces for large headings, icons, borders, and active highlights (~7.5:1 contrast).

### Supporting Neutral Palette

| Token | Hex | Usage |
| --- | --- | --- |
| Surface Subtle (`--color-surface-subtle`) | `#F8FAFC` | Alternating light section backgrounds |
| Surface Muted (`--color-surface-muted`) | `#F1F5F9` | Subtle cards, badges, hover states |
| Border (`--color-border`) | `#E2E8F0` | Dividers, card borders, input/table hairlines |
| Text Primary (`--color-text-primary`) | `#0F172A` | Body copy on light backgrounds |
| Text Secondary (`--color-text-secondary`) | `#475569` | Supporting descriptions, captions, metadata |
| Focus Ring (`--color-focus`) | `#007399` | Visible keyboard focus outline on light backgrounds (`#00B8EF` on dark) |

Do not introduce competing accent colours without approval.

## 3. Typography

Use **Inter** as the preferred sans-serif typeface across headings, body copy, navigation, and buttons.

- Load **Inter** via `next/font/google`, which downloads the font files during the build process at zero cost (compatible with the **KES 0** budget).
- Configure a system-font fallback stack (`system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`) in case build-time font retrieval fails.

Font weights and hierarchy:

- **Headings (`h1`–`h3`):** Bold (`700`) or Semibold (`600`), tight tracking, `#061B43` on light / `#FFFFFF` on dark.
- **Body copy:** Regular (`400`), comfortable line height (`1.6`–`1.75`), `#0F172A` or `#475569`.
- **Navigation links:** Medium (`500`).
- **Buttons and CTAs:** Semibold (`600`).

Avoid excessively decorative fonts or loading unnecessary third-party font weights.

## 4. Layout and Spacing

- Use a consistent centred content container.
- Maintain generous whitespace.
- Use a predictable spacing scale.
- Avoid overcrowded sections.
- Keep paragraphs reasonably short.
- Prefer structured lists where they improve readability.
- Maintain consistent section spacing.

## 5. Navigation

Desktop:

- Clear horizontal navigation.
- Distinctive business logo/wordmark.
- Visible contact call to action.
- Subtle hover and active states.

Mobile:

- Accessible mobile menu.
- Clear touch targets.
- Easy access to contact actions.
- No horizontal overflow.

## 6. Buttons

Primary buttons:

- Navy or cyan treatment depending on background.
- Strong readable contrast.
- Clear action-oriented labels.
- Consistent padding and radius.

Secondary buttons:

- Outlined or subdued treatment.
- Visually distinct from primary actions.

Hover and focus states must be accessible.

## 7. Cards and Containers

Service cards should:

- Have clear headings.
- Use appropriate Lucide icons.
- Provide concise descriptions.
- Include relevant enquiry actions.
- Maintain consistent dimensions and spacing.

Use subtle borders, shadows or background contrast where useful.

Avoid excessive rounded cards and unnecessary visual effects.

## 8. Homepage Hero

The hero should:

- Establish the business identity immediately.
- Communicate the value proposition.
- Include a primary enquiry action.
- Include a secondary exploration action.
- Use a carefully selected visual treatment.

The hero must not look like a personal developer portfolio.

## 9. Imagery, Brand Assets and KES 0 Sourcing

### Brand Assets (Logo, Favicon & Open Graph)

- **Logo / Wordmark:** Original vector SVG logo/wordmark stored locally in `public/images/` (light and dark variants for `#FFFFFF` and `#061B43` surfaces), linking to `/`.
- **Favicon & App Icons:** Static icon set (`favicon.ico`, `icon.svg` or `icon.png`, `apple-touch-icon.png`) derived from the MrFixIt mark.
- **Open Graph Image:** Static `1200×630` social preview image (`public/images/og-image.png`) using `#061B43`, `#00B8EF`, `#FFFFFF`, and the approved positioning statement.

### Photography & KES 0 Asset-Sourcing Strategy

All visual assets must strictly respect the **KES 0** budget and use only original assets or legitimately free, commercially licensed sources (e.g., owner-provided authentic workplace photos, or verified free-licence platforms such as Unsplash/Pexels with attribution/licence records kept in the repo).

Use authentic Kenyan/African representation.

Preferred imagery:

- Kenyan professionals working in modern offices.
- Small business owners receiving IT assistance.
- Local educational and business environments.
- IT professionals configuring software and networks.
- Customer consultations and technology support.

Avoid:

- Paid stock-photo subscriptions or watermarked assets.
- Foreign-looking generic stock imagery.
- Images depicting physical computer hardware repair.
- Images depicting physical network, Wi-Fi, structured cabling, or fibre installation.
- Misleading customer testimonials or fabricated client scenarios.
- Overly artificial AI-generated technical scenes.

Images should support the content rather than dominate it.

## 10. Iconography

Use Lucide React.

- Consistent icon sizing.
- Consistent stroke weight.
- Icons must reinforce meaning.
- Avoid mixing unrelated icon styles.

## 11. Motion and Interaction

Use restrained animations:

- Subtle entrance transitions.
- Button hover feedback.
- Navigation transitions.
- Small card interaction effects.

Respect reduced-motion preferences.

Avoid excessive parallax, continuous movement or distracting animations.

## 12. Responsive Design

Design mobile-first.

Support:

- Small mobile screens.
- Large mobile screens.
- Tablets.
- Laptops.
- Large desktop displays.

Check layouts at common viewport widths.

Avoid:

- Overflowing navigation.
- Tiny text.
- Oversized mobile hero sections.
- Unusable touch targets.

## 13. Accessibility (WCAG 2.2 AA)

- Target **WCAG 2.2 AA** compliance across all pages and components.
- Maintain sufficient colour contrast (minimum 4.5:1 for normal text, 3:1 for large text and UI components).
- Use semantic HTML landmarks (`header`, `nav`, `main`, `footer`).
- Provide visible keyboard focus indicators on all interactive controls.
- Include meaningful image alt text (and `alt=""` for decorative images).
- Ensure interactive controls and contact links meet minimum target-size and label clarity standards.
- Do not communicate meaning through colour alone.

## 14. Overall Visual Direction

The final website should combine:

- Deep navy foundations.
- Electric cyan highlights.
- White and light neutral surfaces.
- Strong typography.
- Professional imagery.
- Clear information hierarchy.
- Purposeful whitespace.
- Consistent interactions.

The design should feel recognisably MrFixIt rather than a generic website template.

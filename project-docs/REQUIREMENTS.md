
# MrFixIt IT Solutions — Website Requirements

## 1. Purpose

The website must provide a professional online presence for MrFixIt IT Solutions and convert visitors into genuine customer enquiries.

## 2. Target Audience

- Individuals and households.
- Small and medium-sized businesses.
- Schools and educational institutions.
- Small offices without dedicated ICT personnel.
- Organisations seeking occasional or recurring IT support.

## 3. Functional Requirements

### FR-01: Navigation

- Clear desktop navigation.
- Responsive mobile navigation.
- Access to all primary website pages.
- Visible contact and enquiry calls to action.

### FR-02: Homepage

- Clearly communicate the business identity.
- Explain the company's value proposition.
- Introduce the four service divisions.
- Include calls to action for enquiries.
- Establish credibility through clear business information.

### FR-03: Services

- Present all four approved service divisions.
- Explain the services offered under each division.
- Clearly distinguish computer diagnostics from physical hardware repair and component replacement.
- Clearly distinguish network troubleshooting and configuration from physical network, Wi-Fi, internet, structured cabling, or fibre installation.
- Provide a relevant enquiry action for each service division.

### FR-04: Business IT Support

- Explain how MrFixIt supports small businesses and institutions.
- Present one-off and recurring support arrangements.
- Explain the quotation and approval process.
- Encourage businesses to enquire about their IT requirements.

### FR-05: About

- Explain the company's purpose and approach.
- Communicate its commitment to practical technology solutions.
- Maintain an independent business identity.
- Do not turn the page into the owner's personal CV or portfolio.

### FR-06: Contact

- Display the business email: <main.mrfixit@gmail.com> (`mailto:` link).
- Display the business telephone: +254 791 326 693 (`tel:` link).
- Provide a WhatsApp enquiry link.
- State clearly that MrFixIt has no physical office or public walk-in address and does not accept walk-in customers.
- Communicate the initial on-site service area (Kamakis, Ruiru and nearby areas) and remote availability throughout Kenya where practical.
- State operating days and hours as Monday–Friday, 7:00 AM–7:00 PM EAT (Kenya time).
- Explain that on-site visits are strictly by appointment and must be confirmed in advance.
- Explain that pricing is quotation-based.
- Do not include a backend enquiry form on the MrFixIt business website in the initial static release; use WhatsApp, email and telephone links only (note: MrFixIt may still build contact forms for customers' websites under Website Design & Development).

### FR-07: Enquiry Handling

- Provide prefilled WhatsApp enquiry messages for general enquiries and each of the four service divisions:
  - General enquiry
  - IT Support, Diagnostics & Computer Maintenance
  - Cybersecurity & Computer Security Consulting
  - Website Design & Development
  - Network & IT Infrastructure
- Provide `mailto:` email and `tel:` telephone contact options.
- Make contact actions accessible on mobile and desktop.
- Do not imply that submitting an enquiry automatically confirms a booking or that customers can visit a physical office.

## 4. Design Requirements

- Use the approved navy, cyan and white brand colours.
- Maintain consistent typography and spacing.
- Use clear visual hierarchy.
- Use professional and authentic Kenyan/African imagery.
- Avoid generic foreign stock-photo aesthetics.
- Use subtle, purposeful animations.
- Ensure a polished mobile experience.

## 5. Technical Requirements

- Next.js
- TypeScript
- Tailwind CSS
- Lucide React
- Git and GitHub
- Cloudflare Pages
- Static export for the initial release

## 6. SEO Requirements

- Unique page titles and descriptions.
- Semantic HTML structure.
- Descriptive URLs.
- Image alternative text.
- Sitemap and robots.txt.
- Open Graph metadata.
- Local business information.
- Appropriate structured data where applicable.

## 7. Performance Requirements

- Optimised images.
- Minimal unnecessary JavaScript.
- Efficient component architecture.
- Fast loading on typical Kenyan mobile internet connections.
- Responsive layouts across common screen sizes.

## 8. Accessibility Requirements

- Target WCAG 2.2 AA compliance.
- Keyboard-accessible navigation.
- Sufficient colour contrast (do not use `#00B8EF` cyan directly on `#FFFFFF` white for normal text).
- Descriptive links and buttons.
- Appropriate heading hierarchy.
- Accessible interactive elements and contact links.
- Meaningful image alternative text.

## 9. Security Requirements

- No exposed credentials or API keys.
- HTTPS deployment.
- No unauthorised customer-data collection.
- No unapproved access to customer devices.
- No unnecessary third-party scripts.

## 10. Financial Requirements

- Total initial project budget: KES 0.
- All dependencies and services must have a free option suitable for the intended use.
- No paid functionality may be introduced without explicit approval.

## 11. Acceptance Criteria

The initial website is acceptable when:

- All approved pages are implemented.
- All four service divisions are accurately represented.
- No prohibited hardware-repair or network-installation claims appear.
- Operating hours, appointment-only on-site arrangements, and absence of a physical walk-in office are clearly stated.
- Contact links work correctly (WhatsApp with prefilled messages, `mailto:`, and `tel:`).
- The website works on mobile, tablet and desktop.
- SEO and accessibility basics are implemented.
- The static build completes successfully.
- Deployment on Cloudflare Pages succeeds.
- The project owner approves the final result.

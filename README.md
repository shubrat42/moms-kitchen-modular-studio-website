# Mom’s Kitchen Modular Studio

A premium, responsive marketing site for Mom’s Kitchen Modular Studio in Khanda Colony, Panvel. The editorial layout follows the Moonline reference while using a warm ivory, charcoal, walnut and brand-red system.

## Stack

- React 19 + TypeScript
- Vite
- Plain CSS with component-scoped class names
- Lucide icons, plus a custom Instagram glyph

## Local development

```bash
npm install
npm run dev
```

Build and check the production bundle:

```bash
npm run build
npm run preview
npm run lint
```

## Content and assets

- Business address, phone, hours and Google rating come from the studio’s public listing.
- There are no testimonial names or invented performance statistics.
- Images in `public/images/` are representative concept visuals for launch. Replace them with the studio’s own project photography as it becomes available.
- The supplied logo is recreated as a crisp vector lockup in `src/components/Logo.tsx`; the compact mark is also used for `public/favicon.svg`.

## Enquiry form

The form validates the required fields and opens WhatsApp with a prefilled enquiry for the verified studio number. No data is sent until the sender presses send inside WhatsApp. There is no backend or stored lead data.

## SEO and accessibility

The HTML includes page metadata, Open Graph tags, local-business structured data, skip navigation, semantic landmarks, labelled form fields, keyboard-operable accordions, a keyboard-dismissable project dialog and reduced-motion support.

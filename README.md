# Vrinda Tech Digital Solutions — Web & App Design

A responsive, token-driven marketing website built with **Next.js (Pages Router)**, **TypeScript**, **Tailwind CSS**, **Lenis**, **Lucide React**, and **Poppins**.

## Project Structure

```text
├── public/
│   ├── images/          # Local demonstration project previews (SVG)
│   ├── logo/            # Brand logo emblem
│   ├── icons/
│   ├── robots.txt
│   └── sitemap.xml
├── pages/
│   ├── _app.tsx         # Poppins font setup & Lenis smooth scrolling
│   ├── _document.tsx    # HTML lang & favicon setup
│   ├── index.tsx        # Main 13-section landing page & SEO metadata
│   ├── 404.tsx          # Custom 404 page
│   └── api/
│       └── contact.ts   # Server-side form validation & webhook forwarding
├── components/          # All UI sections kept directly inside components/
├── styles/
│   └── globals.css      # Design tokens (colors, spacing, radii, shadows, motion)
└── types/
    └── index.ts         # Shared TypeScript interfaces
```

## Getting Started

1. **Install dependencies**

```bash
npm install
```

2. **Configure environment variables (optional for local preview)**

Copy `.env.local.example` to `.env.local`:

```bash
cp .env.local.example .env.local
```

- `NEXT_PUBLIC_SITE_URL`: Canonical base URL used for SEO metadata.
- `NEXT_PUBLIC_CONTACT_EMAIL`: Email displayed in the Contact and Footer sections.
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: WhatsApp number used for direct enquiry links.
- `ENQUIRY_WEBHOOK_URL` & `ENQUIRY_WEBHOOK_SECRET`: Optional server-side webhook endpoint for `/api/contact`. If left unset, `/api/contact` validates submissions cleanly and returns an explicit `503` configuration notice instead of pretending the enquiry was delivered.

3. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Verify TypeScript, linting, and production build**

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Component States & Accessibility Notes

- **Buttons & Links**: Styled with explicit `default`, `hover`, `focus-visible` (2.5px high-contrast ring), `active`, and `disabled` states. External links include `rel="noopener noreferrer"` and visual/screen-reader external cues.
- **Navigation**: Sticky header with active section tracking, keyboard-accessible mobile drawer, Escape-key close, and automatic close on anchor selection.
- **Contact Form**: Validates required fields on both client and server (`pages/api/contact.ts`), disables inputs while submitting, shows a loading spinner on `"Send Brief"`, and announces status updates politely via `aria-live`.
- **Lenis Smooth Scroll**: Respects `prefers-reduced-motion: reduce`, cleans up animation frames on unmount, and integrates with anchor links (`#our-work`, `#whats-included`, etc.).

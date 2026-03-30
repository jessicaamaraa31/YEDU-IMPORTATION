# The Yedu Importation

A production-ready single-page landing page for The Yedu Importation, a reliable importation services company for businesses in Ghana. Built with Next.js (App Router), TypeScript, and CSS Modules.

## Prerequisites

- Node.js 18.x or later

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
```

With `output: 'export'` configured in `next.config.ts`, this generates a fully static build in the `out/` folder. Deploy the `out/` directory to any static hosting service (Vercel, Netlify, GitHub Pages, etc.).

## File Structure

```
yedu-importation/
  app/
    layout.tsx           - Root layout, fonts, metadata
    page.tsx             - Landing page (composes all sections)
    globals.css          - CSS reset, custom properties, keyframes
    page.module.css      - Page-level styles
  components/
    Navbar/              - Sticky nav with anchor links, mobile menu
    Hero/                - Hero section with video background
    TrustedBy/           - Partner logos bar
    Features/            - Benefits grid
    HowItWorks/          - 4-step process
    Stats/               - Animated counters
    Pricing/             - 3 pricing tiers with monthly/yearly toggle
    FAQ/                 - Accordion FAQ
    CTA/                 - Final conversion section with countdown
    Footer/              - Minimal footer
    ScrollToTop/         - Scroll-to-top button
    CookieBanner/        - Cookie consent
    FloatingCTA/         - Sticky CTA bar (mobile)
    CountdownTimer/      - Launch countdown
  hooks/
    useScrollReveal.ts   - IntersectionObserver scroll animations
    useActiveSection.ts  - Active nav link highlighting
    useScrollPosition.ts - Scroll position for navbar/CTA
  public/
  next.config.ts
  package.json
  tsconfig.json
```

## Sections

1. **Navbar** - Sticky navigation with anchor links, CTA, hamburger menu
2. **Hero** - Full-height hero with video background, headline, CTA
3. **Trusted By** - Partner brand logos (Samsung, Unilever, etc.)
4. **Features** - Wide range, fast shipping, competitive pricing
5. **How It Works** - 4-step import process
6. **Stats** - Animated counters (10K+ Users, 99.9% Uptime, 50M+ Tasks)
7. **Testimonials** - Customer quote carousel
8. **Pricing** - Starter, Yedu Import Plan, Enterprise (monthly/yearly toggle)
9. **FAQ** - 6 frequently asked questions (accordion)
10. **CTA** - Final conversion section with countdown timer, contact form, CTAs
11. **Footer** - Brand, links, contact, social icons

Additional: **Cookie Banner**, **Floating CTA** (mobile), **Scroll-to-top** button

## Credits

- **Fonts**: [Google Fonts](https://fonts.google.com/) - Outfit, Sora
- **Placeholder Images**: [Placehold.co](https://placehold.co), [Picsum Photos](https://picsum.photos)
- **Hero Video**: [Coverr](https://coverr.co) - Cargo ship stock video

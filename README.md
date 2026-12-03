<div align="center">

# VOLT & ASH

### Engineered for motion.

A cinematic, interactive, frontend-only fashion e-commerce experience — built with Next.js, Three.js-ready tooling, GSAP, Framer Motion, and Lenis smooth scroll.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer-Motion-E100FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?logo=greensock&logoColor=white)](https://gsap.com/)
[![Zustand](https://img.shields.io/badge/State-Zustand-FF5733)](https://github.com/pmndrs/zustand)
[![License](https://img.shields.io/badge/License-MIT-lightgrey)](#license)

</div>

---

## Overview

**VOLT & ASH** is a fully frontend fashion e-commerce site built as a design-and-engineering showcase — no backend, no real payment processing, every cart/checkout flow is simulated UI/state. The brief: avoid generic, template-feeling "AI-slop" web design in favor of editorial layouts, bold typography, and premium, cinematic motion.

The brand itself is fictional, built around a duality: **Volt** — energy, the push, the red accent — and **Ash** — grounded, material, the deep green and cream base. That tension drives the visual language across every section.

> 🔗 **Live demo:** _add your Vercel URL here once deployed_

---

## ✨ Highlights

| Section | What makes it distinct |
|---|---|
| **Cinema Reel Hero** | Custom snap-scroll physics (spring easing, live-commit wheel/drag), a three-loop "old reel" entrance with motion blur + scanlines, door-tilt detail modal |
| **Category Rings** | Six circular SVG rings with draw-on-hover stroke animation, floating ambient shapes, scroll-triggered stagger |
| **Featured Products** | Split-screen "shop the look" with a 6-slat blind-wipe image transition on hover |
| **Lookbook Runway** | Fully custom drag/scroll/keyboard-driven runway with a depth table (7-stop interpolation across position, scale, blur, opacity) — ported from a reference spec and re-engineered around individual image cutouts instead of sprite sheets |
| **Brand Manifesto** | Ambient looping film background, calm one-shot scroll reveal |
| **Seasonal Drop** | Scroll-linked (not just scroll-triggered) asymmetric clip-path reveal with per-image parallax |
| **Checkout** | 4-step stepper with floating-label inputs (no boxes), a live 3D-tilting card preview that flips on CVC focus, and a confirmation screen with a particle burst + animated delivery timeline |
| **Mega Menu / Navbar** | `mix-blend-mode: difference` nav that auto-inverts over any background |

---

## 🧱 Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js (App Router) | File-based routing, React Server Components where useful |
| Language | TypeScript | Type safety across data models (products, cart, checkout) |
| Styling | Tailwind CSS + CSS variables | Utility speed + a centralized design-token system |
| Scroll-driven animation | GSAP + ScrollTrigger | Cinematic timeline sequencing (Hero entrance, Lookbook physics) |
| UI micro-interactions | Framer Motion | Declarative hover/stagger/scroll-linked transforms |
| Smooth scroll | Lenis | Buttery native-feel scrolling, synced with GSAP |
| State | Zustand (+ persist) | Cart state, survives refresh via localStorage |
| Icons | lucide-react | Consistent line-icon system |

---

## 📊 Project Stats

| Metric | Count |
|---|---|
| Fashion categories | 6 *(Streetwear, Casual Wear, Smart Casual, Activewear, Modest Wear, Boho-Chic)* |
| Products catalogued | 25 |
| Homepage sections | 10 *(Navbar → Hero → Category Rings → Featured Products → Lookbook → Manifesto → Seasonal Drop → Testimonials → CTA Banner → Footer)* |
| Full page routes | 6 *(Home, Collection, Product, Cart, Checkout, 404)* |
| Custom animated components | 20+ |
| Generated image assets | 70+ *(hero, featured, lookbook, products, testimonials, CTA, manifesto)* |
| Simulated commerce flows | Cart, Promo Codes, Checkout, Order Confirmation |

---

## 📁 Project Structure

```
src/
├─ app/
│  ├─ layout.tsx                 # Root layout — fonts, Preloader, Navbar, Footer
│  ├─ page.tsx                   # Homepage (all sections assembled)
│  ├─ not-found.tsx              # Custom 404
│  ├─ collections/[slug]/        # Collection listing page
│  ├─ product/[slug]/            # Product detail page
│  ├─ cart/                      # Cart page
│  └─ checkout/                  # Checkout stepper + confirmation
├─ components/
│  ├─ layout/                    # Navbar, Footer, SmoothScrollProvider, Preloader
│  ├─ home/                      # Hero, CategoryRings, FeaturedProducts, LookbookRunway,
│  │                              # BrandManifesto, SeasonalDrop, Testimonials, CTABanner, FAQs
│  ├─ collection/                # FilterBar, ProductCard, FitSizingGuide, RelatedCollections...
│  ├─ product/                   # ProductGallery, CardPreview-style detail UI, Accordion...
│  └─ checkout/                  # Stepper, FloatingInput, CardPreview, ConfirmationScreen
├─ lib/
│  ├─ data/                      # categories, products, heroSlides, lookbook, testimonials, sizing
│  ├─ store/                     # cartStore (Zustand + persist)
│  ├─ cart.ts                    # Totals, promo codes, shipping logic
│  └─ filters.ts                 # Collection filter/sort engine
└─ styles/
   └─ tokens.css                 # Color system, type scale, easing curves
public/
└─ assets/                       # hero, featured, lookbook, products, testimonials, cta, manifesto, brand
```

---

## 🎨 Design System

**Color system (60/30/10 rule):**

| Role | Color | Hex |
|---|---|---|
| Dominant (60%) | Cream | `#fffaf0` |
| Secondary (30%) | Deep Green | `#2d5a27` |
| Accent (10%) | Signal Red | `#cf0023` |

**Typography:**

| Role | Typeface |
|---|---|
| Display / Editorial headlines | Cormorant Garamond |
| UI / Body / Labels | Space Grotesk |

**Motion language:** custom cinematic easing (`cubic-bezier(0.65, 0, 0.35, 1)`), slow deliberate durations (0.6–1.2s for reveals), arcs and overshoot avoided in favor of controlled ease-outs.

---

## 🚀 Getting Started

```bash
# Clone and install
git clone <your-repo-url>
cd fashion-house
npm install

# Run the dev server
npm run dev
# → http://localhost:3000
```

### Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Local development server |
| `npm run build` | Production build (what Vercel runs) |
| `npm run start` | Serve the production build locally |
| `npm run lint` | ESLint check |
| `npx tsc --noEmit` | TypeScript type-check without emitting files |

### Assets

Every image/video asset in `public/assets/` was AI-generated from prompts documented throughout the project's build log — product photography, lookbook model cutouts, category heroes, CTA and manifesto backgrounds. None are third-party stock or hotlinked.

---

## ✅ Completed

- Full homepage build (10 sections) with distinct interaction mechanics per section
- Collection listing with URL-ready filter/sort engine, active chips, empty-state recovery
- Product detail page with size selection, cart integration, size guide modal, reviews
- Cart with promo codes, free-shipping progress, order notes, cross-sell
- 4-step checkout with simulated payment + confirmation flow
- Custom 404, branded preloader, persistent cart state

## 🚧 In Progress — Polish Pass

- [ ] Navbar: transparent-by-default, hide/reveal-on-scroll, bento-style dropdown
- [ ] Fix `/collections/all` hero image + aggregate-all-products logic
- [ ] Checkout: hero section, fix broken sidebar image, wire in FAQ
- [ ] Legal pages (Privacy, Shipping & Returns, Terms) + Contact page
- [ ] Site-wide custom cursor + custom scrollbar (drag-ring cursor stays Hero-only)
- [ ] Animation principles audit (squash & stretch, anticipation, follow-through, arcs, etc.)
- [ ] Fix FAQ CTA and Footer contrast/hover-state bugs
- [ ] Scroll-trigger consistency audit across every section
- [ ] Full responsive/grid-spacing audit
- [ ] `next/image` migration for performance (LCP)
- [ ] Accessibility pass (keyboard nav, focus states, contrast, reduced-motion)
- [ ] SEO metadata, sitemap, structured data per page
- [ ] Lighthouse performance pass + bundle optimization
- [ ] Vercel deployment

---

## ⚠️ Known Limitations

This is a **frontend-only** project by design:
- No real backend, database, or authentication
- Checkout is fully simulated — no real payment processor is integrated
- Cart persists via `localStorage`, not a server-side session

---

## 📄 License

MIT — this is a portfolio/learning project. The brand "VOLT & ASH" is fictional.

---

<div align="center">
<sub>Built with Next.js, GSAP, Framer Motion, and an unreasonable number of AI-generated fabric photos.</sub>
</div>
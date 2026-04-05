# Cass Logistics — Project Requirements

## Project Overview

| | |
|---|---|
| **Project** | Cass Logistics Landing Page |
| **Type** | Static landing page |
| **Stack** | HTML5, Tailwind CSS (CDN or CLI), Alpine.js, Vanilla JS |
| **Target** | Businesses and individuals looking for a reliable logistics/shipping partner |
| **Tone** | Friendly, professional, trustworthy, slightly playful |

---

## Sections & Content Requirements

### 1. Navigation
- Logo (text + mascot icon or wordmark)
- Links: Services, About, Pricing, Contact
- CTA button: "Get a Quote" (orange, rounded-full)
- Sticky on scroll with backdrop blur
- Mobile hamburger menu (Alpine.js toggle)

### 2. Hero
- Headline: "Simple shipping. Serious care."
- Sub-headline: 1–2 lines — value proposition
- Two CTAs: "Get a Quote" (primary) + "See Our Services" (secondary)
- Mascot illustration: Fox running with package (right side on desktop, centered on mobile)
- Trust indicators below CTAs: e.g. "✓ Same-day pickup  ✓ Real-time tracking  ✓ 99.8% on-time rate"
- Background: warm off-white `stone-50`

### 3. Services
- Section title + short description
- 4–6 service cards (icon + title + 1-line description):
  - Express Delivery
  - Freight Shipping
  - Warehousing
  - International Shipping
  - Last-Mile Delivery
  - Real-Time Tracking
- Cards: white background, orange icon, hover shadow lift
- Optional: "View all services →" ghost link

### 4. About
- Section title: "Why businesses trust Cass"
- Left: stats block (3–4 numbers — shipments delivered, clients, on-time rate, countries)
- Right: short paragraph + bullet list of core values
- Mascot: small waving pose in corner or integrated
- Background: `orange-50`

### 5. Testimonials
- Section title: "What our clients say"
- 3 testimonial cards (avatar, name, company, quote, star rating)
- Auto-cycling or manual navigation (Alpine.js)
- Background: white

### 6. Pricing
- Section title + sub-line
- 3 plans: Starter, Business, Enterprise
- Monthly/Annual toggle (Alpine.js, annual = 20% discount)
- Recommended plan: "Business" (highlighted with orange border + badge)
- Each plan: price, feature list (checkmarks), CTA button
- "Need custom?" link below cards

### 7. Contact
- Section title: "Let's move your business forward"
- Left: contact form (Name, Email, Phone, Message, Submit)
- Right: contact details (email, phone, address) + small mascot
- Form validation (Alpine.js + basic HTML5)
- Background: white

### 8. Footer
- Logo + tagline
- Navigation columns: Company, Services, Support
- Social links (icons)
- Copyright line
- Background: `stone-900` dark, white text

---

## Technical Requirements

### Performance
- [ ] Tailwind purge/production build (no unused CSS)
- [ ] Images optimized (WebP format, lazy loading)
- [ ] Mascot SVG or optimized PNG (transparent background)
- [ ] Google Fonts with `display=swap`
- [ ] No render-blocking scripts (defer/async)

### Responsiveness
- [ ] Mobile-first approach
- [ ] Breakpoints: mobile (default), md (768px), lg (1024px), xl (1280px)
- [ ] Nav collapses to hamburger on mobile
- [ ] Hero: stacked on mobile, side-by-side on desktop
- [ ] Cards: 1 col (mobile) → 2 col (md) → 3 col (lg)

### Accessibility
- [ ] Semantic HTML (header, main, section, footer, nav)
- [ ] Alt text on all images including mascot
- [ ] Keyboard navigable
- [ ] Sufficient color contrast (WCAG AA)
- [ ] Focus states visible

### SEO
- [ ] Meta title + description
- [ ] Open Graph tags
- [ ] Structured data (LocalBusiness schema)
- [ ] Semantic heading hierarchy (one H1)

### Interactions (Alpine.js)
- [ ] Mobile nav toggle
- [ ] Scroll-triggered fade-in animations
- [ ] Pricing monthly/annual toggle
- [ ] Testimonial carousel/cycle
- [ ] Form state (loading, success, error)
- [ ] Sticky nav shadow on scroll

---

## Assets Needed

| Asset | Status | Notes |
|---|---|---|
| Mascot — Hero (running with package) | ⬜ Todo | Generate with AI image tool |
| Mascot — About (waving) | ⬜ Todo | |
| Mascot — Contact (holding clipboard) | ⬜ Todo | |
| Mascot — Footer (small idle) | ⬜ Todo | |
| Service icons (6x) | ⬜ Todo | Use Heroicons or Lucide |
| Testimonial avatars (3x) | ⬜ Todo | UI Avatars or real photos |
| Logo / wordmark | ⬜ Todo | Text-based fallback until designed |
| OG image (1200x630) | ⬜ Todo | For social sharing |

---

## Browser Support
- Chrome, Firefox, Safari, Edge (latest 2 versions)
- iOS Safari, Android Chrome

# Cass Logistics — Design System

## Brand Identity

**Company:** Cass Logistics
**Tagline options:**
- "Shipping made simple." *(original)*
- "Your shipment, our promise." *(trust-focused)*
- "Simple shipping. Serious care." *(recommended — friendly + professional balance)*
- "From here to there, handled with care." *(fun, mascot-friendly)*

**Recommended:** `Simple shipping. Serious care.`

**Brand personality:** Friendly, reliable, modern, slightly playful — a logistics company that feels approachable and human, not cold and corporate.

---

## Mascot

**Character:** A fox named **Cass**
- Foxes = fast, clever, reliable — perfect for logistics
- Renders well as cute/cartoon style without losing professionalism
- Expressions: idle, running (hero), waving (CTA), sleeping (404)

**Mascot usage:**
| Section | Pose/Expression |
|---|---|
| Hero | Running with a package, happy expression |
| About | Waving or pointing to content |
| Pricing | Thumbs up on chosen plan |
| Contact | Holding a phone or clipboard |
| Footer | Small idle/sitting version |

**Generation prompt (for AI image tools):**
> "Cute cartoon fox mascot for a logistics/shipping company, holding a cardboard package, friendly expression, flat vector illustration style, orange and white color scheme, clean lines, professional yet playful, transparent background"

---

## Color Palette

### Primary
| Name | Hex | Tailwind | Usage |
|---|---|---|---|
| Orange | `#F97316` | `orange-500` | Primary CTA, highlights, icons |
| Orange Dark | `#EA580C` | `orange-600` | Hover states, active |
| Orange Light | `#FED7AA` | `orange-200` | Subtle backgrounds, badges |
| Orange Faint | `#FFF7ED` | `orange-50` | Section backgrounds, cards |

### Neutral (base)
| Name | Hex | Tailwind | Usage |
|---|---|---|---|
| Background | `#FAFAF9` | `stone-50` | Page background (warm off-white) |
| Surface | `#FFFFFF` | `white` | Cards, nav, modals |
| Border | `#E7E5E4` | `stone-200` | Dividers, input borders |
| Text Primary | `#1C1917` | `stone-900` | Headings |
| Text Secondary | `#78716C` | `stone-500` | Body copy, captions |
| Text Muted | `#A8A29E` | `stone-400` | Placeholders, disabled |

### Semantic
| Name | Hex | Usage |
|---|---|---|
| Success | `#22C55E` | Delivery confirmed, checkmarks |
| Warning | `#EAB308` | Delays, notices |
| Error | `#EF4444` | Form errors |

---

## Typography

**Font stack:**
```html
<!-- Headings -->
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet">

<!-- Body -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

| Role | Font | Weight | Size (desktop) |
|---|---|---|---|
| H1 (hero) | Plus Jakarta Sans | 800 | 56–64px |
| H2 (section) | Plus Jakarta Sans | 700 | 36–40px |
| H3 (card title) | Plus Jakarta Sans | 700 | 24px |
| Body | Inter | 400 | 16px |
| Body large | Inter | 400 | 18px |
| Caption/label | Inter | 500 | 14px |
| CTA button | Inter | 600 | 16px |

---

## Spacing System

Use Tailwind's default scale. Key breakpoints:
- Section padding: `py-20` (desktop), `py-12` (mobile)
- Container max-width: `max-w-6xl mx-auto px-6`
- Card gap: `gap-6` or `gap-8`

---

## Component Styles

### Buttons
```html
<!-- Primary CTA -->
<button class="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-full transition-all duration-200 shadow-sm hover:shadow-md">
  Get a Quote
</button>

<!-- Secondary / Outline -->
<button class="border-2 border-orange-500 text-orange-500 hover:bg-orange-50 font-semibold px-6 py-3 rounded-full transition-all duration-200">
  Learn More
</button>

<!-- Ghost / subtle -->
<button class="text-stone-600 hover:text-orange-500 font-medium transition-colors duration-200">
  View all services →
</button>
```

### Cards
```html
<div class="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md border border-stone-100 transition-shadow duration-200">
  <!-- content -->
</div>
```

### Section backgrounds (alternating)
```
Section 1 (Hero):        bg-stone-50
Section 2 (Services):    bg-white
Section 3 (About):       bg-orange-50
Section 4 (Testimonial): bg-white
Section 5 (Pricing):     bg-stone-50
Section 6 (Contact):     bg-white
Footer:                  bg-stone-900 (dark)
```

---

## Motion & Interactions (Alpine.js)

- Fade in on scroll: elements animate in as user scrolls
- Hover lifts: cards translate `-2px` on hover
- Nav: sticky with backdrop blur on scroll
- Mobile menu: slide down with smooth transition
- Testimonial: auto-cycling carousel or manual swipe
- Pricing toggle: monthly/annual switch

```js
// Fade in on scroll — Alpine + IntersectionObserver
x-data="{ visible: false }"
x-intersect="visible = true"
:class="visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'"
class="transition-all duration-500"
```

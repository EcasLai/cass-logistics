# Cass Logistics — Landing Page

A modern, responsive landing page for **Cass Logistics**, a small-medium logistics company based in Puchong, Selangor.

## Tech Stack

- **HTML5** — single-page layout
- **Tailwind CSS** — via CDN
- **Alpine.js** — reactive UI (pricing toggle, carousel, contact form, nav)
- **`<model-viewer>`** — Google's web component for the 3D fox mascot (GLB)
- **Custom CSS** — scroll animations, marquee, sticky services section
- **No build step required** — open `index.html` directly in a browser

## Project Structure

```
cass-logistics/
├── index.html               # Main page
├── assets/
│   ├── css/
│   │   └── main.css         # Custom styles
│   ├── js/
│   │   └── main.js          # Alpine data + scroll animations
│   ├── models/
│   │   └── fox.glb          # 3D fox mascot
│   ├── video/
│   │   └── showcase.mp4     # Showcase section background video
│   └── images/
│       └── mascot/          # Static mascot images
├── tailwind.config.js       # Tailwind config (for future CLI use)
└── docs/                    # Design notes
```

## Sections

1. **Hero** — headline, CTA, 3D fox model
2. **Services** — sticky scroll, 6 services one at a time
3. **Showcase** — video background with 3 transparent window panels
4. **About** — company stats + story
5. **Trusted By** — scrolling logo marquee + on-time stat
6. **How It Works** — 3-step process
7. **Pricing** — monthly/annual toggle with animated savings
8. **Contact** — address, phone, email, social links + contact form
9. **Footer** — links, social icons

## Running Locally

No installation needed. Just open the file in your browser:

```bash
# Option 1 — open directly
open index.html

# Option 2 — serve locally (avoids model-viewer CORS issues)
npx serve .
# or
python -m http.server 8080
```

Then visit `http://localhost:8080`.

> **Note:** The 3D fox model (`fox.glb`) may not load when opening `index.html` directly via `file://` in some browsers due to CORS restrictions. Use a local server for best results.

## Contact

**Cass Logistics**
No. 12, Jalan Industri 3/1, Taman IKS Puchong, 47100 Puchong, Selangor
Phone: (+60) 11-2134 1297
Email: hello@casslogistics.com

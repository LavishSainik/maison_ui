# Maison No.3 — Assignment Submission

**Submitted by:** Lavish
**Assignment:** Maison No.3 Technical + Creative Assignment

---

## Repository Structure

```
maison-assignment/
├── src/                          ← React.js App (Task 1)
│   ├── components/
│   │   ├── Navbar.jsx            ← Shared nav (animated, mobile hamburger)
│   │   └── useInView.js          ← Custom IntersectionObserver hook
│   ├── pages/
│   │   ├── ZoharetPage.jsx       ← React Page 1: Zoharet Jewelry Brand
│   │   └── MaisonAboutPage.jsx   ← React Page 2: Maison No.3 About Page
│   ├── App.jsx                   ← Router + Custom Cursor
│   ├── index.js
│   └── index.css                 ← Tailwind + global luxury styles
├── public/index.html
├── package.json
├── tailwind.config.js
└── shopify/                      ← Shopify Liquid Theme (Task 2)
    ├── layout/theme.liquid
    ├── templates/index.liquid + index.json
    ├── sections/                 ← 10 fully-schematised sections
    ├── snippets/product-card.liquid
    ├── assets/theme.css + theme.js
    └── config/settings_schema.json + settings_data.json
```

---

## Task 1 — React Pages

### Setup
```bash
npm install
npm start        # http://localhost:3000
npm run build    # production build
```

### Routes
- `/`      → **ZoharetPage** — Luxury jewellery brand (dark amber/gold)
- `/about` → **MaisonAboutPage** — Agency about page (black/cream/gold)

### Page 1 — Zoharet (/)
Dark, editorial jewellery brand. Features:
- Parallax hero with animated star emblem + large italic logotype
- Origin of the Brand — two-column layout, editorial image
- Two cinematic video placeholder sections
- Full-width philosophy quote
- Asymmetric 5+7 editorial image grid with captions
- Large typographic CTA — "More Projects"

### Page 2 — Maison No.3 About (/about)
Luxury creative agency. Features:
- Parallax hero — "LA MAISON" + circular portrait
- Selected Domains — 8 industry rows with hover animation
- Our Disciplines — sticky left title + accordion (7 disciplines)
- Clientele — dual-direction infinite marquee of brand names
- Client Reflections — 2×3 testimonial card grid
- Contact CTA + Footer

### Key Technologies
| Feature | Technology |
|---------|-----------|
| Framework | React 18 + React Router v6 |
| Animations | Framer Motion |
| Scroll triggers | Custom useInView (IntersectionObserver) |
| Styling | Tailwind CSS + custom CSS |
| Fonts | Cormorant Garamond, EB Garamond, Jost |
| Cursor | Custom CSS mix-blend-mode cursor |

### Animation Standards
- Text reveals: clip-path / y:"100%" → y:0
- Scroll reveals: opacity + translate with staggered delays
- Parallax: useScroll + useTransform
- Marquee: Framer Motion animate loop
- All transitions: cubic-bezier(0.76, 0, 0.24, 1) — luxury easing
- NO jarring, excessive or performance-heavy animations

---

## Task 2 — Shopify Liquid

### Setup
```bash
# Install Shopify CLI
npm install -g @shopify/cli @shopify/theme

# Push to development store
cd shopify/
shopify theme push --store=your-store.myshopify.com

# OR: zip the shopify/ folder and upload via
# Admin → Online Store → Themes → Add theme → Upload zip file
```

### Sections (all Shopify 2.0 compatible with full {% schema %})
| Section | Description |
|---------|-------------|
| header | Sticky nav, logo, cart/account icons, mobile hamburger menu |
| hero-banner | Full-width image hero, adjustable overlay + CTA |
| featured-products | Dynamic collection grid (2/3/4 cols) with quick-add |
| collection-grid | Asymmetric editorial 4-block image grid |
| brand-story | Dark full-bleed Craftmanship section with 2-col text |
| sort-by-type | Horizontal product type image tiles |
| journals | Blog section — featured article + sidebar |
| newsletter | Email capture with Shopify native form |
| drop-edition | Full-width "Make this yours" CTA banner |
| footer | 3-column with brand info, nav links, social |

All sections are fully editable in the Shopify Theme Customizer — images, text, colors, collections, links.

---

## Design Approach

**Zoharet** — Warm obsidian (#0d0700) base, gold accents (#C9A96E), amber editorial photography placeholders. References desert/Rajasthan jewellery aesthetics.

**Maison About** — Pure obsidian (#0A0A0A) + cream (#F5F0E8) + gold. The Disciplines section inverts to cream with botanical SVG decoration for contrast.

**Shopify** — Clean white base, charcoal typography, minimal accent. Mirrors the reference store aesthetic from the Figma screenshots.

**Typography throughout:** Cormorant Garamond (luxury serif display) + EB Garamond (editorial body) + Jost (clean geometric UI) — avoiding generic Inter/Roboto.

---

*Maison de créativité, inspired by the soul of France.*
*309 Horizon Tower, Jewel Of India, Jaipur - 302018*

# Lotfy — Demo Store (concept)

Editorial single-page Next.js demo for **Lotfy (L O T F Y)** — women's shoes & bags,
Damanhour stores, delivery across Egypt. Instagram `@lotfybags`, WhatsApp `01040005054`
(international `201040005054`). Live demo: https://lotfy-demo.vercel.app
**Demo only — no real orders/payments are processed.**
Checkout is a complete on-site flow (contact, address + map pin, governorate
shipping, COD / InstaPay / card-demo, validation) ending in a confirmation
screen with an order number; WhatsApp is only a secondary help/follow-up link.

## Run

```bash
npm install
npm run dev     # local preview
npm run build   # production build check
```

## Product images

Products reference `/products/p1.jpg` … `/products/p16.jpg` by path only
(`public/products/`). Final real photos can be dropped in / overwritten with the same
names — no code change needed, and the build succeeds even if some files are missing.
At build time of this demo only `p1.jpg`–`p12.jpg` existed (with some duplicates);
`p13.jpg`–`p16.jpg` were still to be placed.

## Prices — real vs estimated

Only **one** price is real/known; all others are **estimated** realistic EGP prices
invented for the demo (bags 850–1,850 EGP, shoes/boots/sneakers 750–1,650 EGP).
Old/strikethrough prices and discount percentages are also demo estimates.
Nothing on the site marks prices as estimated — this README is the record.

| # | Image | Category | Product (EN) | Price (EGP) | Status |
|---|-------|----------|--------------|-------------|--------|
| 1 | p1.jpg | Bags | Cream Embroidered Bag | 1,450 | **REAL** |
| 2 | p2.jpg | Bags | Burgundy Structured Tote | 1,850 | estimated |
| 3 | p3.jpg | Bags | Glitter Evening Bag | 1,350 | estimated |
| 4 | p4.jpg | Bags | Everyday Beige Crossbody | 950 | estimated |
| 5 | p5.jpg | Bags | Quilted Shoulder Bag | 1,550 | estimated |
| 6 | p6.jpg | Shoes | Pointed Elegant Heels | 1,290 | estimated |
| 7 | p7.jpg | Shoes | Comfort Leather Loafers | 1,050 | estimated |
| 8 | p8.jpg | Shoes | Ballet Flats | 750 | estimated |
| 9 | p9.jpg | Shoes | Strappy Sandals | 950 | estimated |
| 10 | p10.jpg | Boots | Leather Ankle Boots | 1,650 | estimated |
| 11 | p11.jpg | Boots | Croc Patent Boots | 1,550 | estimated |
| 12 | p12.jpg | Boots | Block-Heel Boots | 1,490 | estimated |
| 13 | p13.jpg | Sneakers | Knit Slip-On Sneakers | 1,150 | estimated |
| 14 | p14.jpg | Sneakers | White Platform Sneakers | 1,250 | estimated |
| 15 | p15.jpg | Sneakers | Retro Sneakers | 1,090 | estimated |
| 16 | p16.jpg | Sneakers | Chunky Sneakers | 1,350 | estimated |

## Features

- AR/EN toggle with full RTL/LTR switch (default Arabic)
- Animated hero: photo collage, oversized outlined LOTFY type, marquee
- Category filter (bags / shoes / boots / sneakers), live search, sort
  (featured / price ↑ / price ↓ / name)
- 16-product grid, quick-view modal, full product detail view (color swatches,
  sizes, quantity, related products)
- Cart drawer + wishlist drawer (persisted in `localStorage`), toast on add
- Sticky order/WhatsApp bar; full checkout page (email, Egyptian mobile
  validation, governorate shipping, address, map pin, COD / InstaPay /
  card-demo, promo) → confirmation screen with order number
- Instagram-grid footer section, cream/clay/burgundy editorial styling,
  Fraunces + IBM Plex Sans Arabic via Google Fonts CSS import, mobile-first

## Files

- `app/page.js` — whole store (client component: data, i18n, cart, checkout)
- `app/globals.css` — editorial design system + responsive layout
- `app/layout.js` — metadata, `lang="ar" dir="rtl"` shell

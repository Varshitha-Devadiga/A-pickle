# Ambate Uppinakayi (ಅಂಬಟೆ ಉಪ್ಪಿನಕಾಯಿ) — Sharadamma Special

A warm, scroll-storytelling single-page storefront for **Ambate Uppinakayi (ಅಂಬಟೆ ಉಪ್ಪಿನಕಾಯಿ)** — Sharadamma Special Hog Plum Pickle in Traditional Mangalore Style. Authentic traditional taste, made with love.

## Live Demo

- **Live Link:** `https://<your-github-username>.github.io/ambate-uppinakai/` *(Update with your actual GitHub Pages URL after deploying)*

## Tech Stack

- **Vite** + **React 18**
- **Tailwind CSS** (custom South Indian palette: turmeric yellow, chilli red, banana-leaf green, cream)
- **GSAP + ScrollTrigger** (pinned, scrubbed 7-stage scroll storytelling with `prefers-reduced-motion` support)
- **GitHub Actions** (automated build & deploy to GitHub Pages on push to `main`)

## Page Flow

1. **Sticky Top Bar & Hero:** Sticky `"Order Now"` button, Sharadamma Ajji holding fresh green hog plums in her open palm, **Ambate Uppinakayi** + **ಅಂಬಟೆ ಉಪ್ಪಿನಕಾಯಿ**, **Sharadamma Special** badge, and `"Scroll to see how it's made"` hint.
2. **Scroll Story (`ScrollStory`):** Pinned GSAP ScrollTrigger sequence:
   - Hog plums rest in Ajji's hand and drop onto `plate.png` with a gentle bounce as Ajji fades out.
   - Knife slices across and fruits cross-fade to `hogplum-pieces.png`.
   - `masala.png` drops from above and cross-fades to `pickle-mix.png` with a stirring wobble.
   - Mix slides into `jar.png`, cross-fades to `jar-full.png`, closes the lid, and reveals the glowing **Sharadamma Special** badge alongside Steps 1–5.
3. **Grandma's Story & Recipe Video:** Warm story about Sharadamma Ajji and responsive YouTube video embed (`PjXRgHipIYs`) captioned `"Watch Ajji make it"`.
4. **Ingredients:** Icon cards for hog plum, chilli powder, mustard, rock salt, turmeric, and gingelly oil, plus `"No preservatives, no artificial colours"`.
5. **Products, Order, Payment & Delivery:** Interactive jar selector (`250 g`, `500 g`, `1 kg`), live order summary, validated delivery form, WhatsApp ordering, UPI ID copy + QR box, and delivery info.
6. **FAQ Accordion & Footer:** Shelf life, storage, spice level, delivery time, bulk orders, WhatsApp link, and FSSAI placeholder.

## How Ordering Works

1. **Choose Jar Sizes:** Customers pick quantities (`+` / `-`) for `250 g`, `500 g`, or `1 kg` jars and see a live itemized summary and total.
2. **Fill Delivery Details:** The form validates **Full Name**, **10-digit Phone Number**, **Full Address**, and **Pincode** (with optional City and Note).
3. **Order on WhatsApp:** Clicking **Order on WhatsApp** formats a pre-filled order message (items, quantities, total, customer details, and note), encodes it with `encodeURIComponent`, and opens `https://wa.me/<whatsappNumber>?text=...` in a new tab.
4. **Confirm & Pay:** You confirm availability, price, and shipping on WhatsApp; the customer then pays via the UPI ID / QR code (`public/images/upi-qr.png`) or cash on delivery, and you pack and ship fresh. *(No backend, database, or payment gateway is required.)*

## What to Edit in `src/data/pickleData.js`

All editable text, prices, and contact details live in `src/data/pickleData.js`:

- **Brand & Hero Text:** `mainTitle`, `kannadaTitle`, `subTitle`, `englishSubtitle`, `tagline`, `heroHint`
- **Contact & Legal:** `whatsappNumber` (12-digit number with `91` country code), `fssaiNumber`, `madeBy`
- **Recipe Video:** `youtubeId`, `youtubeUrl`, `videoCaption`
- **Scroll Story Steps:** `recipeSteps` (`Step 1` through `Step 5` titles and descriptions)
- **Grandma's Story:** `story.heading` and `story.paragraphs`
- **Ingredients:** `ingredientsNote` and `ingredients` array
- **Product Sizes & Prices:** `products` (`250 g`, `500 g`, `1 kg` — set numeric `price` values instead of `null` to compute rupee totals automatically)
- **Payment & Delivery:** `payment.upiId`, `payment.note`, `delivery.region`, `delivery.time`, `delivery.shippingCharges`
- **FAQ Items:** `faqs` array (`question` and `answer`)

## Images (`public/images/`)

SVG placeholders render automatically whenever an image file is missing. Add or replace any of these PNG files in `public/images/`:

- `grandma.png`
- `hogplum.png`
- `plate.png`
- `hogplum-pieces.png`
- `masala.png`
- `pickle-mix.png`
- `jar.png`
- `jar-full.png`
- `upi-qr.png`

## Screenshots

> Add screenshots of your live site here after deployment:
>
> - Hero & Scroll Story (`docs/screenshot-hero.png`)
> - Product Cards & WhatsApp Order (`docs/screenshot-order.png`)
> - Mobile View (`docs/screenshot-mobile.png`)

## Run Locally

```bash
npm install
npm run dev
```

To build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Keep `base: '/ambate-uppinakai/'` in `vite.config.js` (or update it to match your GitHub repository name).
2. In your GitHub repository, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Push to `main` — `.github/workflows/deploy.yml` builds `dist/` and deploys automatically.

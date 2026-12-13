# Ambate Uppinakayi (ಅಂಬಟೆ ಉಪ್ಪಿನಕಾಯಿ) — Sharadamma Special

A real-time 3D product storytelling and e-commerce storefront for **Ambate Uppinakayi (ಅಂಬಟೆ ಉಪ್ಪಿನಕಾಯಿ)** — Traditional Mangalore-Style Hog Plum Pickle crafted by Sharadamma Ajji. Built with React, Three.js (`@react-three/fiber`, `@react-three/drei`), GSAP ScrollTrigger, and Tailwind CSS, with automated CI/CD deployment to GitHub Pages.

## Live Demo

- **Live Link:** `https://<your-github-username>.github.io/A-pickle/` *(Replace `<your-github-username>` with your GitHub username)*

## Tech Stack

- **React 18** + **Vite 6**
- **Three.js + React Three Fiber (`@react-three/fiber`, `@react-three/drei`)** — Fixed transparent 3D `<Canvas>` (`dpr` capped at `1.5`, ACES Filmic tone mapping, `<Environment preset="sunset" />`, baked `<ContactShadows>`, `MeshPhysicalMaterial` for glossy hog plums, metallic steel bowl, and refractive glass jar, plus instanced spice & juice particles)
- **GSAP + ScrollTrigger** — Pinned scroll-snap storytelling driving a zero-overhead `scrollStore` read every frame inside `useFrame`
- **Tailwind CSS 3** (`Playfair Display`, `Plus Jakarta Sans`, `Noto Sans Kannada`)
- **GitHub Actions** — Automated build & deploy to GitHub Pages on push to `main` (`.github/workflows/deploy.yml`)

## Features

- **Real 3D Scroll Storytelling (`src/components/three/`):**
  - **Home:** Real photo layer of Sharadamma Ajji (`public/images/grandma.png`) behind the 3D `<Canvas>` while a bunch of glossy 3D hog plums floats in her hands.
  - **The Fruit:** On scroll, the 3D bunch falls with gravity, bounces once, and splits into two hemispheres with pale flesh, seed, and instanced juice droplets as ingredient names reveal.
  - **The Spices:** Camera slowly orbits while instanced chilli red, mustard, turmeric, rock salt particles and a glossy oil drop fall around the cut pieces.
  - **Interactive 3D Order Stage:** Selecting `250 g`, `500 g`, or `1 kg` changes the piece count in the steel bowl, flies spices in, and smoothly lerps piece colours from green-yellow to deep red. Clicking **Place order** pours the pieces into the glass jar, fills it from the bottom, drops the red lid with a bounce, and reveals WhatsApp checkout actions.
- **Persistent Cart Drawer & Validated Checkout (`localStorage`):** Live cart count badge in the sticky header, add/update/remove controls, subtotal & delivery calculation, validated 10-digit phone & 6-digit pincode checkout form, pre-filled `wa.me` WhatsApp ordering, UPI ID copy + QR box, and 4-step ordering guide.
- **Accessibility & Graceful Fallbacks:** Automatically falls back to static 2D illustrations if WebGL is unsupported or `prefers-reduced-motion: reduce` is active.

## How to Add GLB Models (Optional)

By default, every 3D object (hog plums, halves with flesh & seed, lathe steel bowl, transmission glass jar & red lid) is built procedurally in `src/components/three/ProceduralModels.jsx`.

To swap in custom 3D `.glb` assets, place them in `public/models/`:
- `public/models/hogplum.glb`
- `public/models/bowl.glb`
- `public/models/jar.glb`

The loader checks for each file and lazy-loads it with `useGLTF` automatically when present.

## What to Edit in `src/data/pickleData.js`

- `whatsappNumber` and `fssaiNumber`
- `products` (`price` values for `250 g`, `500 g`, `1 kg`)
- `delivery` (`region`, `time`, `charge`, `freeAbove`, `shippingText`)
- `payment.upiId`
- `story.paragraphs`, `spicesSection`, `fruitSection`, and `faqs`

## Run Locally & Test on Phone

```bash
npm install
npm.cmd run dev -- --host
```

Build production bundle:

```bash
npm.cmd run build
```

## Deploy to GitHub Pages

1. Keep `base: '/A-pickle/'` in `vite.config.js`.
2. Enable **GitHub Actions** under **Settings → Pages → Build and deployment → Source**.
3. Push to `main` to trigger `.github/workflows/deploy.yml`.

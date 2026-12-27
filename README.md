# Jagali Mane

A single-page website for a Malnad homestay, designed for phones first. Guests see the rooms and prices, pick dates and send a ready-written booking message on WhatsApp.

Jagali Mane is a fictional homestay, built as a portfolio piece.

## What's on the page

- An opening that moves through one day on the porch, 6 am to 8 pm, as you scroll
- Three rooms with clear prices, the kitchen's menu and places nearby
- A booking form that works out nights and total, then opens WhatsApp

## What is simulated

- The homestay, rooms and prices are made up, and the pictures are made with AI.
- There is no server and no payment. WhatsApp carries the booking request.

## Pictures

Prompts and file names are in [docs/image-prompts.md](docs/image-prompts.md). Save originals in `assets-original/images`, then run `npm run images`. Any picture you have not added yet shows a plain stand-in.

## Run it

You need Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run build` | Checks types and builds into `dist` |
| `npm run preview` | Builds and serves it the way Cloudflare Workers will |
| `npm run deploy` | Deploys to Cloudflare Workers |
| `npm run images` | Puts your pictures on the site and lists any still missing |

## Deploy to Cloudflare Workers

From your computer: `npx wrangler login`, then `npm run deploy`.

From GitHub: Cloudflare dashboard > Workers & Pages > Create > Import a repository > pick `jagali-mane-homestay`. Keep the deploy command `npx wrangler deploy`. Every push to `main` redeploys.

## Reuse it for another homestay

Edit `src/content.ts` (name, rooms, prices, WhatsApp number) and the colours in `src/index.css`. Remove the sample banner in `Header.tsx` and the `noindex` tag in `index.html`.

## Built with

Vite, React, TypeScript, Tailwind v4, shadcn/ui, Motion, GSAP and Lenis.

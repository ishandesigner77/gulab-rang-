# Gulab Rang (Living Gifts)

Nursery website in Hindi and English. React 18, TypeScript, Vite, GSAP. Orders go to the nursery on WhatsApp.

## Run it on your computer

Windows: double-click `start.bat`. It installs once, then opens http://127.0.0.1:5173.

Any system:

```bash
npm install
npm run dev        # development server
npm run build      # type-check and build into dist/
npm run preview    # serve the built site
```

Needs Node.js 18 or newer.

## Deploy

Vercel and Netlify detect Vite automatically: build command `npm run build`, output folder `dist`. Pushing to `main` redeploys.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/config.ts` | Nursery WhatsApp number and the gift-wrap fee |
| `src/data/products.ts` | Every plant: name, price, light, water, pet safety. Edit prices here |
| `src/data/hi.ts` | Hindi text. Add a line `"English text": "हिंदी"` to translate any new string |
| `src/lib/` | Language, cart, WhatsApp order text, image helpers |
| `src/components/` | One file per section of the page |
| `public/images/` | Photos. Cut-outs start with `s_`, close crops with `k_` |

Pictures marked "Sample image" are illustrations, not the exact plant in stock. Replace them with real photos in `public/images/` using the same file name.

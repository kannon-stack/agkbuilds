# AGKBuilds

The website for AGKBuilds, a computer repair and custom PC build business in San Antonio, Texas, with AI and automation help for small businesses.

Live at [agkbuilds.net](https://agkbuilds.net).

## What's on the site

One page, top to bottom:

- Introduction with "Request a quote" and "Free consultation" buttons
- Services: computer repair, custom PC builds, data recovery, lockout help, websites, cleanup and upgrades
- AI and automation: business automations, AI tool setup, one-on-one lessons
- One-on-one AI lessons: steps, prices and terms, with a "Book a free call" button
- Free consultation
- Custom builds
- Recent work
- How it works, in three steps
- Discord community
- Quote request form

The site is static and has no mail server. Submitting the quote form opens an email draft in the visitor's own app, addressed to agkbuilds@gmail.com.

## Built with

React 19, Vite, Tailwind CSS 4, wouter and lucide-react, hosted as static assets on a Cloudflare Worker.

## Where things live

| Path | What it holds |
|---|---|
| `client/src/pages/Home.tsx` | Page sections and text |
| `client/src/index.css` | Colors, layout and styling |
| `client/src/components/Ascii.tsx` | ASCII logo, flames, borders and eye backdrop |
| `client/src/lib/asciiArt.ts` | The ASCII art itself |
| `client/src/components/QuoteForm.tsx` | Quote form and its choices |
| `client/src/lib/quote.ts` | Contact email and email draft text |
| `client/public/photos/` | Site photos (WebP) |
| `client/index.html` | Page title and description |
| `wrangler.jsonc` | Cloudflare Worker and domain settings |

## Run it locally

Requires [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev                # local preview with hot reload
pnpm build:static       # production build into dist/public
pnpm check              # type check
```

## Deploy

Merging to `main` publishes the site. Cloudflare Workers Builds builds it and deploys it to agkbuilds.net and www.agkbuilds.net. The build can take several minutes to start.

To deploy by hand (needs access to the Cloudflare account):

```bash
pnpm build:static
npx wrangler deploy
```

## Content guidelines

- Contact is phone, email and the quote form. The number lives in `client/src/lib/phone.ts`.
- State only promises the business has confirmed. No made-up prices, hours, reviews or warranties.
- Before adding a photo, blur serial numbers, barcodes and addresses, and remove its metadata.

## License

`package.json` declares MIT.

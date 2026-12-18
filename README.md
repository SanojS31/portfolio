# Sanoj S: portfolio

My personal site: a single page with my experience, toolkit and selected work, a
closer look at Velox (a document Q&A app that checks its own citations), and a
small "Ask about Sanoj" chat with prepared answers.

![The top of the site: the name SANOJ behind a portrait, on emerald](docs/screenshot.png)

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) with React 19 and TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4 and CSS modules
- [GSAP](https://gsap.com) with ScrollTrigger for motion
- [Simple Icons](https://simpleicons.org) for the logos
- Syne, DM Sans and DM Mono, self-hosted through `next/font`

All content is readable without JavaScript, and nothing animates for visitors
who prefer reduced motion.

## Run it locally

You need Node.js 22 and pnpm 12.

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

Other commands:

```bash
pnpm lint
pnpm typecheck
pnpm build        # stop `pnpm dev` first, they share .next
pnpm start        # serves the production build
```

## Environment variable

| Name                   | What it is for                                                                                                             |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Public address of the site, such as `https://example.com`. Used for canonical links, sharing images, robots and the sitemap. |

It is optional locally, where it falls back to `http://localhost:3000`. Set it
before a production build, because it is read at build time. To set it locally,
copy `.env.example` to `.env.local`.

## Where things are

- Text and links: `src/content/`
- Colour and font tokens: `src/app/globals.css`
- Icons and the sharing image: `src/app/icon.tsx`, `apple-icon.tsx` and `opengraph-image.tsx`

The Syne font file in `src/assets/` is used to draw those images. It is licensed
under the SIL Open Font License (`src/assets/Syne-OFL.txt`).

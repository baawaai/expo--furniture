# Regalia Home Furnishings — Expo Demo Website

Premium luxury furniture brand demo built for **Baawaai** to showcase at the [Pakistan Lifestyle Furniture Expo](https://www.plfe.com.pk/) (Expo Centre Lahore, 11–13 December 2026).

## Stack

- [Next.js](https://nextjs.org/) (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion (scroll animations)
- Unsplash imagery via `next/image`

## Features

- Hero, collections, shop, product detail pages
- About, services, reviews, and contact sections
- WhatsApp floating button and product inquiry links
- SEO metadata, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`
- Responsive navigation with mobile drawer
- Footer credit: [Website Demo by Baawaai](https://www.baawaai.com/)

## Configuration

Edit `src/lib/site.ts` to set:

- Brand copy and contact details
- `whatsapp` number (digits only, country code, no `+`)
- `url` for production deployment

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Deploy

Deploy to Vercel, Netlify, or any Node host. Image domains are configured in `next.config.ts` for Unsplash and Pexels.

---

**Created by [Baawaai](https://www.baawaai.com/)** — Websites, E-commerce & Custom Software Solutions.
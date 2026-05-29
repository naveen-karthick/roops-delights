# Roops Delights

A mobile-first Next.js ordering app for **Roops Delights** — artisan home-baked treats, served with love.

## Features

- **Customer ordering** — Browse menu, add to cart, checkout as guest or logged-in user
- **WhatsApp tracking** — Order confirmation with WhatsApp link to track status
- **Admin dashboard** — View orders and mark as pending, preparing, or delivered
- **Mock data** — Products and orders stored in JSON (ready to migrate to Postgres)
- **Mobile-first design** — Matches the navy blue brand from the logo (#153E90)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Demo Credentials

| Role   | Email                      | Password  |
|--------|----------------------------|-----------|
| Admin  | admin@roopsdelights.com    | admin123  |
| User   | demo@example.com           | demo123   |

Copy `.env.example` to `.env.local` and update credentials before deploying.

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables from `.env.example`
4. Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

> **Note:** Orders are stored in a runtime JSON file locally. On Vercel serverless, orders persist in memory per instance — migrate to Postgres for production persistence.

## Project Structure

```
src/
  app/           # Pages and API routes
  components/    # UI components
  context/       # Cart state (localStorage)
  lib/           # Store & auth helpers
  types/         # TypeScript types
data/
  store.json     # Products, categories, site config
```

## Pages

| Route              | Description              |
|--------------------|--------------------------|
| `/`                | Home                     |
| `/menu`            | Full menu with filters   |
| `/menu/[id]`       | Product detail           |
| `/cart`            | Cart & checkout          |
| `/order/[id]`      | Order confirmation       |
| `/about`           | About Roops Delights     |
| `/login`           | User sign in / register  |
| `/admin/login`     | Admin login              |
| `/admin/dashboard` | Order management         |

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS 4
- Literata + Hanken Grotesk + Great Vibes fonts

## Future

- Postgres database for orders & users
- Admin layout customization
- Payment integration

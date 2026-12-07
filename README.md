# Ledgerwise Accounting

Fictional Canadian accounting portfolio website. Next.js 15, TypeScript, Tailwind CSS 3, shadcn-style Radix UI components, React Hook Form, Zod and Resend.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run typecheck` and `npm run build` before deploying.

## Email setup

Copy `.env.example` to `.env.local`. Configure `RESEND_API_KEY`, `BOOKING_FROM_EMAIL` and `BOOKING_TO_EMAIL`. Use a verified sending domain or the Resend test sender with its permitted recipient. Never commit real secrets. The API returns an error if email is not configured; no fake confirmation is shown.

## Vercel

Import this repository, select Next.js, set the three environment variables, and deploy. No database required.

## Demo limitations

Prices, testimonials and contact details are fictional. Tax deadlines are indicative and omit public holiday adjustments. Confirm with CRA. The inquiry form does not reserve calendar slots. A secure document portal is not implemented. Add persistent rate limiting, bot protection, privacy terms, verified service details and actual scheduling before a real client launch. Site is noindex.

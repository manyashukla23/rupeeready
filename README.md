# RupeeReady

**India pricing intelligence for US products** — a short funnel that turns a US price and segment into localized INR bands, persona reactions, an AI-written PM memo, a shareable results link, and a practical “India launch readiness” view tied to payments (UPI, GST, INR).

Built as a portfolio-grade Next.js app (good fit for demos that touch **pricing**, **localization**, and **Stripe**).

---

## What it does

1. **Simulator** (`/simulator`) — Four steps: product type, customer segment, US price + billing, product name.
2. **Results** — Recommended INR **entry / sweet spot / premium** bands, naive USD→INR parity for comparison, **live ₹ slider** to see how modeled signup lift and churn risk move as you drag price, five **Indian persona** reactions, billing guidance, and UPI context.
3. **Shareable strategy links** — After the run, you land on `/r/[encoded-state]`. The slug is a URL-safe encoding of the simulator payload so recipients can open the same strategy without a database. **Copy share link** on the results page copies the full URL.
4. **Legacy query URLs** — `/results?state=...` (JSON in the query) still works for older bookmarks.
5. **PM memo** — Server-side call to **Anthropic** (`/api/memo`) using your pricing outputs; memo is shown in structured sections.
6. **India readiness checklist** — Scored checklist with Stripe-oriented hints (UPI, GST, INR presentment, etc.).
7. **Stripe (optional)** — **RupeeReady Pro** demo checkout: ₹499 one-time via **Stripe Checkout** (`/api/checkout` → `/success`).

---

## Tech stack

| Area | Choice |
|------|--------|
| Framework | [Next.js](https://nextjs.org/) 14 (App Router) |
| UI | React 18, inline design tokens + global CSS (Tailwind present in repo for tooling) |
| AI | [@anthropic-ai/sdk](https://www.npmjs.com/package/@anthropic-ai/sdk) |
| Payments | [Stripe](https://stripe.com/) Checkout |

---

## Getting started

### Prerequisites

- Node.js 18+ (20+ recommended)
- npm or pnpm

### Install

```bash
git clone https://github.com/YOUR_USERNAME/rupeeready.git
cd rupeeready
npm install
```

### Environment variables

Create **`.env.local`** in the project root (never commit it; it’s gitignored).

| Variable | Required | Purpose |
|----------|----------|---------|
| `ANTHROPIC_API_KEY` | **Yes** for AI memos | Claude API key from [Anthropic Console](https://console.anthropic.com) |
| `STRIPE_SECRET_KEY` | No | Enables **Pay with Stripe** on results (`sk_test_...` or live) |
| `NEXT_PUBLIC_APP_URL` | No | Fallback for Checkout `success_url` / `cancel_url` origin if `Origin` header is missing (e.g. some proxies) |

Example (dummy values — replace with yours):

```env
ANTHROPIC_API_KEY=sk-ant-api03-...
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm start
```

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Next.js dev server |
| `npm run build` | Production build |
| `npm start` | Serve production build |
| `npm run lint` | ESLint (Next config) |

---

## Deploying (e.g. Vercel)

1. Push the repo to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Set **Environment Variables** in the Vercel project to match `.env.local` (`ANTHROPIC_API_KEY`, and `STRIPE_SECRET_KEY` if you use checkout).
4. Set `NEXT_PUBLIC_APP_URL` to your production URL (e.g. `https://your-app.vercel.app`) so Stripe return URLs resolve correctly when needed.
5. For Stripe **webhooks** or stricter fulfillment later, add a webhook endpoint and secret in Stripe + Vercel — the current app uses hosted Checkout only.

---

## Project structure (high level)

```
src/
  app/
    page.tsx              # Landing
    simulator/page.tsx    # Wizard
    results/page.tsx      # Results via ?state=
    r/[slug]/page.tsx     # Shareable encoded state
    success/page.tsx      # Post–Stripe Checkout
    api/memo/route.ts     # Claude memo generation
    api/checkout/route.ts # Stripe Checkout session
  components/
    ResultsClient.tsx     # Main results UI (slider, share, checklist, memo)
    IndiaReadinessChecklist.tsx
    Nav.tsx
  lib/
    pricing.ts            # INR bands, lift, billing copy, memo prompt
    personas.ts           # Persona cards + reactions
    share.ts              # Encode/decode share slugs
  types/index.ts          # Shared TypeScript types
```

---

## Security & privacy

- **Do not** commit `.env.local` or API keys.
- Share links (`/r/...`) embed the simulator state in the URL; treat them like **shareable snapshots**, not secrets.
- Rotate any key that has been pasted into chat or committed by mistake.

---

## License

Private / all rights reserved — unless you add an explicit `LICENSE` file for open source.

---

Built to make **India pricing** tangible: numbers, narrative, shareability, and a credible path to **real payments** with Stripe.

# WedPlan Client

WedPlan is a wedding-services marketplace where couples discover venues, photographers, caterers and other vendors, request bookings, and vendors run their own business from a role-based dashboard. This repository holds the Next.js front end; the Express API lives in [wedplan-server](https://github.com/asmaakter2024/wedplan-server).

## Features

- **Authentication** — email/password sign-up and sign-in through Better Auth, optional Google OAuth, short-lived JWT hand-off to the API, and blocked or incomplete accounts stopped at the sign-in step.
- **Marketplace browsing** — search by name or keyword, filter by category and location, bound results by price range, and sort by price or name. Approved listings only, with premium vendors ranked first.
- **Service details** — full gallery, vendor card, pricing and an authenticated booking request flow with date and note fields.
- **Customer dashboard** — profile with avatar upload, booking requests, and transaction history.
- **Vendor dashboard** — create, edit and unpublish services with image uploads, manage incoming bookings, view transactions, and manage the subscription.
- **Admin dashboard** — platform overview, user management (role changes and blocking), service approval with availability and deletion controls, and a read-only transactions view.
- **Stripe subscriptions** — vendor Premium ($49/month) through Stripe Checkout; the plan only unlocks after the server verifies the Stripe webhook, with success/cancel return pages that never 404 or reload-loop.
- **Routing guards** — the Next.js proxy keeps guests out of `/dashboard/*` and `/signup/complete` and honours a `?next=` return path after sign-in.
- **Polish** — route-level loading skeletons, framer-motion entrance animations, toast notifications (no `alert()`), a custom 404 and error boundary, and a responsive layout from mobile to wide desktop.

## Tech stack

| Layer | Choices |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, shadcn/Base UI components, lucide-react icons |
| Animation | framer-motion (respecting `prefers-reduced-motion`) |
| Auth | Better Auth with the MongoDB adapter, `jose` JWTs for the API |
| Data | MongoDB via the Express API (`NEXT_PUBLIC_API_URL`) |
| Payments | Stripe Checkout (server-side) |
| Images | ImgBB, uploaded through the API |

## Prerequisites

- Node.js 20+
- MongoDB database (local or Atlas)
- The [wedplan-server](https://github.com/asmaakter2024/wedplan-server) API running locally or deployed

## Install

```bash
git clone https://github.com/asmaakter2024/wedplan-client.git
cd wedplan-client
npm install
cp .env.example .env      # Windows: copy .env.example .env
```

Fill in `.env` (see below), then start the API from the server repository:

```bash
cd ../wedplan-server
npm install
npm run dev               # http://localhost:5000
```

## Run locally

```bash
npm run dev               # http://localhost:3000
```

Other scripts:

```bash
npm run build             # production build
npm start                 # serve the production build
npm run lint              # ESLint
npx tsc --noEmit          # type check
```

## Environment variables

All secrets live in `.env`, which is git-ignored — only `.env.example` is committed. Never commit real keys.

| Name | Required | Purpose |
| --- | --- | --- |
| `BETTER_AUTH_SECRET` | yes | Signs Better Auth sessions; use a long random string. |
| `BETTER_AUTH_URL` | yes | Canonical app URL — `http://localhost:3000` in development, the Vercel origin in production. |
| `DB_URI` | yes | MongoDB connection string used by Better Auth. |
| `JWT_SECRET` | yes | Secret for short-lived API JWTs; must be identical to the backend's `JWT_SECRET`. |
| `NEXT_PUBLIC_API_URL` | yes | Base URL of the Express API (`http://localhost:5000` in development, the deployed API in production). |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | optional | Google OAuth credentials from the Google Cloud console. |
| `NEXT_PUBLIC_GOOGLE_AUTH_ENABLED` | optional | `true` only when Google OAuth is configured; otherwise the buttons stay hidden. |

Image uploads (`IMGBB_API_KEY`) and Stripe keys (`STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`) belong to the server repository — see its [.env.example](https://github.com/asmaakter2024/wedplan-server/blob/main/.env.example).

## Deploy to Vercel

1. Import this repository as a Next.js project.
2. Add the variables above under **Project Settings → Environment Variables**, setting `BETTER_AUTH_URL` to the production origin and `NEXT_PUBLIC_API_URL` to the deployed Express API.
3. Deploy the API (Render, Railway, a VPS…) with the same `DB_URI`, a matching `JWT_SECRET`, `CLIENT_URL` set to this app's origin, and its own Stripe/ImgBB keys.
4. Redeploy after changing any variable.

Admin accounts are not created through public sign-up: register normally, then set `role: "admin"` on that user's document from a trusted MongoDB session.

## Links

- **Live site:** `https://<your-deployment>.vercel.app` *(update after deploying)*
- **Client repository:** https://github.com/asmaakter2024/wedplan-client
- **Server repository:** https://github.com/asmaakter2024/wedplan-server

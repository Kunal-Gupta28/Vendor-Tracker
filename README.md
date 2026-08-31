# Vendor Tracker

A workflow-oriented vendor-management application for registering vendors, recording events, onboarding users, and tracking check-ins.

## Live demo

[Open the live app](https://vendor-tracker.vercel.app/)

## Features

- Vendor workflow and event tracking
- Guided setup, sign-up, sign-in, and OTP routes
- Dashboard for day-to-day activity
- Check-in flow
- Responsive interface built with reusable components and Redux state

## Tech stack

Next.js 14 · React 18 · TypeScript · Redux Toolkit · Tailwind CSS · Vercel

## Architecture

```text
src/
├── app/
│   ├── api/           # Setup, authentication, OTP, and check-in endpoints
│   ├── (auth)/        # Authentication routes
│   └── dashboard/     # Main application dashboard
├── components/        # Navbar and stepper UI
└── store/             # Redux store and event slice
```

## Run locally

```bash
git clone https://github.com/Kunal-Gupta28/Vendor-Tracker.git
cd Vendor-Tracker
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local development |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Environment variables

No environment variables are currently required for local development. If you add an external OTP, database, or email provider, put credentials in `.env.local` and document a matching `.env.example`—never commit secrets.

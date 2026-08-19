# NFT Project Tracker

Personal tracker for NFT mint dates, whitelist status, and project links. Next.js (App Router) + Prisma + SQLite.

## Getting Started

```bash
npm install
npx prisma migrate dev
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Copy `.env.example` to `.env` and fill in the values before running.

## Features

- CRUD project tracker with auto-sort by nearest deadline, status/search filters, light & dark theme
- Timezone-aware date entry (pick WL/Public mint date in EST/WST/UTC/etc., auto-converted to WIB)
- In-app notification bell + browser push notifications for upcoming/live/missed mints
- CSV export/import for backup
- `/api/webhook` endpoint for n8n to auto-update project status/notes
- `/api/reminders/run` endpoint for Telegram H-1 and mint-live pings (needs `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`)

## Scheduling reminders (`/api/reminders/run`)

This endpoint needs to be hit periodically (every ~15 min) to actually send Telegram reminders. Two ways to do it:

**Vercel Cron** — `vercel.json` includes a daily cron as a fallback, because Vercel's **Hobby plan only allows once-a-day cron jobs**. A once-daily sweep is not fine-grained enough for H-1/live pings, so if you're on Hobby, use n8n instead (below). If you're on a paid Vercel plan, edit the schedule in `vercel.json` to `*/15 * * * *`.

**n8n (recommended if you already run n8n)** — add a Schedule Trigger node (every 15 min) → HTTP Request node:
- Method: `GET`
- URL: `https://<your-deployment>/api/reminders/run`
- Header: `x-reminder-secret: <your CRON_SECRET>`

Add `?dryRun=1` to the URL to preview what would be sent without actually notifying.

## Deploying to Vercel

SQLite doesn't persist on Vercel's serverless filesystem — switch `DATABASE_URL` to a hosted Postgres connection string (e.g. Vercel Postgres or Prisma Postgres) before deploying, and re-run `npx prisma migrate deploy` against it.

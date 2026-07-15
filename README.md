# Storage Tracker

A small web app for tracking what's inside your storage boxes — search for
an item and find which box it's in, or scan a box's QR code to see what's
inside it.

## Features

- **Boxes** — create a box with a name, location, and notes. Each box gets a
  short, unique code (e.g. `AB93P8`).
- **Items** — add items to a box with quantity, category, and notes.
- **Search** — search item names/descriptions/categories across every box
  from the home page.
- **QR codes** — every box has a generated QR code encoding a direct link to
  its page (`/boxes/<code>`). Print a sticker for it from the box page.
- **Scan** — the `/scan` page uses your phone's camera to scan a box's
  sticker and jump straight to its contents, with a manual code-entry
  fallback.
- Installable as a home-screen app (PWA manifest + icon).

## Stack

- [Next.js](https://nextjs.org) (App Router, TypeScript, Server Actions)
- [Prisma](https://www.prisma.io) + SQLite (via the `better-sqlite3` driver
  adapter)
- Tailwind CSS
- `qrcode` for generating QR codes, `html5-qrcode` for scanning them

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The SQLite database
lives at `prisma/dev.db` (created automatically by the Prisma migration that
ran during `npm install`).

## Data model

- `Box`: `id`, `code` (unique, printed on the sticker/QR), `name`,
  `location`, `description`.
- `Item`: `id`, `name`, `description`, `quantity`, `category`, belongs to a
  `Box`.

Schema lives in `prisma/schema.prisma`; migrations in `prisma/migrations`.

## Deploying

`npm run build` runs `prisma migrate deploy` before `next build`, so it's
safe to use as your platform's build command directly (e.g. on Vercel,
Fly.io, Render). Set `DATABASE_URL` to point at a persistent SQLite file —
on most PaaS platforms this means attaching a persistent volume, since the
filesystem is otherwise ephemeral between deploys.

## Notes

- There's no authentication — this is meant for personal/single-household
  use on a private deployment.
- Camera-based scanning requires HTTPS (or `localhost`) per browser security
  rules.

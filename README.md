# Hearth & Heaven

**Find a Place. Feel at Home.**

Hearth & Heaven is a luxury real-estate website and interactive residence experience. The existing Vite and React application includes a procedural two-tower 3D scene, selectable floors and apartments, illustrative floor plans, drag-controlled room tours, and an email-backed viewing request API.

## Project links

- **GitHub:** [MadhavGaikwad9/hearth-haven-real-estate](https://github.com/MadhavGaikwad9/hearth-haven-real-estate)
- **Live demo:** Not deployed yet
- **Screenshots:** Add current desktop and mobile captures here after deployment.

## Features

- Existing home, property search, saved homes, property details, about, and contact pages.
- Two procedural residential towers rendered with React Three Fiber and Drei.
- Orbit, zoom, floor selection, tower selection, floor hover, and day/sunset/night scene lighting.
- Interactive apartment selection with availability, room counts, balcony count, and area.
- Illustrative, room-labeled apartment floor plans.
- Procedural living-room and bedroom tours with draggable camera controls.
- Viewing form with browser and server validation, availability checks, email receipts, and idempotent request handling.
- Bun + Elysia backend; SMTP credentials stay on the backend.
- Responsive layouts, keyboard-operable controls, lazy-loaded 3D scenes, and a 3D fallback message.

The residence inventory, pricing, availability, and floor-plan dimensions are demonstration data, not a live real-estate listing feed or construction documentation.

## Technology

| Area | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, React Router |
| 3D | Three.js, React Three Fiber, Drei |
| UI | Tailwind CSS, project CSS, Framer Motion, Lucide React |
| Booking API | Bun, Elysia, SQLite (`bun:sqlite`) |
| Email | Nodemailer over SMTP (Gmail supported) |
| Hosting | Vercel frontend; any Bun-compatible backend host with persistent storage |

## Project structure

```text
.
├── backend/
│   ├── src/                 # Elysia API, mailer, SQLite idempotency store
│   ├── test/                # Bun API tests
│   ├── .env.example
│   └── package.json
├── shared/
│   └── apartments.js        # Shared demonstration inventory
├── src/
│   ├── components/          # Existing site plus building, floor-plan, and room-tour UI
│   ├── data/                # Property listing data
│   ├── App.jsx
│   └── index.css
├── .env.example
├── package.json
└── vercel.json
```

## Requirements

- Node.js and npm for the frontend.
- Bun for the API and backend tests.
- A Gmail account with 2-Step Verification and a Gmail App Password, or another SMTP provider.

## Run locally

### 1. Install frontend dependencies

From the repository root:

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

The site runs at `http://localhost:5173`. In development, the booking form defaults to the API at `http://localhost:3001`. Copying the example is optional unless you need a custom API origin; if you do, set `VITE_API_BASE_URL` in `.env.local` and restart Vite.

### 2. Configure and run the booking API

Open a second terminal:

```powershell
Set-Location backend
Copy-Item .env.example .env
bun install
bun run dev
```

Set `SMTP_USER`, `SMTP_PASS`, and optionally `BOOKING_TO_EMAIL` in `backend/.env` before submitting a real booking. For Gmail, create an App Password in your Google Account security settings; do not use your normal Gmail password. Never commit `.env` files.

The API listens on `http://localhost:3001`; `GET /health` reports whether SMTP configuration is present without exposing credentials. Without SMTP configuration, booking requests intentionally return an error instead of showing a false success.

### 3. Run backend tests

From `backend/`:

```powershell
bun test
```

Tests use an injected mailer and do not send real email. A real email delivery check requires valid SMTP credentials and a reachable SMTP server.

## Environment variables

### Frontend (`.env.local` at the repository root)

| Variable | Required | Description |
|---|---|---|
| `VITE_API_BASE_URL` | No | Booking API origin. Defaults to same-origin; use `http://localhost:3001` locally. |

### Backend (`backend/.env`)

| Variable | Required | Description |
|---|---|---|
| `PORT` | No | API port; defaults to `3001` and uses the host-provided port when deployed. |
| `FRONTEND_ORIGINS` | No | Comma-separated allowed browser origins; defaults to `http://localhost:5173`. |
| `BOOKING_DB_PATH` | No | SQLite file path; defaults to `./data/bookings.sqlite3`. Mount persistent storage at this path in production. |
| `BOOKING_HASH_SECRET` | Recommended | Stable random secret used to HMAC booking data for idempotency. If omitted, the SMTP password is used when configured. |
| `SMTP_HOST` | No | SMTP hostname; defaults to `smtp.gmail.com`. |
| `SMTP_PORT` | No | SMTP port; defaults to `587`. Port `465` enables TLS automatically. |
| `SMTP_SECURE` | No | Set `true` for implicit TLS; otherwise port 587 uses STARTTLS. |
| `SMTP_USER` | Yes for email | SMTP/Gmail account used as sender. |
| `SMTP_PASS` | Yes for email | SMTP password or Gmail App Password. |
| `BOOKING_TO_EMAIL` | No | Team inbox for booking notifications; defaults to `SMTP_USER`. |

The API stores only an idempotency key, a keyed request hash, and processing state in SQLite; booking contact details are sent by email and are not written to that database. Set `BOOKING_HASH_SECRET` to a long, stable random value and keep it consistent across backend instances. The database file contains request metadata and must still be kept on private, persistent storage.

## Production deployment

### Frontend on Vercel

1. Import the GitHub repository into Vercel.
2. Keep the project root at the repository root.
3. Use `npm run build` and `dist` as the output directory.
4. Set `VITE_API_BASE_URL` to the deployed backend origin (for example, `https://api.example.com`).
5. Deploy and verify that the Vercel domain is included in the backend's `FRONTEND_ORIGINS`.

The existing Vite SPA rewrite in `vercel.json` should remain enabled so direct page refreshes work.

### Booking API on a Bun-compatible host

1. Deploy the `backend/` directory or configure the host's working directory as `backend`.
2. Install with `bun install` and start with `bun run start`.
3. Configure the SMTP environment variables, `FRONTEND_ORIGINS`, and `BOOKING_DB_PATH` in the host's secret/environment settings.
4. Attach persistent private storage for the SQLite database. Do not rely on an ephemeral deployment filesystem for duplicate-request records.
5. Configure the frontend's `VITE_API_BASE_URL` with the public HTTPS API origin, redeploy the frontend, then test `GET /health` and submit a real viewing request.

Email delivery and deployment are not verified until provider credentials, hosting access, and a deployed domain are configured.

## Image and 3D attribution

- The property photography is loaded from Unsplash image URLs referenced in the existing website components and property data. Confirm each image's current Unsplash license and source before commercial use.
- The building, floor-plan graphics, and room-tour furniture are original procedural geometry created in this project; no third-party GLB/GLTF model is bundled.

## Git hygiene

`node_modules`, build output, Vite/Vercel caches, environment files, and SQLite runtime data are excluded by `.gitignore`. Keep `package.json` and lockfiles tracked; do not commit credentials or runtime database files.

## Developer

**Madhav Gaikwad** · Software Developer · B.Tech CSE Student

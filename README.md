# Photograph Tickets (Unified Next.js)

This folder contains a simplified fullstack app in one directory:

- Frontend pages: `/`, `/login`, `/admin`
- Backend API routes: `/api/...`

It is ready to deploy directly on Vercel as a single Next.js project with Neon Postgres + Prisma.

## Run locally

```bash
npm install
npm run db:generate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Database setup (Neon)

1. Create a free Neon project and copy the Postgres connection string.
2. Copy `.env.example` to `.env.local`.
3. Set `DATABASE_URL` in `.env.local`.
4. Run:

```bash
npm run db:push
```

This creates tables in Neon.

## Default admin credentials

- Username: `admin`
- Password: `studiohoussem00001`

You can override them with environment variables:

- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`

## API routes included

- `GET /api/clients`
- `POST /api/clients`
- `DELETE /api/clients/:id` (admin only)
- `GET /api/clients/phone-number/:phoneNumber`
- `POST /api/admin/auth/login`
- `POST /api/admin/auth/logout`
- `GET /api/admin/auth/me`
- `GET /api/admin/auth/reservation-state`
- `POST /api/admin/auth/toggle-reservations` (admin only)

## Vercel deployment

1. Push this `photograph-next` folder to a Git repository.
2. Import the repo in Vercel.
3. Set env vars: `DATABASE_URL` (required), `ADMIN_USERNAME` (optional), `ADMIN_PASSWORD` (optional).
4. Deploy.

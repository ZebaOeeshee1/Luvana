# Luvana — Love life.

Storefront for Luvana's handmade soaps, candles and gifts, made in Bangladesh.

Built with TanStack Start (React + Vite), Tailwind CSS and PostgreSQL. Deploys to Vercel.

## Run it locally

Requirements: Node.js 22.12 or newer, and Docker Desktop (for the local database).

```sh
npm install
cp .env.example .env     # local database settings
npm run db:up            # starts PostgreSQL + Adminer in Docker (first start loads the products)
npm run dev              # http://localhost:8080
```

Edit the data (prices, products, site text) in Adminer at http://localhost:8081.
Log in with System `PostgreSQL`, Server `db`, Username `luvana`, Password `luvana`, Database `luvana`.

To wipe the local database and reload the starting data: `docker compose down -v`, then `npm run db:up`.

## Deploy to Vercel

### 1. Create a hosted PostgreSQL database

Vercel cannot reach the Docker database on your computer, so the live site needs a hosted one.
Any PostgreSQL provider works, for example:

- **Neon** — in Vercel: Project → Storage → Create Database → Neon (free tier). It adds `DATABASE_URL` for you.
- **Supabase** or another provider — copy its connection string (it must end with `?sslmode=require`).

### 2. Create the tables and starting products in it

Run this once from your computer, with the hosted connection string:

```sh
DATABASE_URL="postgres://USER:PASSWORD@HOST/DB?sslmode=require" npm run db:setup
```

On Windows PowerShell:

```powershell
$env:DATABASE_URL="postgres://USER:PASSWORD@HOST/DB?sslmode=require"; npm run db:setup
```

It is safe to re-run: it does nothing if the database is already set up.
`npm run db:setup -- --reset` deletes everything and starts fresh.

### 3. Import the project in Vercel

1. Push this repository to GitHub.
2. In Vercel: **Add New → Project**, import the repository. Leave the framework preset and
   build settings as detected — `vercel.json` already sets `npm install` and `npm run build`.
3. Under **Environment Variables**, add:

   | Name | Value | Required |
   |---|---|---|
   | `DATABASE_URL` | the hosted connection string from step 1 | Yes |
   | `LOVABLE_API_KEY` | Lovable AI gateway key, for AI soap matching | No — without it the soap finder shows budget-filtered matches |

4. Click **Deploy**.

Every push to the main branch then redeploys automatically, and pull requests get preview URLs.

### Editing live data

Use your database provider's table editor (Neon and Supabase both have one), or connect any
PostgreSQL tool (Adminer, pgAdmin, TablePlus) with the hosted `DATABASE_URL`.

## Accounts

Customers sign up with email and password at `/auth`. Passwords are hashed (scrypt) and sessions
are stored in the `sessions` table behind an httpOnly cookie. An account created with
`lovelifeluvana@gmail.com` gets the admin role automatically.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server on port 8080 |
| `npm run build` | Production build for Vercel (output in `.vercel/output`) |
| `npm test` | Run the tests |
| `npm run lint` | Lint the code |
| `npm run db:up` | Start the local Docker database |
| `npm run db:setup` | Create tables and starting data in the database at `DATABASE_URL` |

## Project layout

- `src/routes/` — pages (file-based routing)
- `src/components/store/` — storefront components (header, footer, product cards, soap finder)
- `src/lib/` — server functions, database access (`db.server.ts`) and sign-in (`auth.server.ts`)
- `db/init/` — database schema and starting data
- `public/images/` — product and site photos

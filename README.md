# SalesPulse: Sales Analytics Portal
Next.js 14 · Prisma · PostgreSQL · Recharts · Framer Motion · JWT

## Setup
1. `npm install`
2. `cp .env.example .env` and set DATABASE_URL (local Postgres or a free Supabase database) and JWT_SECRET
3. `npm run db:push` then `npm run seed`
4. `npm run dev` and open http://localhost:3000

## Logins (from seed)
- Employee: ravi@sales.com / Emp@123 (use "Employee login")
- Admin: admin@sales.com / Admin@123. Press and hold the logo for 2 seconds.
Change these passwords before you deploy.

## Change the logo
Edit `config/brand.js` (name, tagline, colours) and `components/Logo.jsx` (the SVG).

## CSV format
`date,product,category,region,quantity,amount` with a header row, e.g. `2026-12-01,Laptop,Electronics,South,2,104000`

## Deploy
Vercel + Supabase. Add DATABASE_URL and JWT_SECRET as environment variables.

# TruckLedger

TruckLedger is a Railway ready MVP starter for a trucking expense and load tracking app.

## Current MVP Features

1. Dashboard with monthly revenue, expenses, fuel, DEF, profit, and mileage totals.
2. Load tracking with loaded and empty miles.
3. Expense tracking with trucking specific categories.
4. Fuel tracking with gallons, cost, and odometer.
5. DEF tracking with gallons, cost, and odometer.
6. Receipt metadata organized by year and month.
7. Prisma schema for PostgreSQL.
8. Railway deployment config.

## Tech Stack

1. Next.js
2. React
3. TypeScript
4. Prisma
5. PostgreSQL
6. Railway

## Local Setup

Copy the example environment file.

```bash
cp .env.example .env
```

Set `DATABASE_URL` to your PostgreSQL database.

Install dependencies.

```bash
npm install
```

Generate Prisma Client.

```bash
npm run db:generate
```

Create the first migration locally.

```bash
npm run db:migrate
```

Run the app.

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Railway Setup

Create a Railway project.

Add a PostgreSQL database.

Add this app from GitHub.

Set environment variables:

```env
DATABASE_URL=
APP_URL=
NEXT_PUBLIC_APP_NAME=TruckLedger
```

Recommended Railway build command:

```bash
npm run build
```

Recommended Railway start command:

```bash
npm run start
```

Recommended pre-deploy command:

```bash
npm run db:deploy
```

## Important Storage Note

Do not store uploaded receipt files directly in PostgreSQL.

Recommended flow:

1. Upload receipt file to Cloudflare R2 or S3 compatible storage.
2. Store the file key, file URL, vendor, date, category, amount, month, and year in PostgreSQL.
3. Use the app receipt browser to organize records by month.

## Next Development Steps

1. Add authentication.
2. Replace the demo company helper with real user and company records.
3. Add Cloudflare R2 file uploads.
4. Add CSV exports.
5. Add PDF monthly reports.
6. Add trucks and trailers management screens.
7. Add Stripe subscriptions.
8. Add staging and production Railway environments.

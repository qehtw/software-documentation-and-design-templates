EDX Server (Lab 2)
===================

Quick guide to run the project locally.

Prerequisites
- Node.js >= 16
- PostgreSQL running on localhost with access to database `edx` (or update `.env`)

Setup
1. Install dependencies:
```
npm install
```

2. Generate CSV (if you need to re-create):
```
npx ts-node src/csv/generator.ts data/edx_data.csv 1200
```

3. Import CSV into DB:
```
npx ts-node src/cli.ts import data/edx_data.csv
```

Presentation (NestJS)
- Run the NestJS presentation layer:
```
node -r ts-node/register src/presentation/main.ts
```
- Visit `http://localhost:3000/samples` to see first 10 enrollments.

Verification
- Quick sample query (prints 10 rows):
```
npx ts-node src/scripts/sample_query.ts
```

Notes
- Configuration lives in `.env` (EDX_CONNECTION). The project uses TypeORM and `synchronize: true` for development.
# edx-server-node

Node.js + TypeScript server-side project for Lab 2.

Setup:

1. Install dependencies:

```bash
cd lab1/edx-node
npm install
```

2. Create a `.env` file at the project root or set environment variables. A template `.env` is included.
	Example `.env` values:

```
EDX_CONNECTION=postgres://edx:12345@localhost:5432/edx
PSQL_ADMIN=postgres
PSQL_ADMIN_PASSWORD=your_admin_password
PSQL_HOST=localhost
PSQL_PORT=5432
NEW_DB=edx
NEW_DB_USER=edx
NEW_DB_PASS=12345
```

The app loads configuration from `.env` using `dotenv`.

Usage:

- Generate CSV with >=1000 rows:

```bash
npx ts-node src/csv/generator.ts data/edx_data.csv 1200
```

- Import CSV into database:

```bash
npx ts-node src/cli.ts import data/edx_data.csv
```

Design notes:
- Uses TypeORM for data access (entities in `src/entities`).
- `DataImportService` implements business logic and depends on an `ICsvReader` interface.
- CSV generator creates a single file containing all data rows as required.

# Fortune Next API

The API serves the dashboard and module assets from the project root, authenticates users against the configured MySQL or PostgreSQL database, and scopes module data to the signed-in property. General Setup, Front Office, Financial Management, HR & Payroll, Maintenance Management, POS, Accounts Receivables, Housekeeping & Laundry, Banquets, and Materials Management support server-side relational persistence.

## Architecture

- `src/app.ts` - Express setup and static frontend hosting
- `src/routes/` - shared API route registration
- `src/modules/fo/` - Front Office routes and validation
- `src/modules/fin/` - Financial Management routes and validation
- `src/modules/hr/` - typed HR & Payroll screen models, validation, and sync routes
- `src/modules/pos/` - typed POS screen models, validation, licensing, and sync routes
- `src/modules/acr/` - typed Accounts Receivables screen models, validation, and sync routes
- `src/modules/hk/` - typed Housekeeping & Laundry screen models, validation, and sync routes
- `src/modules/bqt/` - typed Banquets screen models, validation, venue licensing, and sync routes
- `src/modules/mm/` - typed Materials Management screen models, validation, and sync routes
- `src/modules/gs/` - typed General Setup screen models, validation, and sync routes
- `src/modules/auth/`, `property/`, `users/` - account and property APIs
- `src/shared/` - middleware, database, configuration, types, and password/health services
- `prisma/schema.prisma` and `prisma/migrations/` - existing MySQL schema and migration history
- `prisma/postgres/schema.prisma` and `prisma/postgres/migrations/` - PostgreSQL/Supabase schema and migration history
- `prisma/seed.ts` - module screen catalogs and IDS administrator bootstrap
- `prisma/migrate-module-rows.ts` - idempotent backfill from the former JSON row table
- `tests/` - password, GS/FO/FIN/HR/MNT/POS/ACR/HK/BQT/MM, and relational-field validation tests

## Tenant and data model

All properties share typed relational tables for GS, FO, FIN, HR & Payroll, Maintenance, POS, ACR, Housekeeping & Laundry, Banquets, and Materials Management. Every screen row is property-scoped and uses typed columns with stable row order; dynamic room features and General Setup tax rates use related typed child tables. The API validates field types, lengths, choices, numeric limits, duplicate keys, and cross-screen references where screens define them. General Setup validates currency/designation/user references and tax-code rates. Laundry Rate Master references the property-scoped item, service, and rate-type tables. Banquets validates its setup dependencies and enforces the licensed venue count. Materials Management validates stores, inventory groups, item-code prefixes, and supplier codes. ACR's Opening Balance company code refers to an external IDS database value not represented by another ACR screen, so it is validated for its configured format and length. FO, POS, and Banquets saves enforce their configured room, outlet, and venue limits. Full-module and per-screen saves are atomic and use revisions to reject stale overwrites.

Generate the ER diagrams from the Prisma schema with `npm run prisma:erd`; it writes `prisma/ERD.md` (Mermaid) and `prisma/ERD.svg` (Graphviz).

The former `module_rows` JSON table remains in the schema as a migration source and is not used by relational module sync. On an existing installation, apply committed migrations before deploying the API:

```powershell
npm run prisma:deploy
npm run db:encrypt-gs-email-passwords
npm run db:migrate-module-rows
```

Set `GS_EMAIL_ENCRYPTION_KEY` before running the credential command. It must be a base64-encoded 32-byte key. The command encrypts existing SMTP passwords in place, is safe to rerun, and must complete before starting the updated API; the API rejects plaintext credential rows. The key is required to read or write these credentials, so store it in a secret manager in production and keep a protected backup.

The module-row backfill is idempotent per property/module, retains the legacy source rows, and skips modules that already contain relational rows. Review its output and investigate any validation error before proceeding; it does not discard or overwrite source data.

The property-module ownership migration adds a composite foreign key from each module-owned table to `property_modules`, replacing the direct property foreign key where one existed. It backfills missing property/module rows as disabled and preserves existing enabled states. The foreign key guarantees that the matching property/module row exists; module enablement is still enforced by the API.

Accounts are server-managed. Passwords are scrypt hashes; the browser receives an HttpOnly, SameSite=Strict session cookie, while the database stores only the session token hash. Each property user is linked to one property. Enabled modules are configured once per property and synchronized to its users; user forms do not assign modules individually.

## Local setup

Prerequisites: Node.js LTS and MySQL Server 8.0+. MySQL Workbench is an optional database client; it is not the database server.

1. Create a database:
   ```sql
   CREATE DATABASE fortune_next CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
2. Copy `.env.example` to `.env`. Set `DATABASE_URL`, a unique `SYNC_ADMIN_USERNAME`, a strong `SYNC_ADMIN_PASSWORD` (at least 16 characters), and `GS_EMAIL_ENCRYPTION_KEY`. Generate a key with:
   ```powershell
   node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
   ```
   Never commit `.env` or the encryption key.
3. From this `server` directory run:
   ```powershell
   npm install
   npm run prisma:generate
   npm run prisma:deploy
   npm run db:seed
   npm run db:encrypt-gs-email-passwords
   npm run db:migrate-module-rows
   npm run dev
   ```
4. Open `http://localhost:3000`. The API serves the frontend on the same origin; do not open `index.html` via `file://`.
5. The global IDS administrator signs in at `http://localhost:3000/admin/login.html` with the `SYNC_ADMIN_USERNAME` and `SYNC_ADMIN_PASSWORD` configured in `.env`. The seed command creates that account. Use **Properties** in the admin panel to create or update a property, choose an IDS edition, assign extra modules, and set activation and licence limits. Use **Data collection** to choose a property and download a module workbook in the same IDS template used by the user-side **Generate Excel** action. Exports contain the latest data saved to the server; unsaved browser drafts are not included. Disabled modules can still be exported by an IDS administrator.
6. Use **Users** in the admin panel to create property-user accounts. Each user is assigned to exactly one property; a property can have multiple users. Usernames must be unique across property-user accounts so the server can identify the assigned property at sign-in. Admins choose which of the property's enabled modules each user may access. A user needs both an individual grant and an enabled property module to use it; toggling a property module does not alter individual grants. Property users sign in at `/` with only their username and password; the server loads their assigned property. The standalone Module access and Audit logs sections are still scaffolds; module assignments are managed from each property. For property-scoped data entry, open a supported module and use **Server** to test API/database health and explicitly save or load that module. A module-level save replaces that module's server copy. General Setup, Front Office, POS, Accounts Receivables, Financial Management, HR & Payroll, Housekeeping & Laundry, Banquets, Materials Management, and Maintenance Management also have per-screen **Save and Next** actions: each validates and saves only the current screen, preserves the other screens in that module, and advances only after a successful save. On POS Menu Master, staged importer rows must be confirmed before they can be saved. Existing data replacement is confirmed and stale concurrent saves are rejected by revision checks.

`npm run build` creates the production JavaScript bundle, and `npm start` starts it. In production, set `NODE_ENV=production`, serve only over HTTPS, store secrets outside the source tree, and restrict network/database access. If the frontend is hosted on another origin, configure its exact origin in `CORS_ORIGINS` and configure cookie credentials consistently; same-origin hosting is the supported default.

## PostgreSQL/Supabase preparation

The PostgreSQL schema and migration history are maintained separately from the existing MySQL schema. Do not apply `prisma/migrations/` to Supabase. Start from `.env.postgres.example`, placing Supabase's transaction-pooler URL in `DATABASE_URL` and its direct or session-pooler URL in `DIRECT_URL`; use session mode when the direct endpoint is unreachable over IPv6, and do not use transaction mode for migrations. Copy the exact strings from Supabase Connect, including required query parameters; never commit real URLs or passwords. Validate and generate the PostgreSQL Prisma client with `npm run prisma:validate:postgres` and `npm run prisma:generate:postgres`; deploy its schema with `npm run prisma:deploy:postgres`. `npm run build:postgres` generates that client before compiling the API.

### Vercel preview deployment

Keep the Vercel project root at the repository root. `api/index.ts` handles `/api`, and `api/[...path].ts` forwards nested API paths to the Express app. Vercel serves the curated frontend files from `server/vercel-static`; the build script copies only the file types and module directories allowed by the local static middleware. `vercel.json` installs the server dependencies, builds the PostgreSQL client and API, prepares those static assets, and includes the generated Prisma query engine in the functions.

Before creating a preview, configure Vercel's private environment variables for the PostgreSQL `DATABASE_URL`, `DIRECT_URL`, `SYNC_ADMIN_USERNAME`, `SYNC_ADMIN_PASSWORD`, and `GS_EMAIL_ENCRYPTION_KEY`. Do not expose database credentials or service-role keys to browser code. Deploy a Preview first and test sign-in, admin access, and a saved client record against Supabase; do not promote it or cut over production until the checks pass. Keep the MySQL database and backup until then.

After deploying the PostgreSQL schema, `npm run db:seed:postgres` seeds the module-screen catalog and creates the IDS administrator using `SYNC_ADMIN_USERNAME` and `SYNC_ADMIN_PASSWORD` from `.env`. It hashes the application password and creates the administrator only when that username is not already an IDS administrator; rerunning it does not reset an existing password. This does not copy MySQL properties, property users, or module data. Keep the MySQL database and backup until any separately planned data transfer is complete and verified.

### Controlled MySQL-to-PostgreSQL transfer

The transfer utility reads from `MYSQL_SOURCE_URL` (or `DATABASE_URL` when it is still MySQL) and writes to `DIRECT_URL`. Before running it, make a fresh MySQL backup, stop application writes, and deploy the PostgreSQL schema. `npm run db:check-transfer-schema` generates isolated transfer clients and checks the model/foreign-key layout without contacting either database. `npm run db:transfer:mysql-to-postgres` then refuses mismatched schemas or any non-empty application table in PostgreSQL, copies rows in foreign-key order inside a transaction, verifies row counts, and leaves MySQL unchanged. It reads the live MySQL database; to transfer only from the backup, restore that backup to a separate MySQL staging database and set `MYSQL_SOURCE_URL` privately. Never paste connection URLs into chat or commit them.

Admin sessions are server-managed, HttpOnly, and do not require a property selection. Configure a private password of at least 16 characters in `.env`; do not commit or share the file.

## Current scope and production follow-up

- Server authentication, property-scoped users, activation checks, FO/POS/BQT licensing, module grants, and relational GS/FO/FIN/HR/MNT/POS/ACR/HK/BQT/MM persistence are implemented.
- Modules outside this list still use browser-local drafts and are not yet API-backed.
- Before external production rollout, add operational rate limiting, account recovery/IDS-admin password rotation, audit logging, monitoring, automated backup/restore drills, and deployment/security testing. This incremental build is not a substitute for a production security review.

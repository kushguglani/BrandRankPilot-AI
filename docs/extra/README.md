# BrandRankPilot AI — Database Package

Phase A database foundation for the approved Database Design v1.1. This package defines Prisma models, reviewed PostgreSQL migrations, local database services, platform catalogue seeds and RLS integration tests.

## Scope

Implemented in this foundation:

- Identity and tenant hierarchy: users, organisations, memberships, roles, permissions and workspaces.
- Brands and normalized domains.
- Collection runs, website crawls, page identity, immutable crawl observations and versioned extractions.
- Raw artifact metadata and canonical evidence lineage.
- Versioned audit methodologies/rules, audit runs, outcomes, findings and immutable report snapshots/artifact metadata.
- Transactional outbox, usage events and audit logs.
- Platform source-provider catalogue and draft audit methodology/rule catalogue seeds.
- Canonical domain normalization and the approved 30-day pilot raw-HTML retention helper.
- PostgreSQL RLS, least-privilege runtime roles and tenant-context helpers.

Provider-specific integration, GEO execution, competitor, recommendation and billing tables are deliberately staged for later phases.

## Prerequisites

- Docker Engine with Docker Compose.
- Node.js 22.12 or newer for Prisma ORM 7. Prisma's current requirements should be rechecked before adopting a newer major version.
- npm.

Prisma ORM 7 uses a PostgreSQL driver adapter and the `prisma.config.ts` CLI configuration. The Prisma 8 release candidate is not used in this baseline.

## Local setup

Run these commands from the repository root:

```bash
cp .env.example .env
# Replace the local-only example passwords in .env before first startup.
docker compose up -d postgres redis
```

Then install and initialize the database package:

```bash
cd packages/database
npm install
npm run db:validate
npm run db:generate
npm run db:migrate:deploy
npm run db:seed
```

The Docker entrypoint creates four separated runtime/migration roles and a dedicated `brandrankpilot_ai_shadow` database for Prisma Migrate Dev. Keep `SHADOW_DATABASE_URL` distinct from `MIGRATION_DATABASE_URL`; Prisma uses the shadow database for migration drift detection and temporary schema replay:

- `brp_migrator`: migration/seed only; it has `BYPASSRLS` and must never be used by the API or workers.
- `brp_app`: API runtime; not a superuser, table owner or `BYPASSRLS` role.
- `brp_worker`: background worker; tenant-scoped and not a `BYPASSRLS` role.
- `brp_outbox_publisher`: access only to the outbox table for cross-tenant event publication.

`DATABASE_URL` is for application runtime. `MIGRATION_DATABASE_URL` is for Prisma CLI and platform catalogue seeding only. Never expose the migration URL to application code, browser bundles or job payloads.

## Useful commands

Run from `packages/database`:

```bash
npm run db:format
npm run db:validate
npm run db:generate
npm run db:migrate:status
npm run db:seed
npm run db:studio
npm run typecheck
npm test
```

`npm run db:migrate:dev` uses the dedicated local shadow database configured in `SHADOW_DATABASE_URL` for creating a new migration during schema development. Review generated SQL and hand-author PostgreSQL-specific DDL; do not use `db push` for this project.

## RLS integration tests

The RLS test creates synthetic tenants, verifies that each tenant can only see its own brands, checks missing-context behaviour and pooled connection reuse, verifies cross-tenant writes are rejected, and checks that both API and worker roles have neither superuser nor `BYPASSRLS` privileges and do not own tenant tables.

Enable it explicitly in `.env`:

```dotenv
RLS_TESTS_ENABLED=true
```

Then run:

```bash
npm run test:rls
```

The test uses the migration URL only to create and clean synthetic fixtures and separately exercises the `brp_worker` runtime role. It requires all three of `DATABASE_URL`, `MIGRATION_DATABASE_URL` and `WORKER_DATABASE_URL`. Never point this test at a production or customer database.

## Important implementation contracts

- Application-owned IDs are generated as UUIDv7 in trusted TypeScript code with `newId()`; models intentionally have no database ID default.
- All tenant-scoped queries must execute inside `withTenantContext()` and use the supplied `tx` client exclusively. The helper verifies an active internal user and active organisation membership inside the same transaction before invoking the callback.
- Use `withOrganizationBootstrapContext()` only for the atomic first-organisation transaction (organisation + initial active membership + default workspace + owner grant); never use it for ordinary tenant operations.
- User-attributed tenant rows (brand creators, crawl requesters, audit creators, usage actors, membership inviters/grantors) reference an organisation membership through composite foreign keys; cross-tenant actor attribution is rejected by PostgreSQL.
- Clerk authentication must be validated before setting `app.current_clerk_subject`. Resolve the internal user, then verify active organisation membership and permissions in application code. `withTenantContext()` repeats the active-user and active-membership check at the database boundary. `withClerkIdentityContext()` checks that a proposed internal UUID and Clerk subject are not already linked to different identities before first-time provisioning.
- RLS is defence in depth, not a replacement for membership and permission checks.
- Migrations are append-only. Never edit a migration that has been applied to a shared environment.
- Runtime roles receive no DELETE privilege. Retention/deletion requires a separately designed, bounded service workflow.
- The seed's methodology/rule examples remain `draft`; they are not approved scoring thresholds.
- Raw HTML objects are stored outside PostgreSQL. `raw_artifacts` stores metadata, hash, tenant scope and `retention_until` (30-day pilot policy). Use `rawHtmlRetentionUntil()` when creating raw HTML artifact metadata.
- Normalize all user-supplied website domains with `normalizeDomain()` before inserting into `brand_domains`.
- Validate `page_extractions.fields` against `contracts/technical-seo-extraction.v1.schema.json` in the extraction service before persistence. The schema file is a contract; the extraction service is not implemented in this foundation.
- The source-provider catalogue is descriptive configuration. Rows marked `planned` do not mean an API integration is implemented or enabled.

## Validation status

The repository did not previously contain a Node application package or a running Docker environment. This foundation has not yet been run against PostgreSQL: validate the Prisma schema, apply the migrations to a fresh local database, and execute the RLS tests before treating this migration set as approved for shared use. Do not report tests as passing until they have been executed against PostgreSQL.

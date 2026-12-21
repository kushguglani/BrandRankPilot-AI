# AGENTS.md

## Project

BrandRankPilot AI is a multi-tenant SaaS platform for measuring and improving observed brand visibility across traditional search and AI-powered search/conversational experiences. It must provide evidence-backed insights; never promise rankings, citations, recommendations, or business outcomes.

Read `README.md` for the project overview and documentation map. Treat design documents as specifications, not proof that functionality is implemented.

## Approved architecture

- Use a modular monolith with independently scalable background workers; do not introduce microservices or infrastructure complexity without an approved decision.
- Backend: NestJS + TypeScript. ORM: Prisma. Database: PostgreSQL. Queue: Redis + BullMQ. Authentication: Clerk.
- Local-first development is the approved approach; initial recurring infrastructure budget is ₹0. Do not provision paid cloud services or incur paid API usage without explicit approval.
- Organisation is the tenant boundary. The hierarchy is Organisation → Workspace → Brand → Domain. MVP access is organisation-level; workspace-level membership restrictions are deferred.
- Organisation slugs are globally unique. A normalized domain belongs to one brand per organisation by default.
- Enforce tenant isolation in application authorization and PostgreSQL RLS. Set tenant context transaction-locally and use the Prisma transaction client for every query in that scoped operation.
- Use UUIDv7 identifiers and a transactional outbox for reliable database-to-queue publication.
- Keep provider integrations behind adapters. Verify current provider capabilities, terms, access and costs before implementation.

## Product and data principles

- Hinton Studios is a pilot candidate, not an assumed customer commitment.
- Separate collection, raw evidence, normalization, classification, scoring, diagnosis and recommendations. Preserve provenance and version lineage.
- Distinguish observed facts, provider metrics, vendor estimates and AI-generated judgements.
- Missing, failed, unavailable or unconfigured data is not zero and must not be interpreted as negative visibility.
- Keep API observations distinct from consumer-app observations. Record provider/model/configuration, prompt, locale, time, execution status and relevant limitations.
- Use structured, versioned technical SEO extraction. Retain raw HTML for 30 days during the pilot, subject to privacy, security and applicable permissions.
- Published reports retain an immutable JSON snapshot and rendered PDF/HTML artifacts. New runs create new report versions; do not overwrite published history.
- Require authorization and human approval before external or public-facing changes, including publishing content.
- Respect provider terms, privacy obligations, robots directives, crawl policies, permissions and rate limits. Never fabricate reviews, citations, endorsements or third-party evidence.
- Keep the MVP focused on the approved HLD, LLD and database design. Defer autonomous publishing and other explicitly deferred capabilities.

## Engineering workflow and boundaries

- Inspect relevant code, tests and documentation before changing them. Follow established local patterns; make the smallest coherent change.
- Keep documentation consistent with implementation. Record unresolved choices as open decisions; do not silently convert recommendations into approved decisions.
- Never invent build, test, lint, typecheck, migration or deployment commands. Discover them from the actual project manifests and tooling before use.
- Never edit an applied database migration. Create a new migration for schema changes. Do not run destructive database, Git or filesystem operations without explicit approval.
- Do not read, print, commit or modify real secrets or local environment files. Use `.env.example` with placeholders; keep credentials and customer data out of Git.
- Do not edit generated files or build outputs manually. Identify the generator and update its source instead.
- Do not bypass authentication, authorization, RLS, tenant-scoping, validation or security checks to make tests pass.
- Do not add paid services, dependencies, providers, telemetry or infrastructure without checking licensing, terms, data handling and cost, and obtaining approval where charges or external data transfer are involved.

## Verification and escalation

- Run the narrowest relevant checks first, then broader checks when appropriate. Report exactly what was and was not run; never claim validation that did not occur.
- Add or update tests for changed behaviour, especially tenant isolation, RLS, authorization, evidence lineage and failure states.
- If required commands or project tooling do not exist, say so rather than inventing them.
- If a migration may be destructive, tenant isolation cannot be demonstrated, secrets/customer data may be exposed, provider terms are unclear, or a change requires paid usage, stop and ask for approval.
- If the same test or implementation failure persists after two focused fix attempts, summarize evidence and ask for guidance rather than repeatedly guessing.

## Detailed references

Read only when relevant:
- Product, market and competitor context: `docs/01-product/`.
- Architecture and approved decisions: `docs/02-architecture/`.
- Database, tenancy, evidence and retention: `docs/03-data/`.
- Provider and source integrations: `docs/04-integrations/`.
- SEO, AEO and GEO methodology: `docs/05-audit-methodology/`.
- API contracts: `docs/06-api/`.
- Design and UX: `docs/07-design/`.
- Delivery and implementation sequencing: `docs/08-delivery/`.
- Security, operations and deployment: `docs/09-security-operations/`.

If a referenced path has not yet been created, locate the current authoritative document from `README.md`; do not assume the proposed folder structure already exists.

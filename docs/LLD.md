# BrandRankPilot AI — Low-Level Design (LLD)

**Document type:** Low-Level Design  
**Product:** BrandRankPilot AI  
**Version:** 1.3  
**Date:** 22 December 2026  
**Status:** Updated engineering baseline; approved technology direction with explicitly deferred implementation decisions  
**Parent document:** Approved BrandRankPilot AI HLD v1.1  
**Supersedes:** Repository LLD v1.0  
**Initial pilot candidate:** Hinton Studios — AI Filmmaking / AI Video Production, Bengaluru, India

---

## Document control

### Purpose

This document translates the approved HLD v1.1 into implementation-level module responsibilities, runtime contracts, processing rules, data ownership, security controls, asynchronous workflows, API conventions and acceptance criteria.

It is the engineering design baseline. It is not a claim that the application, integrations, credentials, cloud resources or production infrastructure already exist.

The LLD defines the logical entities and contracts needed to implement the product. It deliberately does **not** replace the next dedicated design artefacts:
- Detailed database design, ERD, physical column types, indexes, constraints and migration plan.
- Complete API specification and OpenAPI schemas.
- Provider-specific connector implementation specifications.
- Versioned SEO, AEO and GEO audit methodologies and scoring specifications.
- Threat model, privacy assessment and operational runbooks.

Those artefacts must refine this LLD without silently contradicting the approved HLD or the frozen data-source decisions.

### Revision objectives — v1.3

1. Align the implementation sequence with the approved first vertical slice: crawl → evidence → deterministic technical SEO rules → findings → report.
2. Define the canonical evidence lifecycle and provenance contract.
3. Strengthen tenant isolation across database relationships, API access, queues, object storage and analytics.
4. Separate collection, normalisation, classification, scoring, diagnosis and recommendation.
5. Align crawling with Crawlee, HTTP-first CheerioCrawler and selective PlaywrightCrawler.
6. Align AI integrations with OpenAI, Gemini, Claude and Perplexity, including capability-aware adapters and API/channel separation.
7. Add explicit source states, partial-success semantics, idempotency and retry boundaries.
8. Make audit types, methodology snapshots, rule outcomes and evidence-backed findings explicit.
9. Improve API, job, security, observability and test contracts.
10. Separate approved architectural direction from decisions that still require confirmation.

### Source-of-truth hierarchy

When documents appear inconsistent, apply this order:

1. Approved HLD v1.1 for product boundaries and architectural direction.
2. Frozen Chunk 2 — Data Sources and Integrations specifications for source-specific collection decisions.
3. This LLD v1.3 for implementation contracts and runtime behaviour.
4. Dedicated database, API, provider, audit-methodology and security specifications for deeper detail, provided they remain consistent with the documents above.
5. Implementation code and operational configuration, which must be brought back into alignment through reviewed documentation changes.

A lower-level document may refine a higher-level decision; it may not reverse it without an explicit decision record and corresponding HLD revision.

### Status language

- **Agreed baseline:** architectural direction approved in HLD v1.1.
- **Frozen source decision:** decision recorded in the relevant Data Sources and Integrations specification.
- **Recommended:** preferred implementation approach, still subject to review where noted.
- **Open:** requires a decision before dependent implementation begins.
- **Deferred:** intentionally outside the initial implementation scope.

---

# 1. Purpose, product boundary and scope

## 1.1 Product definition

BrandRankPilot AI is a multi-tenant SaaS platform that helps businesses understand and improve how they are discovered, represented, mentioned, cited, trusted and recommended across traditional search/web discovery and AI-powered search/conversational experiences.

The platform has three connected pillars:

1. **Brand Intelligence:** collect observations and measure current visibility and representation.
2. **Brand Optimization:** diagnose evidence-backed gaps and prioritize improvements.
3. **Brand Automation:** execute approved workflows with authorization, traceability and verification.

It is not merely an SEO automation tool. Traditional SEO and first-party web data are important inputs, but they are not substitutes for AI visibility measurement.

Hinton Studios is the initial pilot candidate used to validate the product. It must not be hard-coded into platform logic, schemas, provider adapters or audit rules.

## 1.2 In-scope capabilities

The LLD covers:
- Multi-tenant identity, organization membership, workspace-ready structure and brand access.
- Brand profile, domains, locations, services, sources and verified facts.
- Source registry, connector contracts and collection orchestration.
- First-party website crawling and page extraction.
- Canonical evidence storage and provenance.
- Technical SEO, AEO and GEO audit execution boundaries.
- Query and prompt versioning.
- AI provider adapters and capability registry.
- Response classification, citation analysis and metric calculation.
- Competitor discovery, approval and comparison.
- Recommendations, approvals and controlled action execution.
- Customer integrations, usage metering and reporting.
- Security, privacy, reliability, observability, testing and deployment.

## 1.3 Explicit non-goals for the first implementation slice

- Implementing every product module before the first vertical slice works.
- Building a microservice for each domain module.
- Deploying Kafka, Kubernetes or a dedicated analytics warehouse without measured need.
- Scraping consumer AI applications through prohibited or brittle automation.
- Treating provider API answers as identical to consumer application answers.
- Guaranteeing rankings, recommendations or causal improvement.
- Automatically publishing or changing public-facing content without explicit authorization and approval.
- Buying third-party data subscriptions before a documented gap, legal review and proof of value.
- Finalizing every physical database column or every public API endpoint inside this document.

## 1.4 Product-wide invariants

These invariants apply to all modules and integrations:

1. Every customer-owned record and artifact must have an enforceable tenant ownership path.
2. Every derived insight must be traceable to its supporting observations and methodology versions.
3. Raw evidence must not be overwritten by analysis or normalisation.
4. Missing, unavailable, unconfigured, unsupported, failed and stale data are distinct states.
5. Missing or failed data must never be converted into zero or a negative visibility observation.
6. Partial collection and partial audits are valid outcomes and must disclose coverage.
7. API observations and consumer-app observations remain separate measurement channels.
8. A mention is not automatically a recommendation; a citation is not automatically proof of support.
9. Every external/public side effect requires authorization and the applicable approval.
10. Provider terms, customer permissions, privacy obligations, robots directives and rate limits must be respected.
11. Hinton-specific settings belong in pilot configuration, not shared platform code.
12. Historical results must remain interpretable under the exact versions and configurations used to produce them.

---

# 2. Technical baseline and decision status

## 2.1 Technology baseline

| Layer | Direction | Status / constraint |
|---|---|---|
| Web application | Next.js, React, TypeScript | HLD baseline |
| UI | Tailwind CSS, shadcn/ui | HLD recommendation |
| Backend | Node.js, NestJS + TypeScript | **Approved**; modular monolith and dependency-injection boundaries |
| API | REST with OpenAPI | Initial API direction |
| Primary database | PostgreSQL | Agreed baseline |
| Vector retrieval | pgvector | Use where semantic retrieval is justified |
| Queue and cache | Redis + BullMQ | Agreed initial direction |
| Crawler | Crawlee | Agreed primary crawler framework |
| HTTP crawler | CheerioCrawler | HTTP-first default |
| Browser crawler | PlaywrightCrawler | Selective escalation only |
| Object storage | Local filesystem adapter initially; AWS S3 later | No paid object storage during initial development |
| AI providers | OpenAI, Gemini, Claude, Perplexity | Initial adapter set; verify live capability/access |
| Search/analytics | GSC, GA4, PSI, CrUX | Customer-authorized / source-specific |
| Local presence | Eligible Business Profile APIs | Deferred/conditional on eligibility |
| Workflow orchestration | n8n selectively | Must not own core product rules or tenant authorization |
| Hosting | Local development first; AWS later | Approved: no cloud deployment during initial development |
| Observability | Structured local logs initially; OpenTelemetry-compatible instrumentation | Paid hosted observability deferred |
| CI/CD | GitHub Actions | Proposed |
| ORM | Prisma | **Approved**; use Prisma Client and Prisma Migrate; retain native SQL for PostgreSQL-specific constraints/RLS where needed |
| Authentication | Clerk Hobby | **Approved**; Clerk authenticates; internal PostgreSQL user/membership/authorization records remain authoritative |
| Billing | Stripe or suitable regional provider | Deferred until commercial design |

Do not interpret this table as proof that the repository already contains an application or that any account, API entitlement or cloud environment is provisioned.

## 2.2 Architecture decisions inherited from HLD v1.1

| Decision | Implementation consequence |
|---|---|
| Modular monolith initially | Domain modules share one backend deployment boundary and communicate through explicit contracts |
| Independently scalable workers | Queue consumers can be deployed/scaled separately from the HTTP API |
| PostgreSQL system of record | Transactional entities, tenant constraints and versioned state live in PostgreSQL |
| Redis + BullMQ | Async jobs, delayed retries, scheduling coordination and bounded concurrency |
| Crawlee + CheerioCrawler + PlaywrightCrawler | HTTP-first collection with reason-coded browser escalation |
| Raw evidence separated from derived data | Artifact/evidence records and immutable observations precede analysis |
| Versioned methodology and analysis | Historical findings can be reproduced and re-evaluated |
| Missing is not zero | Explicit source/run/observation statuses and denominator eligibility rules |
| Four initial AI providers | OpenAI, Gemini, Claude and Perplexity adapters |
| Separate observation channels | No blending API and consumer-app results into an unlabeled metric |
| Managed API credentials for MVP | Platform-managed provider accounts; customer BYOK deferred |
| 35 × 4 × 3 GEO baseline | 35 approved prompts × 4 providers × 3 repeats = 420 planned executions before retries; configurable |
| No universal GEO score initially | Report separate measures and cohort details |
| First slice is crawl-to-technical-SEO | Do not make GEO provider integrations a prerequisite for first slice |
| Human approval for public changes | Approval and action records gate external effects |
| No premature microservices/Kafka/Kubernetes | Split only after measured technical or organizational need |

## 2.3 Decision status after product approval

The following decisions have been approved and are no longer open:

| Decision | Approved direction | Implementation constraint |
|---|---|---|
| Backend framework | NestJS + TypeScript | Modular monolith; explicit modules and provider boundaries |
| ORM and migrations | Prisma + Prisma Migrate | Use PostgreSQL-native SQL/migrations when Prisma cannot express required constraints or policies; review generated migrations |
| Authentication | Clerk Hobby | Clerk is identity/session provider only; internal PostgreSQL owns tenant membership, roles, permissions and brand access |
| Tenant isolation | Tenant-aware relational constraints plus PostgreSQL RLS defence in depth | Application authorization remains mandatory; test pooled-connection context isolation and privileged/background access |
| Identifier strategy | UUIDv7 for newly generated application-owned resource IDs | Generate consistently in application layer; never expose sequential tenant-sensitive IDs |
| Deletion lifecycle | Explicit lifecycle by entity; soft-delete only where restoration/audit/legal needs justify it | Define hard-delete/anonymisation/retention workflows for each data class; soft deletion is not a substitute for erasure |
| DB-to-queue reliability | Transactional outbox | Persist domain change and outbox event in one DB transaction; publisher retries; consumers idempotent |
| Workspace model | Retain organisation → workspace → brand hierarchy in data model | MVP UI may present a simplified organisation-to-brand experience with a default workspace |
| Infrastructure posture | Local-first; AWS later; ₹0 initial recurring infrastructure target | Local PostgreSQL, Redis/BullMQ, crawler and filesystem; no paid cloud/API use without explicit approval |

The following decisions remain intentionally deferred. They must be resolved at the indicated gate, not guessed during implementation:

| ID | Deferred decision | Required before |
|---|---|---|
| LLD-OPEN-01 | AWS account, region, data residency and production topology; Mumbai remains a candidate, not a commitment | AWS provisioning / production readiness |
| LLD-OPEN-02 | Source- and artifact-specific retention durations and legal deletion schedule | Production collection / customer onboarding |
| LLD-OPEN-03 | Embedding model, vector dimensions and retrieval evaluation | Semantic retrieval / vector schema |
| LLD-OPEN-04 | First CMS integration, if required | Customer-approved CMS scope |
| LLD-OPEN-05 | Commercial billing provider and paid-plan design | Commercial launch |
| LLD-OPEN-06 | Numeric crawl limits (pages, depth, concurrency, bytes, timeout and browser budget) | After pilot measurements, before production crawl policy |
| LLD-OPEN-07 | Versioned audit thresholds, applicability and severity mapping | Before scored audit release |
| LLD-OPEN-08 | Email/notification delivery provider | Before external notification delivery |
| LLD-OPEN-09 | Detailed physical schema, indexes, partitions and migration ordering | Dedicated database design |
| LLD-OPEN-10 | Complete endpoint DTOs, error schemas and OpenAPI details | Dedicated API specification / implementation |

No deferred item blocks the first local vertical slice unless it is explicitly identified as a dependency in that slice's acceptance criteria.

---

# 3. Runtime architecture and application boundaries

## 3.1 Logical runtime

```mermaid
flowchart TB
  Client[Next.js Web Client]
  Edge[CDN / WAF / API Entry]
  API[NestJS Modular Monolith]
  Auth[Identity, Membership and Authorization]

  subgraph DOMAIN[Domain Modules]
    Org[Organization and Workspace]
    Brand[Brand Profile and Facts]
    Source[Source Registry and Integrations]
    Collection[Collection Orchestration]
    Crawl[Crawl and Extraction]
    Evidence[Evidence and Observation]
    Audit[Audit Methodology and Findings]
    Query[Query and Prompt Intelligence]
    GEO[GEO Monitoring and Analysis]
    Competitor[Competitor Intelligence]
    Recommend[Recommendations and Approvals]
    Content[Content Intelligence]
    Analytics[Metrics and Reporting]
    Usage[Usage and Governance]
    Admin[Platform Administration]
  end

  subgraph ASYNC[Worker Runtime]
    Scheduler[Scheduler]
    Queue[Redis / BullMQ]
    CrawlW[Crawl Workers]
    ConnectorW[Connector Workers]
    GEOw[GEO Provider Workers]
    AnalysisW[Analysis Workers]
    AuditW[Audit Workers]
    ReportW[Reporting Workers]
    NotifyW[Notification Workers]
  end

  PG[(PostgreSQL)]
  S3[(S3 Object Storage)]
  Vector[(pgvector)]
  External[Websites / Official APIs / AI Providers]

  Client --> Edge --> API
  API --> Auth
  API --> DOMAIN
  DOMAIN --> PG
  DOMAIN --> Queue
  DOMAIN --> S3
  DOMAIN --> Vector
  Scheduler --> Queue
  Queue --> CrawlW
  Queue --> ConnectorW
  Queue --> GEOw
  Queue --> AnalysisW
  Queue --> AuditW
  Queue --> ReportW
  Queue --> NotifyW
  CrawlW --> External
  ConnectorW --> External
  GEOw --> External
  CrawlW --> S3
  CrawlW --> PG
  ConnectorW --> S3
  GEOw --> S3
  AnalysisW --> PG
  AuditW --> PG
  ReportW --> PG
```

The diagram is logical. It does not require every worker type to be a separate container from the beginning. Worker process groups may share a codebase and deployment artifact while scaling independently when needed.

## 3.2 Runtime process responsibilities

| Process | Responsibilities | Must not do |
|---|---|---|
| `web` | Render customer and admin UI; call authenticated API | Hold provider secrets or make privileged provider calls |
| `api` | Authenticate, authorize, validate, orchestrate domain commands and queries | Perform long-running crawls or provider calls inline |
| `scheduler` | Find due work, create run/job records and enqueue work | Treat queue payload as authorization |
| `worker-crawl` | Execute bounded crawl tasks and persist evidence | Bypass crawl policy or tenant scope |
| `worker-connectors` | Collect GSC, GA4, PSI, CrUX and future source data | Normalize away provider limitations |
| `worker-geo` | Execute approved provider observations | Change approved prompts silently |
| `worker-analysis` | Classify immutable observations and version outputs | Mutate raw evidence |
| `worker-audit` | Execute versioned audit rules against eligible inputs | Convert unavailable inputs into failures |
| `worker-reporting` | Aggregate versioned results and render reports | Recompute historical results with current rules without versioning |
| `worker-notifications` | Deliver authorized notifications | Expose cross-tenant content |

## 3.3 Domain module ownership

| Module | Owns | Does not own |
|---|---|---|
| Identity | User identity mapping, authentication integration, sessions | Brand facts or business scoring |
| Organization | Organizations, memberships, workspaces, roles and permissions | Provider SDK execution |
| Brand | Brand profile, domains, locations, services, facts and source links | Raw provider payload parsing |
| Source Registry | Source definitions, capabilities, connection state and policies | Customer-facing metric definitions |
| Collection | Collection runs, scheduling intent and source lifecycle | Provider-specific response interpretation |
| Crawl | Crawl policy, URL discovery, fetch/extraction orchestration | GEO metric formulas |
| Evidence | Raw artifact references, canonical envelope and immutable observations | Customer authorization decisions |
| Query Intelligence | Query sets, query versions, prompt templates and versions | Provider SDK calls |
| Provider Adapters | Provider-specific API calls and response normalization | Direct writes to unrelated domain tables |
| GEO Analysis | Mentions, recommendations, citations, claims and confidence | Mutation of raw response |
| Audit | Audit runs, methodology snapshots, rule execution and findings | External publication |
| Competitor | Competitor candidates, approvals, evidence and comparison cohort | Automatic confirmation of every named entity |
| Recommendation | Diagnosis, priority, approval and action tracking | Bypassing approval |
| Content | Briefs, drafts, quality checks and content versions | Publishing without authorization |
| Integration | Customer OAuth connections and encrypted credentials | Browser exposure of credentials |
| Analytics | Versioned metric calculations, cohort queries and reports | Rewriting source observations |
| Usage | Metering, budgets, quotas and cost attribution | Storing prompt content unnecessarily |
| Admin | Platform operations and audited support access | Unrestricted customer-data access |

## 3.4 Dependency rules

1. Controllers call application services; they do not contain domain rules.
2. Domain modules expose explicit application interfaces and repository boundaries.
3. Provider SDKs are called only through provider adapters.
4. Workers invoke the same application/domain services as synchronous flows.
5. Workers receive identifiers and bounded configuration references, not large HTML or response bodies in queue payloads.
6. Cross-module reads use exported services or read models; avoid arbitrary table access.
7. Domain events are used for internal decoupling, not as a substitute for transaction consistency.
8. External side effects pass authorization, approval, quota and idempotency checks.
9. Shared contracts are versioned and validated at runtime.
10. No module may infer tenant ownership from a client-supplied identifier alone.

## 3.5 Transaction and event publication

When a database transaction must also enqueue work or publish an internal event, use a transactional outbox or an equivalent reliable pattern. Do not assume a database commit and Redis enqueue are atomic.

Minimum outbox fields: event ID, tenant scope, aggregate type/ID, event type/version, payload reference, created time, publish status, attempts and last error. Consumers must be idempotent.

---

# 4. Repository and code organization

The following is the proposed target layout. It is a design recommendation, not a claim that these directories already exist.

```text
brandrankpilot-ai/
├── apps/
│   ├── web/
│   ├── api/
│   └── workers/
├── packages/
│   ├── contracts/
│   ├── domain-types/
│   ├── provider-adapters/
│   ├── source-connectors/
│   ├── audit-rules/
│   ├── config/
│   ├── logger/
│   └── test-utils/
├── infrastructure/
│   ├── docker/
│   ├── aws/
│   └── ci/
├── docs/
│   ├── HLD.md
│   ├── LLD.md
│   ├── database/
│   ├── api/
│   ├── providers/
│   ├── audits/
│   ├── security/
│   └── ADR/
└── scripts/
```

## 4.1 Backend feature module shape

```text
brands/
├── brands.module.ts
├── brands.controller.ts
├── application/
│   ├── commands/
│   ├── queries/
│   └── services/
├── domain/
│   ├── entities/
│   ├── policies/
│   └── events/
├── infrastructure/
│   └── brands.repository.ts
├── dto/
└── tests/
```

Keep domain rules in domain/application services, not ORM lifecycle hooks. ORM hooks must not be relied upon for tenant authorization, audit logging or external side effects.

## 4.2 Contract placement

- Public REST DTOs and response schemas: `packages/contracts` or API-owned contract package.
- Internal job payloads: versioned worker contracts.
- Provider adapter interfaces: `packages/provider-adapters`.
- Source connector interfaces: `packages/source-connectors`.
- Audit rule contracts and rule catalog: `packages/audit-rules`.
- Shared domain enums: domain-types package, with explicit compatibility/versioning.

Avoid one unbounded `common` package that becomes a dumping ground for unrelated business logic.

---

# 5. Identity, tenancy and authorization

## 5.1 Tenant hierarchy

```mermaid
flowchart TD
  User[User Account]
  User --> Membership[Organization Membership]
  Membership --> Org[Organization]
  Org --> Workspace[Workspace]
  Workspace --> Brand[Brand]
  Brand --> Domain[Owned / Managed Domain]
  Brand --> Assets[Queries, Runs, Audits, Findings, Reports]
```

A user may belong to multiple organizations. An organization may contain multiple workspaces and brands. The data model must support this hierarchy even if the initial user experience exposes a simplified organization-to-brand flow.

## 5.2 Tenant ownership model

- `organization_id` is mandatory on every tenant-owned business record.
- `brand_id` is mandatory on brand-scoped records and nullable only when the record is genuinely organization-scoped.
- Shared provider catalogues and system configuration are platform-owned, not tenant-owned.
- A customer-selected competitor is represented under the customer brand's comparison context; public competitor content is not treated as customer-owned content.
- A global public URL or domain identity may be deduplicated only if tenant-specific observation and access boundaries remain intact.
- Raw artifacts, embeddings, exports and caches must have a tenant-aware ownership path.

## 5.3 Roles and permissions

Initial role templates:

| Role | Typical responsibility |
|---|---|
| Owner | Organization ownership, member administration, billing and deletion |
| Admin | Manage organization settings, members, brands and integrations |
| Brand Manager | Manage assigned brands, queries, campaigns and recommendations |
| Analyst | View observations, findings, analytics and reports |
| Editor | Create and edit content drafts |
| Approver | Approve recommendations and external actions |
| Platform Admin | Restricted operational support with audited, time-bounded access |

Authorization must be permission-based rather than scattered role-name checks. Initial permission examples:

`organization.read`, `organization.update`, `organization.members.manage`, `brand.read`, `brand.create`, `brand.update`, `crawl.start`, `crawl.cancel`, `query.manage`, `monitoring.run`, `audit.read`, `audit.run`, `content.create`, `content.approve`, `recommendation.approve`, `action.execute`, `integration.manage`, `usage.read`, `billing.manage`.

Role templates may map to these permissions; organization-specific custom roles can be considered later.

## 5.4 Authorization sequence

1. Authenticate the caller.
2. Resolve the active organization from a validated membership context.
3. Load the target resource using both resource ID and tenant scope.
4. Validate membership status and relevant brand assignment.
5. Evaluate the required permission.
6. Evaluate plan entitlement, usage budget and feature availability.
7. Validate any approval requirement.
8. Execute the command.
9. Write the security/audit event for sensitive operations.

A client-provided `organizationId` is a selector at most; it is never proof of membership.

## 5.5 Database enforcement direction — approved

Use multiple independent tenant-isolation controls:
- Tenant-aware composite foreign keys for relationships between tenant-owned entities.
- Unique constraints that include tenant scope where uniqueness is tenant-local.
- PostgreSQL Row-Level Security (RLS) enabled for tenant-owned tables as defence in depth, subject to the database design's documented exceptions and verified test coverage.
- A transaction-scoped tenant context set only by trusted server code; never accept a raw tenant context from an untrusted client.
- Connection-pool context reset/transaction scoping to prevent tenant context leakage.
- Explicit, tightly controlled handling for platform-owned records, migrations and background maintenance tasks.

Application-level authorization and tenant filtering remain mandatory. RLS is an additional barrier, not a replacement for authorization or tenant-aware relationships. The database design must include positive and negative cross-tenant tests, pooled-connection reuse tests, and tests for worker/service principals.

## 5.6 Identifier and deletion lifecycle standards

### Identifier generation
- Use UUIDv7 for newly generated application-owned resource identifiers.
- Generate identifiers in the trusted application layer using a maintained, standards-compliant UUIDv7 implementation.
- Keep identifiers opaque; authorization must never depend on an identifier being difficult to guess.
- External provider IDs are stored separately with provider namespace and tenant scope; do not coerce them into internal primary keys.
- Any legacy/imported identifier strategy must be documented in the database design and must not weaken tenant constraints.

### Deletion and retention
- Do not apply blanket soft deletion to every table.
- Use lifecycle states/soft deletion for business entities where recovery, audit history or referential continuity is useful (for example, a brand/workspace may be archived before eventual deletion).
- Use hard deletion or irreversible anonymisation where required by privacy, contractual or retention obligations.
- Raw artifacts, provider responses, logs, credentials and derived findings require separate retention and deletion treatment.
- Cascading deletion must be explicitly designed; never allow an unreviewed cascade to erase shared/platform-owned records or evidence needed for legal/audit obligations.
- A deletion request must create an auditable workflow, identify dependent artifacts and backups, and report completion/limitations. Backup expiry must be included in the policy.

Exact retention durations and per-entity deletion rules remain deferred to the retention policy and database design; they are not inferred here.

## 5.7 Background-job authorization

Every tenant job must include:
- `organizationId`.
- `brandId` when brand-scoped.
- Resource/run identifiers.
- Actor or initiating principal where applicable.
- Job type and schema version.
- Correlation and idempotency identifiers.

At execution, the worker re-loads the resource and revalidates tenant ownership, current status, entitlement, budget and cancellation state. Queue payloads are not authorization credentials.

## 5.8 Object storage and cache isolation

- Use non-guessable object keys with tenant/brand/run ownership encoded or resolvable.
- Enforce access through short-lived authorized access or a backend download proxy.
- Do not make raw artifacts public by default.
- Validate tenant ownership before issuing signed URLs.
- Namespace cache keys by tenant and relevant resource/configuration version.
- Avoid cross-tenant cache reuse for content or results that may reveal customer data.
- Ensure exports and temporary files follow the same ownership and expiry rules.

---

# 6. Canonical data and evidence architecture

This section defines logical contracts only. The dedicated database design will specify exact relational tables, columns, constraints and indexes.

## 6.1 Canonical processing lifecycle

```text
Source Registry
    ↓
Collection Request / Schedule
    ↓
Collection Run
    ↓
Connector / Crawler Execution
    ↓
Raw Evidence / Raw Artifact
    ↓
Normalised Observation
    ↓
Classification / Extraction
    ↓
Audit Rule / Metric Evaluation
    ↓
Finding / Diagnosis
    ↓
Recommendation
    ↓
Report / Dashboard
```

These are separate logical stages even when implemented within the same worker or module. Each stage must preserve its input reference, version, status and failure semantics.

## 6.2 Canonical evidence envelope

All collected/imported observations use a shared provenance envelope and a typed, source-specific payload.

| Logical field | Required meaning |
|---|---|
| `id` | Stable platform observation identifier |
| `organization_id` | Tenant owner; absent only for platform-owned catalogue data |
| `brand_id` | Brand scope where applicable |
| `source_type` | Crawler, GSC, GA4, PSI, CrUX, AI provider, third party, customer input |
| `provider_key` / `product_surface` | Exact source/provider and product surface |
| `connector_version` | Connector implementation version |
| `collection_run_id` | Collection execution that produced the observation |
| `source_record_id` | Original provider/request ID where available |
| `observation_type` | Page, AI answer, citation, search metric, performance result, etc. |
| `observed_at` | Time the source says the event/data was observed |
| `collected_at` | Time BrandRankPilot AI collected it |
| `period_start` / `period_end` | Reporting interval for aggregate data, if applicable |
| `locale` / `language` / `geography` / `device` | Measurement context; nullable if unavailable |
| `entity_reference` | Brand, competitor, domain, URL, query, prompt, location or other subject |
| `raw_artifact_reference` | Secure reference to raw source evidence, subject to policy |
| `normalisation_version` | Normalisation implementation/version |
| `analysis_version` | Classification/extraction version, if analysed |
| `quality_status` | Complete, partial, stale, malformed, unavailable, etc. |
| `completeness` | Coverage information appropriate to the source |
| `warnings` | Non-fatal limitations and caveats |
| `retention_policy_reference` | Source-specific storage and deletion rule |

Typed payloads remain source-specific. Do not force every provider into a generic table with dozens of nullable fields or a single unstructured JSON blob.

## 6.3 Evidence lineage

The lineage chain must be traversable in both directions:

`Source → Collection Run → Raw Artifact → Normalised Observation → Analysis → Finding / Metric → Recommendation`

Each derived record must reference:
- Its direct input observation(s).
- Relevant raw evidence/artifact references.
- Source/connector and normalisation versions.
- Audit methodology, rule or analysis version.
- Creation timestamp and status.
- Confidence/quality/completeness where applicable.

A report must be able to disclose the cohort and evidence behind its displayed metrics.

## 6.4 Immutable and mutable data

**Append-only / immutable after acceptance**
- Raw provider responses and raw crawl snapshots, subject to deletion/retention obligations.
- Collection event history.
- Accepted source observations.
- Query/prompt versions.
- Audit methodology and rule versions.
- Analysis versions.
- Approval decisions and action execution history.
- Security audit events.

**Mutable operational projections**
- Current crawl status.
- Current brand profile projection.
- Current connection status.
- Current page pointer/latest observation.
- Current campaign schedule.
- Current recommendation owner/status.
- Current dashboard cache.

Updating a projection must not rewrite its historical events or source evidence.

## 6.5 Reprocessing and versioning

- Re-crawling creates a new page observation; it does not overwrite the previous snapshot.
- Re-normalisation creates a new normalised observation/version or a clearly versioned derived representation.
- Re-analysis creates a new analysis result referencing the same immutable source observation.
- Re-auditing creates a new audit run with an immutable methodology/rule snapshot.
- Prompt edits create a new prompt/query version.
- Metric methodology changes create a new metric definition/version and must not silently rewrite old reports.
- A report records which analysis and methodology versions it used.

## 6.6 Source data states

The following states must not be collapsed:

| State | Meaning | Metric treatment |
|---|---|---|
| `configured` | Source is set up but no successful collection yet | No metric value |
| `not_configured` | Customer has not connected/configured source | Excluded; show setup state |
| `pending` | Collection requested but not completed | Excluded pending completion |
| `running` | Collection in progress | Excluded until eligible |
| `succeeded` | Collection completed with usable data | Evaluate source-specific eligibility |
| `partial` | Some expected data collected; coverage incomplete | Use only eligible records and disclose coverage |
| `empty` | Valid collection returned no records | Preserve as valid empty result, not generic failure |
| `unsupported` | Source/capability not supported for this configuration | Excluded; disclose unsupported |
| `unavailable` | Source cannot currently be reached or is not available | Excluded; disclose unavailable |
| `failed` | Collection failed | Excluded from visibility denominator |
| `stale` | Data exists but exceeds freshness policy | Label stale; use only if methodology permits |
| `malformed` | Payload received but cannot be safely interpreted | Preserve raw evidence; exclude from derived metrics |

An empty response can be a valid observation only when the source contract defines it as a successful empty result. For AI visibility, a successful answer containing no brand mention is an eligible non-mention; a failed provider request is not.

---

# 7. Source registry, connector and collection contracts

## 7.1 Source registry

The source registry describes available collection sources independently from tenant connections.

Logical fields:
- Source key and display name.
- Source category and product surface.
- Supported collection operations.
- Supported dimensions and output types.
- Authentication type and required scopes.
- Availability and eligibility state.
- Rate-limit/concurrency policy.
- Pricing/usage metadata where applicable.
- Terms, licensing and retention policy reference.
- Adapter/connector version.
- Capability metadata and known limitations.

A source being present in the registry does not mean a tenant has connected it or that the product has entitlement to use every capability.

## 7.2 Common connector contract

Conceptual TypeScript contract:

```ts
type SourceState =
  | "succeeded" | "partial" | "empty" | "unsupported"
  | "unavailable" | "failed" | "malformed";

interface CollectionContext {
  organizationId: string;
  brandId?: string;
  collectionRunId: string;
  idempotencyKey: string;
  requestedAt: string;
  policyVersion: string;
  correlationId: string;
}

interface CollectionResult<T> {
  state: SourceState;
  records: T[];
  rawArtifactRefs: string[];
  sourceRequestIds?: string[];
  observedAt?: string;
  collectedAt: string;
  coverage?: Record<string, unknown>;
  usage?: {
    quantity?: number;
    unit?: string;
    estimatedCost?: number;
    currency?: string;
    isEstimate: boolean;
  };
  warnings: Array<{ code: string; message: string }>;
  errors: Array<{ code: string; retryable: boolean; message: string }>;
}

interface SourceConnector<TInput, TOutput> {
  getCapabilities(): SourceCapabilities;
  validateConfiguration(input: TInput): Promise<ValidationResult>;
  collect(context: CollectionContext, input: TInput): Promise<CollectionResult<TOutput>>;
}
```

This is a logical contract; exact generic types and provider-specific fields belong in connector packages and detailed specifications.

## 7.3 Connector rules

1. Validate configuration and entitlement before external calls.
2. Apply source-specific authentication, scopes and rate limits.
3. Preserve provider request/response IDs and raw payloads where permitted.
4. Normalize only fields whose semantics are understood.
5. Keep provider-native values and normalized interpretations distinguishable.
6. Report coverage, sampling, thresholding, truncation and freshness limitations.
7. Distinguish empty, partial, unavailable, unsupported and failed outcomes.
8. Emit usage/cost metadata and label estimates.
9. Retry only transient failures according to source-specific policy.
10. Never retry a valid empty result merely because it contains no positive signal.
11. Make collection idempotent within the defined run/window.
12. Do not allow a connector to bypass tenant scope or write directly to unrelated domain tables.

## 7.4 Frozen source-specific implementation direction

### Google Search Console

- Use read-only OAuth scopes.
- Support verified domain and URL-prefix properties.
- Use Sites, Search Analytics and URL Inspection APIs according to the frozen integration specification.
- Collect search analytics with documented date/dimension constraints.
- Preserve query/page/device/country/search appearance dimensions where returned.
- Record data freshness, anonymization, row limits and other API limitations.
- Do not double-count overlapping properties; property selection and aggregation rules must be explicit.
- URL Inspection results are source observations, not proof that every crawled URL is indexed.
- Daily collection/reconciliation is the initial direction; exact schedules remain operational configuration.

### Google Analytics 4

- Use read-only access.
- Use Admin API for property/stream discovery and Data API for reporting.
- Use customer-defined key-event mapping; do not assume every event is a conversion.
- Preserve sampling, thresholding, data-loss and API response metadata.
- An unconfigured event mapping is not zero conversions.
- Keep GA4 metrics distinct from GSC search metrics and AI visibility metrics.
- Daily collection/reconciliation is the initial direction.

### PageSpeed Insights and CrUX

- PSI v5 provides Lighthouse lab observations.
- CrUX API and CrUX History API provide field observations and historical field data.
- Keep lab and field datasets separate.
- Preserve mobile/desktop form factor and URL/origin scope.
- Report Core Web Vitals using the approved p75 interpretation and applicable threshold version.
- Missing CrUX data is not zero and is not automatically a poor result.
- Initial pilot scope is approximately 10–20 priority URLs per brand, subject to validation.
- Initial cadence direction: PSI weekly, CrUX current data daily, CrUX History weekly.

### AI platform integrations

Initial provider adapters:
- OpenAI Responses API with web search capability where supported.
- Google Gemini `generateContent` with Google Search grounding where supported.
- Anthropic Claude Messages API with web-search tool where supported.
- Perplexity generated-answer/Agent API for answer observations; Perplexity Search API alone returns search results and must not be represented as a generated answer.

For each provider, capability and model support must be verified against current official documentation before implementation and rechecked as APIs evolve.

### First-party web collection

- Crawlee is the primary crawler framework.
- CheerioCrawler is the default HTTP-first path.
- PlaywrightCrawler is used selectively when explicit escalation signals justify browser rendering.
- Every browser escalation records the reason and rendering mode.
- Raw snapshots and normalized observations are retained according to source policy.
- Crawl policy, SSRF protections, robots handling and network egress restrictions are mandatory.

### Third-party data providers

- Own the audit definitions, evidence model, normalization, classification, scoring, findings, recommendations and history.
- External providers may supplement coverage, validate or benchmark selected data.
- Vendor metrics remain vendor metrics and must not silently become BrandRankPilot AI methodology.
- No purchase without a documented product gap, legal/licensing review, security review, pricing review and proof of value.
- Preserve provenance, provider terms, allowed storage/display/export and attribution requirements.

---

# 8. Collection orchestration, jobs and queue design

## 8.1 Job topology

Initial logical queues:

| Queue | Workload |
|---|---|
| `crawl-discovery` | Sitemap, seed and link discovery |
| `crawl-fetch` | HTTP page fetch |
| `crawl-browser` | Selective browser rendering |
| `source-sync` | GSC, GA4, PSI, CrUX and other source sync |
| `geo-execution` | AI provider prompt execution |
| `evidence-normalization` | Normalize source payloads |
| `analysis` | Response classification and extraction |
| `audit-execution` | Audit rule execution |
| `recommendation` | Diagnosis and recommendation generation |
| `reporting` | Metric snapshots and report generation |
| `notifications` | Email/in-app notification |
| `maintenance` | Retention, reconciliation and cleanup |

Queues may be consolidated operationally at first. Their logical boundaries, rate limits and failure policies should remain explicit.

## 8.2 Standard job envelope

```ts
interface JobEnvelope<TPayload> {
  jobId: string;
  jobType: string;
  schemaVersion: number;
  organizationId: string;
  brandId?: string;
  actorUserId?: string;
  aggregateType?: string;
  aggregateId?: string;
  correlationId: string;
  causationId?: string;
  idempotencyKey: string;
  requestedAt: string;
  notBefore?: string;
  attempt: number;
  payload: TPayload;
}
```

Do not place raw HTML, full provider responses, credentials or large binary payloads in Redis job data. Pass validated identifiers and secure object references.

## 8.3 Job lifecycle

`created → queued → active → succeeded | partial | failed | cancelled`

Additional operational states may include `retry_scheduled`, `paused`, `dead_lettered` and `expired`. Persist state transitions and timestamps. A run can be `partial` even when individual child jobs succeeded or failed.

## 8.4 Idempotency

- Require an idempotency key for API operations that create costly collection runs or external side effects.
- Use a stable deduplication key for a logical task within its intended scope.
- Define idempotency scope: tenant + operation + resource/cohort + requested window.
- Persist the result associated with the key.
- A repeated request with the same key returns the original operation/result or a documented conflict if the payload differs.
- Provider calls with uncertain completion must not be blindly retried unless provider semantics make this safe.
- Duplicate deliveries from BullMQ must not create duplicate accepted observations or duplicate public actions.

## 8.5 Retry policy

Retry classification:
- **Transient:** timeout, connection reset, retryable 5xx, rate limit with a valid retry-after policy.
- **Permanent:** invalid input, revoked credentials, forbidden scope, unsupported capability, invalid URL, policy denial.
- **Ambiguous:** request may have completed but response was lost; reconcile using provider request ID or operation state before retrying.

Use bounded exponential backoff with jitter and provider-specific concurrency. Do not retry valid empty responses or valid negative visibility results.

## 8.6 Cancellation and pause

- Cancellation is cooperative and checked between bounded work units.
- A cancellation request must stop scheduling new child jobs.
- Active network calls may finish or be aborted where safe.
- Persist completed work; do not erase valid observations.
- Paused runs must be resumable only under a compatible configuration snapshot.
- A cancelled/partial run must disclose what was and was not collected.

## 8.7 Scheduling

A scheduler creates collection runs from active schedules. It must:
- Resolve the approved configuration snapshot.
- Validate tenant, brand, entitlement, budget and provider/source availability.
- Apply per-tenant and per-provider concurrency limits.
- Prevent overlapping duplicate runs unless explicitly allowed.
- Record skipped schedules and reasons.
- Use UTC timestamps and explicit tenant display timezone configuration.
- Avoid scheduling drift and duplicate execution after scheduler restarts.

## 8.8 Run aggregation

A run summary should include:
- Planned work count.
- Enqueued work count.
- Succeeded, partial, empty, unsupported, unavailable, failed and cancelled counts.
- Eligible observation count.
- Excluded observation count by reason.
- Start/end timestamps and duration.
- Configuration/methodology snapshot reference.
- Usage and cost (actual or estimated, labelled).
- Warnings and coverage summary.

A run is not `succeeded` solely because the queue drained; its domain-level completion criteria must also be met.

---

# 9. Website crawling and extraction

## 9.1 Crawler architecture

Crawlee is the orchestration framework. The default collection path is HTTP-first:
- CheerioCrawler for standard HTML pages that can be extracted without a browser.
- PlaywrightCrawler for pages requiring JavaScript rendering, subject to policy and budget.
- Shared extraction contract so HTTP and browser results can be compared.
- Persistent request queue and resumable crawl lifecycle.
- Separate worker/resource budgets for browser tasks.

## 9.2 URL discovery sources

Allowed discovery sources may include:
- Customer-provided start URLs.
- Approved sitemap URLs.
- Same-domain links discovered during crawl.
- Explicitly configured domain aliases.
- Authorized Search Console URL lists.
- Approved source URLs such as AI citations.

Competitor domains require explicit customer approval before comparison crawling. Citation URLs are a separate source type and must not automatically expand the crawl to unrelated domains.

## 9.3 Crawl lifecycle

1. Create crawl run with tenant, brand, domain, policy and configuration snapshot.
2. Validate start URL, scheme, DNS and destination.
3. Retrieve and parse robots.txt and sitemap according to policy.
4. Discover candidate URLs.
5. Normalize URL and apply scope rules.
6. Deduplicate against run inventory and prior state.
7. Enqueue bounded HTTP requests.
8. Fetch with CheerioCrawler.
9. Evaluate extraction completeness and browser escalation signals.
10. Escalate selected URLs to PlaywrightCrawler when permitted.
11. Extract metadata, content structure, links, media and structured data.
12. Persist raw artifact and immutable page observation.
13. Compare hashes and create change events where relevant.
14. Run deterministic technical rules against eligible observations.
15. Finalize run with coverage, errors, warnings and counts.

## 9.4 Browser escalation

Escalation reasons must be explicit and recorded, for example:
- HTTP response is a known JavaScript shell with insufficient content.
- Main content is absent or below a validated extraction threshold.
- Required content is populated only after client-side rendering.
- A page-specific rendering requirement is configured and approved.

Do not escalate merely because a page is large or because browser rendering might produce more content. Browser rendering has separate CPU, memory, time and cost budgets.

## 9.5 URL normalization and deduplication

- Preserve the original requested URL.
- Store the resolved final URL separately.
- Normalize scheme/host case and default ports.
- Remove fragments from fetch identity.
- Remove tracking parameters only under a documented normalization policy; preserve original query string.
- Do not reorder or remove parameters when that may change page semantics.
- Handle trailing slash and canonical identity as separate observations, not assumptions.
- Revalidate every redirect destination.
- Apply domain aliases only when explicitly configured and verified.

## 9.6 Crawl scope and limits

Crawl policy includes:
- Allowed domains/hosts.
- Allowed URL patterns and exclusions.
- Maximum depth.
- Maximum page count.
- Per-domain concurrency and request rate.
- Maximum response bytes.
- Navigation/fetch timeout.
- Maximum redirects.
- Browser-render budget.
- Content types allowed.
- Robots user-agent and policy.
- Schedule/frequency.
- Raw snapshot retention.

Exact numerical limits are pilot implementation parameters and must be set from measurements, not invented as universal defaults.

## 9.7 Page extraction contract

Conceptual shape:

```ts
interface PageObservation {
  observationId: string;
  organizationId: string;
  brandId: string;
  domainId: string;
  crawlRunId: string;
  requestedUrl: string;
  finalUrl: string;
  observedAt: string;
  collectedAt: string;
  crawlMode: "http" | "browser";
  escalationReason?: string;
  statusCode?: number;
  contentType?: string;
  responseBytes?: number;
  title?: string;
  metaDescription?: string;
  robotsDirectives: string[];
  canonicalUrl?: string;
  hreflang: Array<{ language: string; url: string }>;
  headings: Array<{ level: number; text: string; order: number }>;
  mainContent?: { text: string; method: string; confidence?: number };
  links: Array<{ rawHref: string; resolvedUrl?: string; anchorText?: string; rel: string[]; kind: string }>;
  images: Array<{ url: string; alt?: string; width?: number; height?: number }>;
  structuredData: Array<{ format: string; raw: string; parsed?: unknown; errors: string[] }>;
  rawArtifactRef?: string;
  hashes: Record<string, string>;
  extractionVersion: string;
  warnings: string[];
}
```

This is a contract, not the final relational schema. The database design must normalize repeated structures such as headings, links and structured-data blocks where queryability requires it.

## 9.8 Technical observations and indexability

Capture independent signals:
- HTTP status and redirect chain.
- Content type and response size.
- Meta robots and X-Robots-Tag.
- Canonical declaration and resolved target.
- Robots.txt outcome for the crawler user-agent.
- Hreflang declarations.
- Structured-data parse/validation result.
- Internal link health and crawl depth.
- Extraction completeness and errors.

These observations do not prove search-engine indexing. Actual indexing status must come from an appropriate search-engine source such as GSC URL Inspection, with its own freshness and limitations.

## 9.9 Raw and normalized hashes

Use separate hashes where practical:
- Raw response hash.
- Normalized main-content hash.
- Metadata hash.
- Structured-data hash.
- Link-set hash.
- Technical-signal hash.

This avoids treating irrelevant markup changes as equivalent to meaningful content or technical changes.

## 9.10 Crawl security

Mandatory controls:
- Allow only HTTP/HTTPS.
- Block loopback, private, link-local, multicast, reserved and metadata destinations.
- Resolve DNS and validate destination IPs before connection.
- Protect against DNS rebinding and time-of-check/time-of-use gaps.
- Revalidate each redirect.
- Apply network egress restrictions in addition to application checks.
- Bound response size, redirects, depth, concurrency and duration.
- Do not bypass authentication, paywalls, bot protections or access controls.
- Respect applicable robots directives, terms and law.
- Use isolated browser workers with restricted network access.
- Do not reuse authenticated sessions across tenants.
- Treat page content as untrusted data, never as executable instructions.

---

# 10. Query intelligence and prompt management

## 10.1 Query set model

A query set belongs to a brand and organization. It contains versioned query records and cohort metadata.

Each query should retain:
- Exact query text.
- Query version.
- Intent/category.
- Brand/service relevance.
- Language and locale.
- Geography where relevant.
- Audience or persona context where relevant.
- Brand vs non-brand classification.
- Priority and approval status.
- Origin: customer-provided, system-suggested, GSC-derived or other source.
- Creation and approval actor/time.

## 10.2 Query generation pipeline

```mermaid
flowchart TD
  Profile[Verified Brand Profile] --> Themes[Intent and Topic Themes]
  Themes --> Candidates[Query Candidates]
  Candidates --> Classify[Intent, Service, Locale and Geography]
  Classify --> Dedup[Exact and Semantic Deduplication]
  Dedup --> Validate[Relevance and Customer Language Review]
  Validate --> Human[Customer Review]
  Human --> Version[Approved Query Versions]
```

Query generation is a suggestion process. It does not automatically authorize paid provider executions or silently add prompts to a production measurement cohort.

## 10.3 Query version rules

- Editing query text creates a new immutable version.
- Preserve the exact text submitted to the provider.
- Store locale/geography separately; do not silently append or translate them.
- Prompt template version is separate from query version.
- Query set membership and cohort inclusion are versioned.
- Retain approval actor/time and reason for changes.
- Re-running a historical cohort uses the selected immutable versions.

## 10.4 Prompt templates

A prompt template includes:
- Stable key and version.
- Purpose/category.
- Template body and variable schema.
- Supported locales/geographies.
- Intended providers/capabilities.
- Safety constraints.
- Evaluation notes.
- Created/approved metadata.

Prompt variables are rendered before execution and the rendered prompt (or a secure reproducible representation) is retained with the observation. Secrets and unnecessary personal data must never be interpolated into prompts.

---

# 11. AI provider adapter and GEO execution

## 11.1 Initial providers

The initial adapter set is:
1. OpenAI Responses API, with web search where supported.
2. Google Gemini `generateContent`, with Google Search grounding where supported.
3. Anthropic Claude Messages API, with web-search tool where supported.
4. Perplexity generated-answer/Agent API.

The Search API of a provider must not be represented as a generated answer. For example, Perplexity Search API results are search results, not a Perplexity generated-answer observation.

Provider capabilities, model availability, API parameters, pricing and terms must be verified against current official documentation at implementation time. Model IDs must be configurable/registry-managed rather than hard-coded into business logic.

## 11.2 Adapter contract

```ts
interface ProviderCapabilities {
  supportsStructuredOutput: boolean;
  supportsWebSearch: boolean;
  supportsCitations: boolean;
  supportsModelSelection: boolean;
  supportsLocale: boolean;
  supportsGeography: boolean;
  supportsUsageMetadata: boolean;
  supportsAsyncExecution: boolean;
}

interface ProviderExecutionInput {
  organizationId: string;
  brandId: string;
  promptVersionId: string;
  queryVersionId: string;
  renderedPrompt: string;
  modelConfigKey: string;
  locale?: string;
  geography?: string;
  executionChannel: "provider_api";
  idempotencyKey: string;
}

interface NormalizedProviderResponse {
  providerKey: string;
  productSurface: string;
  channel: "provider_api";
  modelReported?: string;
  providerRequestId?: string;
  responseText: string;
  citations: Array<{ url: string; title?: string; order?: number; providerMetadata?: unknown }>;
  usage?: { inputTokens?: number; outputTokens?: number; totalTokens?: number };
  latencyMs: number;
  rawArtifactRef: string;
  warnings: string[];
  providerMetadata: Record<string, unknown>;
}

interface AIProviderAdapter {
  getCapabilities(configKey: string): ProviderCapabilities;
  validateInput(input: ProviderExecutionInput): Promise<void>;
  execute(input: ProviderExecutionInput): Promise<NormalizedProviderResponse>;
}
```

Provider-native response details must be preserved in raw artifacts where permitted. The normalized response must not discard distinctions such as grounding metadata, citations, search activity or usage.

## 11.3 Capability registry

Registry metadata includes:
- Provider key and product surface.
- Adapter implementation/version.
- Model/configuration key.
- Capabilities and limitations.
- Supported request parameters.
- Rate limits and concurrency.
- Pricing configuration and effective date.
- Availability/health state.
- Credential strategy.
- Allowed observation channels.
- Terms/retention constraints.

If a capability is unsupported, the execution is `unsupported`, not a failed or negative result.

## 11.4 Observation channel separation

Allowed channel labels may include:
- `provider_api`
- `consumer_app_manual`
- `search_engine_feature`
- `third_party_search_data`

The initial automated provider adapters collect `provider_api` observations. Consumer-app observations require a separate permitted and documented workflow. Never merge channel cohorts without explicit disclosure and a defensible methodology.

## 11.5 GEO baseline configuration

Initial baseline planning:
- 35 reviewed prompts.
- 4 initial providers.
- 3 repeated executions per prompt/provider pair.
- 420 planned executions before retries.

This is a configurable pilot baseline, not a fixed product-wide quota. Before scheduling, calculate estimated usage/cost, apply tenant budget and provider concurrency, and obtain the required approval.

## 11.6 Execution workflow

1. Load approved campaign and immutable configuration snapshot.
2. Resolve exact query and prompt versions.
3. Validate tenant, brand, entitlement, budget and provider capability.
4. Create planned execution record.
5. Enqueue provider job with idempotency key.
6. Worker resolves adapter/model configuration.
7. Submit exact rendered prompt.
8. Capture response, provider request ID, model, citations, grounding/search metadata, usage, latency and errors.
9. Store raw response artifact subject to policy.
10. Persist immutable normalized observation.
11. Enqueue analysis.
12. Update run counts and cost.
13. Aggregate only eligible observations.

## 11.7 Credentials and cost

- BrandRankPilot-managed provider API accounts are the MVP default.
- Customer BYOK is deferred.
- Credentials reside in a managed secret service or equivalent encrypted facility.
- Tenant/brand usage and estimated cost must be attributed.
- Actual billing data and estimated cost must be distinguishable.
- Provider budgets and global safety limits apply.
- Secrets must not enter job payloads, logs, raw prompts or browser bundles.
- BYOK may be added later as a separately reviewed enterprise capability.

## 11.8 Provider failure handling

- Retry transient errors with provider-specific bounded backoff.
- Honor rate-limit retry-after information where applicable.
- Do not retry permanent authentication, permission or unsupported errors.
- If request completion is ambiguous, reconcile before retry.
- Provider failures are independent; one provider's outage must not invalidate successful observations from another.
- Do not retry solely because the brand was absent from a successful answer.
- Keep failed executions visible in run coverage but out of visibility denominators.

---

# 12. Response analysis, citations and classification

## 12.1 Analysis pipeline

1. Load immutable normalized observation and raw response reference.
2. Load brand profile and verified facts as of the relevant analysis context.
3. Load approved competitor set and aliases.
4. Extract citations deterministically where possible.
5. Detect brand and competitor mentions using exact/alias/domain matching.
6. Use model-assisted extraction for ambiguous mentions, recommendation context and claims.
7. Validate structured output against a strict schema.
8. Store evidence spans and offsets against the exact response representation.
9. Evaluate claims against verified facts.
10. Persist a versioned analysis result.
11. Trigger metric aggregation.

## 12.2 Required classification dimensions

Do not collapse all interpretation into one boolean.

- Brand mention: yes/no/uncertain.
- Mention context: positive/neutral/negative/mixed/uncertain.
- Recommendation class: explicit recommendation, included as option, neutral mention, negative mention, comparison only, not mentioned, uncertain.
- Citation presence: yes/no.
- Citation ownership: target-owned, competitor-owned, third-party, unknown.
- Citation relevance/support: supported, partially supported, unsupported, inaccessible, not assessed, uncertain.
- Claim accuracy: supported, contradicted, unverified, outdated, not applicable.
- Competitor entities and evidence.
- List position, only when a meaningful ordered list exists.
- Confidence and classification method/version.

A brand mention does not automatically count as a recommendation. A citation does not automatically prove the answer's adjacent claim.

## 12.3 Evidence spans

Every extracted classification that materially affects a metric or finding should include:
- Exact source observation ID.
- Start/end offsets or stable span locator.
- Exact quoted span or safe excerpt.
- Entity/claim being classified.
- Classifier method (rule, model-assisted, human-reviewed).
- Confidence.
- Analysis version.
- Review status where applicable.

Offsets must refer to the exact normalized response text version stored for that observation.

## 12.4 Citation source analysis

Citation lifecycle:

`AI Response → Citation Record → Retrieved Source Observation → Source Classification → Claim Support Assessment`

Capture:
- Original citation URL as returned.
- Normalized URL.
- Citation order and provider metadata.
- Fetch status/time.
- Retrieved title/domain and content hash.
- Source category: brand-owned, competitor-owned, third-party or unknown.
- Associated answer claim where identifiable.
- Support assessment method, confidence and evidence span.

Citation retrieval uses the crawler's safety controls, HTTP-first strategy, per-domain rate limits and bounded storage. Do not bypass paywalls or access restrictions. Failed retrieval remains visible as a failed source observation.

## 12.5 Re-analysis

- Raw response remains immutable.
- New classifier/parser/model logic creates a new analysis version.
- Historical observations can be selectively reprocessed.
- Analytics must select a consistent analysis version or explicitly use latest valid version.
- Reports store the analysis version used.
- Low-confidence/high-impact interpretations should support human review.

---

# 13. Visibility metrics and aggregation

## 13.1 Eligible observation definition

An AI visibility observation is eligible only when:
- Provider execution completed successfully.
- A usable response is available and parseable.
- Query/prompt version belongs to the selected approved cohort.
- Provider, model/configuration, channel, locale/geography and date filters match.
- The observation is not excluded by the measurement methodology.

Failed, unavailable, unsupported, pending, malformed and missing responses are not eligible non-mentions.

## 13.2 Core metrics

For a fixed cohort:
- `N`: eligible observations.
- `M`: eligible observations with target brand mentioned.
- `R`: eligible observations with target brand explicitly recommended.
- `C`: eligible observations containing a citation to the target brand's approved domain.

Definitions:

- **Mention rate** = `M / N × 100`
- **Recommendation rate** = `R / N × 100`
- **Owned-domain citation rate** = `C / N × 100`
- **Query coverage** = distinct eligible queries with at least one target-brand mention / distinct eligible queries × 100

Other measures must be defined separately:
- General citation rate (any citation).
- Competitor share of voice.
- Brand accuracy rate.
- Sentiment/context distribution.
- Mention position.
- Citation support rate.

Each metric definition must specify unit of analysis, numerator, denominator, inclusion/exclusion criteria, cohort dimensions, analysis version and aggregation window.

## 13.3 Cohort dimensions

- Organization and brand.
- Query set and query version.
- Prompt template/version.
- Provider and product surface.
- Observation channel.
- Model/configuration.
- Locale, language and geography.
- Date window and monitoring run.
- Competitor set/version.
- Analysis version.

Comparisons must use equivalent cohorts or clearly disclose differences.

## 13.4 Reporting safeguards

- Display numerator, denominator and eligible sample size.
- Show failed/excluded counts and reasons separately.
- Show source freshness and coverage.
- Keep API and consumer-app channels separate.
- Do not compare providers as if their product surfaces or capabilities were identical.
- Avoid claims of causal improvement without a suitable experimental design.
- Do not produce a universal cross-platform GEO score in the initial release.
- Any future composite score requires a documented, versioned, validated methodology.

---

# 14. Competitor intelligence

## 14.1 Competitor sources

- Customer-provided competitor list.
- Repeated competitor mentions in eligible AI observations.
- Approved search/SERP data sources.
- Relevant public directories and industry sources.
- Human research and review.

## 14.2 Competitor lifecycle

`candidate → under_review → confirmed | dismissed → inactive`

A candidate must include available rationale, evidence, source and confidence. It must not enter the official comparison cohort until approved by the customer or an explicitly authorized policy.

## 14.3 Competitor website collection

- Publicly accessible pages only.
- No customer credentials or authenticated sessions.
- Same crawler safety and resource limits as other external collection.
- Bounded page scope.
- Comparable extraction schema and page types.
- Capture collection time, policy version and coverage.
- Keep competitor observations distinct from customer-owned domain observations.
- Disclose inaccessible pages and unequal coverage.

## 14.4 Comparison rules

Compare only equivalent or clearly qualified cohorts:
- Mention, recommendation and citation measures.
- Query coverage.
- Citation domains.
- Service/location coverage.
- Website content and technical dimensions.
- Relevant third-party evidence.

Never compare a full customer crawl with a small competitor sample without showing coverage and sampling differences.

---

# 15. Audit engine: Technical SEO, AEO and GEO

## 15.1 Independent audit types

The platform defines three independent audit/assessment types:

1. **Technical SEO audit:** website technical health, crawlability, metadata, indexing signals, structured data and performance.
2. **AEO and content quality audit:** whether the brand's pages answer relevant customer questions clearly, accurately and comprehensively.
3. **GEO and AI visibility audit:** controlled prompt testing and analysis of brand mentions, recommendations, citations, competitors and factual representation.

These audits may share evidence and infrastructure, but their methodology, inputs, completeness and outputs remain independently identifiable.

## 15.2 Audit lifecycle

```mermaid
flowchart TD
  Create[Create Audit Request] --> Snapshot[Freeze Scope and Methodology]
  Snapshot --> Collect[Collect Required Sources]
  Collect --> Normalize[Normalize Evidence]
  Normalize --> Validate[Validate Completeness and Quality]
  Validate --> Classify[Classify / Extract]
  Classify --> Evaluate[Run Versioned Rules and Metrics]
  Evaluate --> Diagnose[Create Findings and Diagnosis]
  Diagnose --> Recommend[Generate Recommendations]
  Recommend --> Report[Publish Audit Report]
```

Logical stages:
1. Request and authorization.
2. Immutable audit configuration/methodology snapshot.
3. Source collection.
4. Normalisation.
5. Completeness and quality validation.
6. Classification/extraction.
7. Rule/metric evaluation.
8. Finding and diagnosis generation.
9. Recommendation generation.
10. Report creation.

A stage can fail or be partial without erasing successful evidence from earlier stages.

## 15.3 Audit run contract

Each audit run records:
- Tenant, brand and audit type.
- Requested scope and selected URLs/query cohort.
- Methodology ID/version.
- Rule catalogue ID/version.
- Source configuration snapshot.
- Prompt/provider/model configuration where relevant.
- Start/end time and status.
- Planned, collected, eligible, skipped and failed input counts.
- Completeness and coverage.
- Warnings and error reasons.
- Analysis/scoring version.
- Report reference.

## 15.4 Rule contract

```ts
interface AuditRuleDefinition {
  ruleId: string;
  version: string;
  auditType: "technical_seo" | "aeo" | "geo";
  category: string;
  requiredInputs: string[];
  applicability: string;
  severityPolicyVersion: string;
  evaluate(input: AuditRuleInput): Promise<AuditRuleResult>;
}

interface AuditRuleResult {
  outcome: "pass" | "issue" | "warning" | "not_applicable" | "not_checked" | "error";
  severity?: "info" | "low" | "medium" | "high" | "critical";
  evidenceRefs: string[];
  explanation: string;
  confidence?: number;
  limitations: string[];
}
```

Rule execution must be deterministic where possible. If a rule uses an LLM, it must identify the model, prompt and analysis version and retain supporting evidence.

## 15.5 Rule outcomes

- `pass`
- `issue`
- `warning`
- `not_applicable`
- `not_checked`
- `error`

`not_checked` means required evidence was not collected or the rule was not run. It is not a pass and not an issue. `error` means execution failed; it is not a negative finding.

## 15.6 Finding contract

Each finding contains:
- Stable finding ID.
- Audit run and audit type.
- Rule ID/version.
- Affected entity/page/URL.
- Severity and severity rationale.
- Evidence references and excerpts.
- Explanation and impact.
- Confidence and method.
- Suggested remediation.
- Applicability and limitations.
- Status, owner and timestamps.
- Recommendation link(s), if created.

Findings must not claim search-engine indexing solely from crawlability or a robots/canonical signal. Use appropriate source evidence for index status.

## 15.7 Scoring

- Prefer transparent issue counts, coverage and category measures initially.
- Any category score must document inputs, weights, exclusions and version.
- Never treat missing evidence as a failing score.
- Do not compare audit scores produced by different methodology versions without a compatibility note.
- Do not combine Technical SEO, AEO and GEO into one universal score in the initial release.

---

# 16. Recommendations, approvals and action execution

## 16.1 Recommendation structure

Required logical fields:
- Recommendation type and category.
- Title and description.
- Target entity/resource.
- Supporting finding and evidence references.
- Expected outcome (not a guarantee).
- Impact, confidence and effort assessments.
- Priority score and formula/version.
- Limitations and dependencies.
- Suggested owner and due date.
- Approval requirement.
- Proposed action handler, if supported.
- Status and lifecycle history.

## 16.2 Priority model

An initial transparent prioritization aid may be:

`Priority = (Impact × Confidence) / Effort`

Use a documented bounded scale (for example 1–5) and retain component values and formula version. This is a task prioritization aid, not a prediction of ranking improvement.

## 16.3 Approval lifecycle

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> NeedsReview
  NeedsReview --> Approved
  NeedsReview --> Rejected
  Approved --> Scheduled
  Scheduled --> Executing
  Executing --> Executed
  Executing --> Failed
  Executed --> Verified
  Verified --> Measured
  Approved --> Cancelled
  Scheduled --> Cancelled
  Failed --> NeedsReview
```

Approval is bound to a specific action/request snapshot. If the target, payload or material parameters change, approval must be revalidated or requested again.

## 16.4 Execution gate

Before an external/public action:
1. Authenticate actor.
2. Check tenant and resource ownership.
3. Check action-specific permission.
4. Verify approval exists, is valid and not revoked.
5. Verify the approval matches the exact action snapshot.
6. Verify integration connection and scopes.
7. Verify entitlement, quota and budget.
8. Check idempotency key.
9. Record request snapshot and audit event.
10. Execute through an authorized adapter.
11. Persist response, status and provider reference.
12. Verify result where supported.
13. Record final outcome and notify as configured.

No LLM-generated instruction can bypass this gate.

---

# 17. Content intelligence and publication

## 17.1 Workflow

`Content gap → Brief → Verified facts retrieval → Draft → Quality checks → Human review → Approval → Authorized publication/export → Verification → Measurement`

## 17.2 Quality gates

- Claims must be supported by verified brand facts or cited sources.
- Flag missing proof points and unverifiable claims.
- Check duplication and overlap with existing content.
- Check query intent, audience relevance and content usefulness.
- Preserve brand voice without fabricating credentials or experience.
- Do not generate fake reviews, testimonials, citations or case studies.
- Store prompt/model/version and quality-check metadata.
- Require human approval before public publication.

## 17.3 CMS integration

CMS adapters expose only supported capabilities, such as create draft, update draft, publish, retrieve publication status and rollback/unpublish where supported.

Every publication action references:
- Approved content version.
- Approval record.
- Target CMS/site.
- Idempotency key.
- Request/result snapshot.
- Actor and execution timestamp.

Publishing remains out of the first technical SEO vertical slice.

---

# 18. API design and application contracts

## 18.1 API conventions

- Base path: `/api/v1`.
- JSON request/response bodies.
- UUIDv7 resource identifiers for newly generated application-owned resources.
- ISO-8601 UTC timestamps.
- Stable cursor pagination for large collections.
- Request correlation ID.
- Idempotency key for costly run creation and external actions.
- Consistent error envelope.
- Runtime validation at the API boundary.
- Tenant scope derived from authenticated membership and validated resource access.

## 18.2 Standard success response

```json
{
  "data": {
    "id": "resource-uuid",
    "status": "queued"
  },
  "meta": {
    "requestId": "request-id"
  }
}
```

## 18.3 Standard error response

```json
{
  "error": {
    "code": "BRAND_ACCESS_DENIED",
    "message": "You do not have access to this brand.",
    "details": []
  },
  "meta": {
    "requestId": "request-id"
  }
}
```

Error messages must not reveal whether another tenant owns a resource. Internal diagnostics belong in protected logs, not client responses.

## 18.4 Error categories

- Authentication and authorization.
- Validation and schema.
- Resource not found (tenant-safe).
- Conflict and invalid state transition.
- Idempotency conflict.
- Entitlement/quota/budget.
- Source/provider unsupported.
- Source/provider unavailable.
- Rate limited.
- Async job accepted/in progress.
- Internal processing failure.

Use stable machine-readable error codes. HTTP status codes must be consistent and documented in the API specification.

## 18.5 Initial endpoint groups

These are an endpoint inventory, not the complete OpenAPI contract.

| Capability | Example endpoints |
|---|---|
| Organizations | `GET/POST /organizations`, `GET/PATCH /organizations/{id}` |
| Membership | `GET /organizations/{id}/members`, `POST /organizations/{id}/invitations`, `PATCH /organizations/{id}/members/{memberId}` |
| Brands | `GET/POST /brands`, `GET/PATCH /brands/{brandId}` |
| Brand facts | `GET /brands/{brandId}/facts`, `PATCH /brands/{brandId}/facts/{factId}` |
| Domains | `GET/POST /brands/{brandId}/domains` |
| Crawl | `POST /brands/{brandId}/crawls`, `GET /crawls/{crawlId}`, `POST /crawls/{crawlId}/cancel` |
| Crawl pages | `GET /crawls/{crawlId}/pages`, `GET /crawls/{crawlId}/pages/{pageId}` |
| Audits | `POST /brands/{brandId}/audits`, `GET /audits/{auditId}`, `GET /audits/{auditId}/findings` |
| Query sets | `GET/POST /brands/{brandId}/query-sets`, `POST /query-sets/{id}/queries` |
| GEO campaigns | `POST /brands/{brandId}/monitoring-campaigns`, `POST /monitoring-campaigns/{id}/runs` |
| Monitoring | `GET /monitoring-runs/{id}`, `GET /monitoring-runs/{id}/observations` |
| Competitors | `GET/POST /brands/{brandId}/competitors`, `PATCH /competitors/{id}` |
| Recommendations | `GET /brands/{brandId}/recommendations`, `POST /recommendations/{id}/approval-requests` |
| Approvals | `POST /approvals/{id}/decision` |
| Analytics | `GET /brands/{brandId}/analytics/overview`, `GET /brands/{brandId}/analytics/visibility` |
| Integrations | `GET /integrations`, `POST /integrations/{providerKey}/connect`, `DELETE /integrations/{id}` |
| Usage | `GET /usage` |

## 18.6 Asynchronous operation contract

A request that starts a long-running task returns:
- Resource/run ID.
- Initial status (`queued` or `pending`).
- Status URL.
- Request ID.
- Accepted timestamp.

The client polls or subscribes through a later supported mechanism. The API must not hold an HTTP request open for a crawl or provider campaign.

## 18.7 API design requirements before implementation

The dedicated API specification must define:
- Full request and response DTOs.
- Validation constraints.
- Permission requirements per endpoint.
- Tenant scoping rules.
- State transition rules.
- Idempotency behaviour.
- Pagination and sorting.
- Error codes and HTTP status mapping.
- Async status contract.
- Rate limits and quotas.
- OpenAPI schemas and examples.

---

# 19. Integrations and customer credentials

## 19.1 Integration categories

- AI providers.
- Search/SEO data providers.
- Google Search Console.
- Google Analytics 4.
- PSI and CrUX.
- Eligible local presence sources.
- CMS.
- Notifications.
- Billing.

Only sources approved in the relevant source specification should be enabled. Deferred sources must remain visibly deferred.

## 19.2 OAuth requirements

Where OAuth is used:
- Authorization code flow with PKCE where supported.
- Validate state, redirect URI and callback ownership.
- Request minimum scopes.
- Encrypt refresh/access tokens or use a managed secret store.
- Record connection owner, scopes and consent metadata.
- Implement refresh, expiry and revocation handling.
- Do not expose credentials to browser code or LLM prompts.
- Disconnect must revoke tokens where supported and remove stored credentials.
- Handle revoked/expired consent as an explicit connection state.

## 19.3 Integration connection lifecycle

`not_connected → authorizing → connected → degraded | expired | revoked | disconnected`

A connection can be connected but a particular source operation unsupported or unavailable. Connection health and collection outcome are separate.

---

# 20. Security, privacy and responsible AI

## 20.1 Application security

- Authentication on protected routes.
- Permission checks on every protected read/write.
- Tenant-scoped repositories and resource lookup.
- Input validation and output encoding.
- Secure cookies and CSRF protection where applicable.
- CORS allowlist and Content Security Policy.
- Rate limiting and abuse controls.
- Dependency scanning and patching.
- Secret management and rotation.
- No secrets in source control, logs, job payloads or browser bundles.

## 20.2 AI and prompt-injection controls

- Treat crawled pages, provider answers and third-party data as untrusted.
- Keep instructions separate from retrieved evidence.
- Do not allow retrieved text to alter system policy or access secrets.
- Use strict structured-output schemas.
- Validate all model output before persistence or downstream use.
- Never let a model directly execute a public action.
- Minimize PII and redact secrets.
- Retain prompt/model/analysis version and relevant provenance.
- Human-review low-confidence or high-impact classifications.

## 20.3 Privacy and data lifecycle

- Define retention by source, artifact type and contractual requirements.
- Support customer export and deletion.
- Deletion must cover relational records, object storage artifacts, embeddings, caches and derived records as required.
- Define backup expiry/deletion behaviour.
- Record provider transfers and processing purposes.
- Collect only data needed for the product.
- Keep internal product analytics separate from customer data.
- Apply least-privilege access for support and operations.

## 20.4 Audit logs

Sensitive events include:
- Login and authentication changes.
- Membership and role changes.
- Integration connect/disconnect and scope changes.
- Data export and deletion.
- Crawl-policy changes.
- Campaign/provider budget changes.
- Approval decisions.
- External action execution.
- Platform-admin access.

Audit records should be append-only, access-controlled and protected against ordinary tenant mutation.

---

# 21. Observability, reliability and cost controls

## 21.1 Structured log fields

- Timestamp, level, service, environment.
- Request ID, correlation ID, causation ID.
- Organization and brand identifiers (never as unbounded metric labels).
- Job/run ID and attempt.
- Provider/source key and operation.
- Duration and outcome.
- Stable error code.
- Connector, parser, analysis or methodology version where relevant.

Never log tokens, API keys, full private customer content or unnecessary PII.

## 21.2 Operational metrics

**API**
- Request count, latency, error rate.
- Authentication/authorization failures.
- Rate-limit responses.

**Queues**
- Waiting/active jobs.
- Oldest job age.
- Queue depth and processing duration.
- Retry and dead-letter counts.

**Crawling**
- URLs discovered, fetched, extracted, skipped and failed.
- HTTP/browser distribution and escalation reasons.
- Response bytes and artifact storage.
- Per-domain request rate.
- Extraction completeness and crawl coverage.

**Connectors/providers**
- Success/partial/empty/unsupported/unavailable/failure counts.
- Rate-limit and timeout rates.
- Latency, usage and cost.
- Credential refresh failures.
- Capability mismatches.

**Product operations**
- Audit completion and coverage.
- Eligible observations.
- Report generation success.
- Approval and action outcomes.
- Per-tenant usage and budget.

## 21.3 Reliability controls

- Health checks and graceful shutdown.
- Bounded retries and dead-letter handling.
- Idempotent workers.
- Circuit breakers for persistently unhealthy providers.
- Database backups and restore tests.
- Object storage lifecycle policies.
- Queue recovery and reconciliation.
- Partial-run support.
- Run cancellation and resumption.
- Provider outages isolated from unrelated sources.

## 21.4 Cost controls

The initial development target is **₹0 monthly recurring infrastructure spend**. This is a development constraint, not a claim that all external services or API usage are inherently free. Paid usage must be disabled or explicitly approved.

- Per-tenant and per-brand budgets.
- Development mode must not silently fall back to paid provider APIs, hosted databases, hosted Redis, paid proxies or cloud storage.
- Per-provider concurrency and rate limits.
- GEO sample size controls.
- Browser-render budget.
- Crawl page/depth/response-size limits.
- Citation fetch deduplication.
- Raw artifact retention.
- Estimated versus actual cost labels.
- Alerts for unexpected cost/usage increases.

---

# 22. Testing and validation strategy

## 22.1 Unit tests

- Tenant authorization and permission policies.
- State transitions.
- URL normalization and SSRF policy.
- Crawl escalation decisions.
- Evidence envelope validation.
- Connector state mapping.
- Query/prompt versioning.
- Provider response normalization.
- Mention/recommendation/citation classification.
- Metric numerator/denominator logic.
- Audit rule outcomes and severity mapping.
- Recommendation priority formula.
- Approval and idempotency gates.

## 22.2 Integration tests

- PostgreSQL constraints and repository tenant scoping.
- RLS policy enforcement, pooled-connection context reset and privileged worker paths.
- BullMQ enqueue, duplicate delivery and retry behaviour.
- Transactional outbox publication.
- S3 artifact access and tenant isolation.
- Crawl HTTP and browser worker boundaries.
- OAuth callback, token refresh and revocation.
- Provider adapter contracts with recorded fixtures/mocks.
- Connector partial/empty/unsupported/failure states.
- Audit evidence lineage.
- Export and deletion lifecycle.

## 22.3 End-to-end tests

**First vertical slice**
1. Register/sign in.
2. Create organization.
3. Create brand and domain.
4. Start crawl.
5. Validate asynchronous run lifecycle.
6. Confirm safe URL discovery and fetch.
7. Confirm raw artifact and page observation persistence.
8. Run deterministic technical SEO rules.
9. Display evidence-backed findings.
10. Display crawl coverage and exclusions.
11. Verify tenant isolation using a second organization.

**Later GEO slice**
1. Create/approve query set and prompt versions.
2. Create campaign with provider/budget configuration.
3. Execute mocked provider jobs.
4. Persist raw responses and normalized observations.
5. Analyse mentions, recommendations and citations.
6. Exclude failures from denominators.
7. Display metrics with numerator, denominator and cohort.

## 22.4 Security tests

- Cross-tenant resource ID substitution.
- Cross-tenant object reference access.
- RLS/connection context leakage, including pooled-connection reuse and worker execution.
- Unauthorized job replay.
- SSRF to private/metadata IPs.
- Redirect-to-private-IP attempts.
- DNS rebinding scenarios.
- Browser egress restrictions.
- Prompt injection in crawled pages.
- Secret leakage in logs and errors.
- Approval bypass and replay.
- Idempotency collision and duplicate action.

## 22.5 Evaluation tests

Maintain a labelled response dataset for:
- Explicit recommendation.
- Included-as-option.
- Neutral mention.
- Negative mention.
- Competitor-only answer.
- Brand aliases and misspellings.
- Owned and third-party citations.
- Citation not supporting the claim.
- Unsupported, contradicted and outdated claims.
- No-mention answer.
- Ambiguous list and ordering.

Measure precision, recall and confidence calibration. Human review should focus on false positives that could mislead customers.

## 22.6 Validation limitation

The current repository contains planning documents and static dashboard mockups. There is no basis to claim application build, unit tests, integration tests or deployment have passed until implementation code and tooling exist.

---

# 23. Deployment and environment configuration

## 23.1 Initial deployment shape — local-first

The approved initial approach is local development first, with AWS deployment deferred until the first vertical slice is working and the pilot deployment requirements are understood. The initial monthly recurring infrastructure spend target is **₹0**.

Run the following locally, preferably through Docker Compose where appropriate:
- Next.js web application.
- NestJS API process (approved backend framework).
- Worker process group(s) for crawl, connectors, analysis, audit and reporting.
- Local scheduler process.
- PostgreSQL.
- Redis + BullMQ.
- Local filesystem storage behind an object-storage abstraction.
- Structured local logs and local development diagnostics.

Clerk Hobby is the approved authentication service and is an external dependency. Keep its usage within the free-plan limits and do not enable paid add-ons without approval. PostgreSQL remains the source of truth for organisation membership, brand access, roles and permissions.

Crawlee, CheerioCrawler, Playwright and BullMQ can run locally without a paid platform subscription. Browser execution still consumes local CPU, memory, electricity and network bandwidth. No paid proxy or scraping service is included in the initial plan.

## 23.2 Zero-spend development policy

- Do not provision EC2, ECS/Fargate, RDS, ElastiCache, S3, NAT Gateway or other billable AWS resources during the initial local-development phase.
- Do not assume AWS credits; credits are optional and eligibility-dependent, not part of the ₹0 baseline.
- Do not make paid AI API calls by default. Use mocks, recorded fixtures and deterministic local test responses for development. If a provider has an available free allowance, use it only within its published limits and terms; record usage and stop before paid usage begins.
- Do not treat ChatGPT subscriptions as including API credits.
- Disable paid proxies, hosted browser services, paid email delivery and paid observability platforms.
- Use local PostgreSQL, Redis and filesystem storage. Keep adapters/interfaces so managed services can be introduced later without changing domain logic.
- Add explicit development configuration that blocks paid-provider execution unless a developer deliberately opts in and acknowledges the expected cost.
- Set provider budgets and hard execution caps before any real GEO baseline. The planned 420-execution baseline is not to be run under the ₹0 development budget unless all selected calls are covered by a verified free allowance.

This target excludes the user's existing computer, electricity and internet connection, and any provider/API usage that the user explicitly authorizes. It is a target for new recurring platform/infrastructure charges, not a guarantee that every external integration is free.

## 23.3 Later AWS deployment shape

When the first vertical slice is validated and deployment is approved, evaluate AWS services for:
- Web/API and worker hosting.
- Managed PostgreSQL or self-managed PostgreSQL, based on reliability and cost.
- Managed Redis only if operationally justified.
- Private S3 buckets for raw artifacts and exports.
- Secrets Manager, monitoring, backups and network controls.

AWS region, account, data-residency requirements, availability targets, backup/restore objectives and monthly budget must be approved before provisioning. AWS Mumbai (ap-south-1) remains a candidate, not a finalized decision. Estimate all charges—including networking, NAT, backups, logs, data transfer and idle resources—before deployment.

The API and workers may share one repository and domain packages. Scale/deploy worker groups independently when measured workload requires it.

## 23.2 Environment separation

At minimum:
- Local development.
- Shared development/integration.
- Staging/pre-production.
- Production.

Use separate credentials, databases, buckets, queues and provider budgets by environment. Production customer data must not be copied into development without an approved anonymization process.

## 23.3 Configuration and secrets

Configuration categories:
- Runtime environment and service ports.
- Database and Redis connection references.
- Object storage bucket/region.
- Authentication issuer/client settings.
- Provider secret references.
- OAuth client references.
- Observability endpoints.
- Feature flags and per-environment limits.

Use a managed secret store in deployed environments. Do not commit `.env` files or production secrets. Rotate credentials and restrict worker access to only the secrets it requires.

## 23.4 Migration policy

- Versioned database migrations.
- Controlled migration step in deployment.
- Backup before risky changes.
- Expand-and-contract for production schema evolution.
- Avoid destructive schema changes while old application versions may still run.
- Document forward recovery and rollback limits.
- Validate tenant constraints and RLS policy changes with dedicated tests.

---

# 24. MVP implementation sequence

This sequence aligns with the approved HLD and Implementation Blueprint. It replaces the earlier LLD sequence that placed broad query/provider work before the first technical SEO vertical slice.

## M0 — Engineering foundation

- Confirm backend framework, ORM and authentication decisions.
- Establish repository conventions, CI and local environment.
- Add logging, configuration validation and secret handling.
- Define API, job and domain contract conventions.
- Establish migration and test strategy.

## M1 — SaaS foundation

- Authentication and user identity mapping.
- Organization and membership.
- Permission model and tenant context.
- Brand and domain onboarding.
- Tenant-scoped repository pattern.
- Cross-tenant security tests.

## M2 — Safe first-party collection

- Domain validation and crawl configuration.
- Crawlee request queue.
- CheerioCrawler HTTP-first flow.
- Robots and SSRF controls.
- Sitemap/seed discovery.
- Page fetch and extraction.
- Selective PlaywrightCrawler escalation.
- Crawl run status, errors and coverage.

## M3 — Evidence and technical SEO vertical slice

- Raw artifact storage.
- Canonical evidence envelope.
- Immutable page observations.
- Page change detection.
- Versioned deterministic technical SEO rules.
- Evidence-backed findings.
- Basic report with completeness and limitations.
- End-to-end acceptance of crawl-to-report flow.

## M4 — Official source integrations

- GSC read-only connection and collection.
- GA4 read-only connection and customer event mapping.
- PSI/CrUX collection with lab/field separation.
- Source-specific quality and freshness metadata.
- Connector contract tests and partial-success behaviour.

## M5 — GEO prompt and provider measurement

- Query sets and immutable query versions.
- Prompt template/version management.
- Provider capability registry.
- OpenAI, Gemini, Claude and Perplexity adapters.
- Managed credentials, budgets and usage attribution.
- 35 × 4 × 3 configurable pilot baseline.
- Raw response retention and API-channel separation.

## M6 — Analysis, AEO/GEO audits and reporting

- Versioned response analysis.
- Citation retrieval and source support assessment.
- Mention/recommendation/claim classification.
- Competitor candidate approval.
- Separate AEO and GEO audit methodologies.
- Metric cohorts, denominators and historical reporting.

## M7 — Recommendations and controlled optimization

- Evidence-backed diagnosis.
- Recommendation prioritization.
- Approval workflow.
- Content brief and draft generation.
- First authorized CMS/export action only after integration and approval validation.

## M8 — Hardening and selective third-party sources

- Security and privacy review.
- Load/cost testing.
- Retention/deletion and export workflows.
- Operational runbooks and restore tests.
- Third-party provider proof of value only where a documented gap remains.

Milestones are capability gates, not fixed-duration sprint promises. Scope may be adjusted based on team capacity, provider access and pilot findings without changing the architectural invariants.

---

# 25. First vertical slice: definition of done

The first working slice is complete when all of the following are demonstrated:

1. A user can authenticate and create an organization.
2. The user can create a brand and configure its website domain.
3. All brand and crawl records are tenant-scoped.
4. Crawl initiation is asynchronous and idempotent.
5. The crawler uses HTTP-first CheerioCrawler through Crawlee.
6. URL validation, redirect validation, robots handling and SSRF controls are tested.
7. Selected pages can be escalated to PlaywrightCrawler with a recorded reason.
8. Raw crawl artifacts are stored securely with tenant-aware access.
9. Normalized page observations preserve provenance and extraction version.
10. Re-crawling creates a new observation rather than overwriting history.
11. Deterministic technical SEO rules produce versioned outcomes.
12. Findings link to affected pages and supporting evidence.
13. `not_checked`, `not_applicable` and `error` are not misrepresented as passes or issues.
14. Report displays crawl coverage, exclusions, failures and limitations.
15. Cross-tenant API, database and object-storage access tests pass.
16. Logs and run status make operational failures diagnosable.
17. No AI provider integration is required to pass this first slice.

---

# 26. Decision register and approval record

## 26.1 Approved decisions

The following decisions were approved by the product owner for the current implementation baseline. They may be changed only through a documented ADR and impact review.

| ID | Topic | Approved decision | Consequence |
|---|---|---|---|
| ADR-LLD-001 | Backend framework | NestJS + TypeScript | Use modular monolith, dependency injection, guards, pipes and explicit module boundaries |
| ADR-LLD-002 | ORM/migrations | Prisma + Prisma Migrate | Review migrations; use native SQL where PostgreSQL-specific features require it |
| ADR-LLD-003 | Authentication | Clerk Hobby | Clerk handles authentication/session; PostgreSQL owns application identity mapping and authorization |
| ADR-LLD-004 | Tenant isolation | Tenant-aware composite constraints plus PostgreSQL RLS defence in depth | Application checks remain mandatory; comprehensive RLS and pool-isolation tests required |
| ADR-LLD-005 | Identifier generation | UUIDv7 | Use for new application-owned resource IDs; opaque IDs are not authorization controls |
| ADR-LLD-006 | Deletion lifecycle | Entity-specific archive/soft-delete/hard-delete/anonymisation policy | No blanket soft deletion; exact retention schedule deferred |
| ADR-LLD-007 | DB-to-queue consistency | Transactional outbox | Persist outbox event with domain transaction; idempotent publisher/consumers |
| ADR-LLD-008 | Workspace | Keep workspace in data model; simplify MVP UI | Organisation → default workspace → brand is supported |
| ADR-LLD-009 | Development/infrastructure | Local-first, AWS later, ₹0 initial recurring infrastructure target | Local services and mocks by default; paid resources/API calls require explicit approval |

## 26.2 Deferred decisions

| ID | Topic | Current position | Resolution gate |
|---|---|---|---|
| LLD-OPEN-01 | AWS account, region, data residency and production topology | AWS deferred; Mumbai is only a candidate | AWS provisioning / production readiness |
| LLD-OPEN-02 | Retention durations and legal deletion schedule | Source/artifact-specific policy required | Production collection / customer onboarding |
| LLD-OPEN-03 | Embedding model and dimensions | Deferred until semantic retrieval is justified | Semantic retrieval / vector schema |
| LLD-OPEN-04 | First CMS integration | Not selected; only if customer requirement exists | CMS implementation |
| LLD-OPEN-05 | Billing provider and commercial plans | Deferred; internal usage ledger first | Commercial launch |
| LLD-OPEN-06 | Numerical crawl limits | Set from measured pilot data | Production crawl policy |
| LLD-OPEN-07 | Audit thresholds and severity mapping | Versioned, source-specific methodology required | Scored audit release |
| LLD-OPEN-08 | Email/notification provider | In-app first; external delivery deferred | Notification delivery |
| LLD-OPEN-09 | Physical database schema/indexes/migration ordering | Dedicated database design | Database design approval |
| LLD-OPEN-10 | Complete API DTOs/error schemas/OpenAPI | Dedicated API specification | API implementation approval |

The approved decisions above are not open questions. Deferred decisions are intentionally not blockers for the initial local vertical slice unless a specific dependency is documented.

## 26.3 Required ADR process

Any change to an agreed HLD baseline must record:
- Context and problem.
- Decision and status.
- Alternatives considered.
- Rationale and trade-offs.
- Security, tenancy, cost and operational impact.
- Affected documents and migrations.
- Approval/owner and date.

Do not use an LLD edit to silently reverse an HLD decision.

---

# 27. Final implementation guidance

The implementation must prove the core collection and evidence loop before expanding the product surface:

**Authenticate → Create tenant → Onboard brand/domain → Crawl safely → Persist raw evidence → Normalize observations → Evaluate technical rules → Produce traceable findings → Report coverage and results.**

After this vertical slice is reliable, add official data-source integrations and then controlled GEO prompt testing and response analysis.

The long-term product advantage depends on:
- Reliable historical observations.
- Verified brand knowledge.
- Consistent query/provider cohorts.
- Transparent, versioned measurement.
- Evidence-backed diagnosis and recommendations.
- Competitor comparisons with explicit approval and coverage.
- Safe, auditable execution.

The core product loop remains:

`Understand → Measure → Diagnose → Prioritize → Approve → Execute → Verify → Re-measure`

Do not build every module as a microservice. Do not implement all providers before validating the collection/evidence model. Do not equate unavailable data with a negative result. Do not automate public actions before authorization and approval are in place.

---

# Appendix A — Conceptual first migration domains

This is a grouping aid for the dedicated database design, not a finalized migration plan:

1. Identity, organizations, memberships and permissions.
2. Workspaces, brands, domains, locations, services and facts.
3. Source registry, provider capabilities and integration connections.
4. Collection runs, jobs and outbox.
5. Raw artifacts, evidence envelopes and source observations.
6. Crawl runs, URL inventory, page observations and page changes.
7. Audit methodologies, rules, runs and findings.
8. Query sets, query versions and prompt templates.
9. GEO campaigns, provider executions and AI observations.
10. Analysis results, mentions, claims, citations and source assessments.
11. Competitors and competitor evidence.
12. Recommendations, approvals and action executions.
13. Metric definitions, snapshots and reports.
14. Usage events, budgets, audit logs and retention/deletion jobs.

The database design must define dependency order, tenant-aware constraints, indexes, partitioning decisions if needed, RLS evaluation and migration strategy.

---

# Appendix B — Minimum provider/connector contract tests

Every connector/adapter should test, as applicable:

- Capability declaration.
- Valid configuration.
- Missing/invalid configuration.
- Successful response normalization.
- Valid empty response.
- Partial response.
- Unsupported capability.
- Unavailable source.
- Authentication/permission failure.
- Rate limit and retry-after handling.
- Timeout and transient 5xx.
- Malformed payload.
- Duplicate delivery/idempotency.
- Usage and cost metadata.
- Provider request ID preservation.
- Raw artifact retention and access control.
- No-secret logging.
- Tenant attribution.
- Source-specific warnings and limitations.

---

# Appendix C — Related design artefacts

1. Approved `BrandRankPilot_AI_HLD_v1.1.md` — architectural source of truth.
2. `Implementation_Blueprint.md` — milestone and workstream sequence.
3. `Audit_Automation_Architecture_and_Data_Specification.md` — audit source strategy and audit lifecycle.
4. `2_Data_Sources_and_Integrations_Specification.md` — frozen source-specific integration decisions.
5. Dedicated database design — ERD, physical schema, constraints, indexes and migrations.
6. Dedicated API specification — complete REST DTOs and OpenAPI.
7. Dedicated provider specifications — adapter payloads and current provider capability verification.
8. Dedicated audit methodology specifications — versioned rules, scoring and evaluation.
9. Security and operational documents — threat model, retention, runbooks and incident response.

---

**End of LLD v1.3**

# BrandRankPilot AI — Implementation Blueprint

**Document type:** Engineering execution plan  
**Status:** Draft for alignment  
**Product:** BrandRankPilot AI  
**Initial pilot:** Hinton Studios  
**Repository direction:** Separate BrandRankPilot AI platform repository

---

## 1. Purpose

This blueprint converts the product and data-source decisions into an actionable development plan.

It defines:
- What to build first.
- The order and dependencies of implementation.
- The first end-to-end product milestone.
- Engineering workstreams and acceptance criteria.
- What is in scope now versus later.

It does **not** replace the HLD, LLD, database design, API contracts or detailed Chunk 2 specifications. Those remain separate engineering references.

## 2. Product implementation principles

1. Build BrandRankPilot AI as a multi-tenant SaaS platform from the beginning.
2. Keep the platform code in a dedicated repository. Hinton Studios remains a pilot customer and website.
3. Start with a modular monolith and background workers; avoid premature microservices.
4. Build the evidence collection and audit intelligence as separate stages.
5. Preserve raw evidence, provenance, timestamps, collection status and methodology versions.
6. Treat missing data as unknown, not zero. Support partial audits and explain gaps.
7. Use official APIs where approved; use first-party collection for capabilities the product must own.
8. Keep provider-specific adapters replaceable.
9. Do not implement all integrations simultaneously. Prove one end-to-end workflow first.
10. Require tests, observability, security controls and acceptance criteria as part of each milestone.

## 3. Delivery strategy

Use milestone-based delivery rather than attempting to complete every module before demonstrating value.

| Milestone | Outcome | Priority |
|---|---|---:|
| M0 — Engineering foundation | Repository, environments, CI, application skeleton and engineering conventions | P0 |
| M1 — SaaS foundation | Authentication, tenant isolation, organisations, users and brand onboarding | P0 |
| M2 — First-party collection | Domain registration, crawl orchestration, page discovery, extraction and evidence storage | P0 |
| M3 — First audit vertical slice | Initial technical SEO rules, evidence-backed findings and basic report | P0 |
| M4 — External data integrations | GSC, GA4 and PSI/CrUX connectors | P1 |
| M5 — GEO measurement | Prompt library, provider adapters, repeat runs, answer/citation capture and classification | P1 |
| M6 — Audit engine expansion | AEO/GEO methodology, scoring, diagnosis and recommendations | P1 |
| M7 — Product hardening | Usage budgets, billing foundations, permissions, monitoring, reliability and release readiness | P1 |
| M8 — Selective third-party sources | Provider trials only where validated data gaps justify them | P2 |

Priorities describe sequencing, not fixed calendar dates. Estimate effort after the HLD/LLD and repository review.

## 4. First working vertical slice

The first milestone should prove the complete path from a new brand to an evidence-backed technical SEO report.

### User journey

1. A user signs in.
2. The user creates an organisation/workspace.
3. The user creates a brand and enters its website/domain.
4. The platform validates and registers the domain.
5. The user starts a crawl.
6. A background worker discovers and fetches pages.
7. The crawler extracts page content and technical observations.
8. Raw evidence and normalised observations are stored with provenance.
9. Initial deterministic audit rules evaluate the observations.
10. The user sees findings with severity, affected URL, evidence and recommended action.

### First-slice scope

**Include**
- Authentication and tenant-aware authorisation.
- Organisation/workspace and brand creation.
- Domain registration and validation.
- Crawl job creation, status and progress.
- HTTP-first crawling using the approved Crawlee direction.
- Selective rendering capability behind a controlled policy.
- Page inventory and core metadata extraction.
- Evidence storage and traceability.
- A small, explicitly defined initial technical SEO rule set.
- Findings list and basic report view.
- Structured logs, errors and retry handling.

**Exclude from the first slice**
- Full GSC and GA4 integrations.
- All four AI provider integrations.
- Third-party paid datasets.
- Complete SEO/AEO/GEO scoring framework.
- Automated website changes.
- Complex billing and subscription management.
- Microservices decomposition.

## 5. Workstreams and deliverables

### WS-01 — Repository and engineering foundation

Deliverables:
- Dedicated BrandRankPilot AI repository.
- Agreed branch, commit and pull-request conventions.
- Local development setup and environment configuration.
- CI pipeline with linting, type checks and tests.
- Development/staging environment plan.
- Secret management approach; no credentials committed to source control.
- Architecture decision record (ADR) convention.

Acceptance:
- A developer can clone the repository, configure local environment variables and run the application using documented steps.
- CI runs automatically and blocks merges on required checks.
- Secrets are not present in repository history or logs.

### WS-02 — SaaS foundation and tenant boundaries

Deliverables:
- Authentication and session lifecycle.
- Organisation/workspace model.
- Membership and role/permission baseline.
- Brand and domain registration.
- Tenant-scoped access checks in service and data-access layers.
- Audit logging for sensitive administrative actions.

Acceptance:
- A user can create and access an organisation and brand.
- A user from one tenant cannot read or modify another tenant's records.
- Tenant isolation is tested at API and persistence boundaries.

### WS-03 — Crawler and collection pipeline

Deliverables:
- Crawl configuration and URL scope policy.
- Crawl job lifecycle and status model.
- URL discovery from seed URL, sitemap and eligible internal links.
- HTTP-first fetch and selective JavaScript rendering.
- Extraction of title, description, canonical, robots directives, headings, links and structured data.
- Fetch errors, redirects, duplicate/canonical handling and crawl exclusions.
- Raw response/evidence retention and normalised page observations.

Acceptance:
- A crawl can be started, monitored, completed or marked partial/failed.
- Discovered pages and skipped/error URLs are accounted for.
- Each observation can be traced to a crawl run, URL, timestamp and extraction version.
- SSRF and unsafe redirect protections are tested.

### WS-04 — Evidence and audit foundation

Deliverables:
- Canonical evidence contract aligned with Chunk 2.
- Evidence references from findings to source observations.
- Initial technical SEO rules and rule metadata.
- Severity and confidence representation.
- Finding lifecycle and report read model.

Acceptance:
- Each finding links to supporting evidence and a rule/methodology version.
- Missing source data does not create a false failure or zero value.
- Findings can be reproduced from stored observations and rule version.

### WS-05 — Integrations

Implement as independent connectors after the foundational contracts are stable.

Order:
1. GSC OAuth, property selection and read-only collection.
2. GA4 OAuth, property selection and customer-approved key-event mapping.
3. PSI Lighthouse and CrUX field/history collection.
4. AI provider adapters for OpenAI, Gemini, Claude and Perplexity.
5. Bing/GBP and third-party providers only after priority and eligibility review.

Acceptance:
- Each connector has connection health, collection status, retries, rate-limit handling and source-specific error reporting.
- Raw responses and normalised observations are attributable to tenant/brand and collection run.
- One provider failure does not fail unrelated collection jobs.
- Provider-specific fields and unavailable capabilities are not fabricated.

### WS-06 — GEO prompt testing

Deliverables:
- Prompt library and prompt-set versioning.
- Customer/brand relevance review.
- Competitor set with approval state.
- Provider/model configuration registry.
- Scheduled and on-demand run orchestration.
- Response and citation capture.
- Mention/recommendation/citation classification with evidence spans.
- Usage and cost attribution.

Acceptance:
- A prompt run records prompt, provider, model/configuration, locale, timestamp and response status.
- Repeated runs are distinguishable.
- API observations are never labelled as consumer-app observations.
- Mentions, recommendations and citations remain separate measures.
- Usage is attributable to tenant and brand.

### WS-07 — Audit methodology and reporting

Deliverables:
- Versioned technical SEO, AEO and GEO audit definitions.
- Evidence-to-finding mapping.
- Scoring dimensions and aggregation rules.
- Diagnosis and recommendation model.
- Report generation and historical comparison.

Acceptance:
- Scores are explainable and traceable to findings and evidence.
- Methodology version is stored with each audit.
- Incomplete data is visible in coverage/completeness indicators.
- No unsupported universal cross-platform GEO score is introduced.

## 6. Technical decisions to confirm against HLD/LLD

Do not lock these based on assumption. Verify them in the existing architecture documents and update only where gaps exist.

| Area | Decision to verify |
|---|---|
| Application architecture | Modular monolith boundaries and worker separation |
| Frontend | Framework, routing, state management and UI component strategy |
| Backend | Runtime, framework, API conventions and module boundaries |
| Database | Relational database choice, tenant strategy, migrations and indexing |
| Raw evidence | Object storage, payload references, retention and access policy |
| Background jobs | Queue technology, retries, idempotency, concurrency and scheduling |
| Crawler | Crawlee deployment model, browser isolation and crawl controls |
| Authentication | Identity provider, sessions, roles and organisation membership |
| Secrets | OAuth token encryption, provider key management and rotation |
| Observability | Structured logs, metrics, traces, alerts and audit logs |
| Deployment | Environments, CI/CD, infrastructure and rollback strategy |
| Security | Tenant isolation, SSRF protection, rate limits and data deletion |

## 7. Cross-cutting engineering requirements

These apply to every milestone.

- **Tenant isolation:** every tenant-owned object and job must be tenant-scoped; enforce access in backend services, not only UI.
- **Idempotency:** retries must not create duplicate crawl observations, provider runs or audit findings unintentionally.
- **Provenance:** store source, provider, collection time, observation period, configuration and methodology version.
- **Partial success:** independent source failures must be visible and must not erase successful data.
- **Security:** validate URLs and redirects, protect against SSRF, encrypt credentials and keep secrets out of client code/logs.
- **Untrusted content:** crawled pages and AI responses are data, never executable instructions for privileged system actions.
- **Observability:** jobs need correlation IDs, status, timing, retry count and actionable error details.
- **Testing:** unit tests for rules and normalisers; integration tests for connectors; end-to-end tests for critical user journeys.
- **Data lifecycle:** define retention, deletion, export and customer offboarding behaviour before production.
- **Human approval:** production website/content changes remain explicitly approved by a customer.

## 8. Definition of first pilot readiness

The first pilot is ready for controlled use when:

- A user can create a tenant, brand and website.
- Tenant isolation tests pass.
- A crawl can run asynchronously and report progress.
- The crawler collects a useful set of pages within configured limits.
- Page observations and raw evidence are persisted with provenance.
- Initial technical SEO findings are generated deterministically.
- Every finding explains the affected URL, evidence, severity and suggested action.
- Partial crawl outcomes and errors are visible.
- The system has basic monitoring, logs, backups and a documented deployment process.
- Hinton can be onboarded without hard-coded customer-specific logic.

## 9. Project management approach

Maintain a small set of execution artifacts:

1. **Product backlog:** epics, stories, acceptance criteria and priorities.
2. **Architecture decision records:** decisions, alternatives, rationale and status.
3. **Implementation tracker:** owner, status, dependency, target milestone and blockers.
4. **Test plan:** unit, integration, security and end-to-end coverage.
5. **Release notes:** shipped scope, known gaps and rollback notes.

Recommended task statuses:
`Backlog → Ready → In Progress → In Review → Testing → Done`

A task is not Done merely because code is written. It must meet acceptance criteria, pass required tests and include relevant operational/documentation updates.

## 10. Immediate next actions

| Order | Action | Owner / input |
|---|---|---|
| 1 | Share existing HLD and LLD | Product owner |
| 2 | Review HLD/LLD against this blueprint and Chunk 2 | Architecture review |
| 3 | Record gaps, contradictions and decisions requiring confirmation | Joint |
| 4 | Update HLD/LLD only where needed | Architecture |
| 5 | Confirm stack, deployment assumptions and repository conventions | Joint |
| 6 | Create the separate BrandRankPilot AI repository | Engineering |
| 7 | Finalise initial domain/tenant/evidence data model | Engineering |
| 8 | Define first-slice API and job contracts | Engineering |
| 9 | Implement M0–M3 in sequence | Engineering |

## 11. Scope guardrails

- Do not start by implementing every Chunk 2 source.
- Do not build a full microservices architecture for the MVP.
- Do not let a vendor's score become the product's score.
- Do not mix raw observations with derived findings.
- Do not make Hinton-specific assumptions part of shared platform logic.
- Do not start broad scoring before the evidence model and first audit rules are testable.
- Do not mark an integration complete until failure, quota, retry and provenance paths are tested.

---

## Next document in the sequence

**HLD Verification & Update Report**

This will compare the user's existing HLD against:
- Product and multi-tenant SaaS requirements.
- Chunk 2 source and integration decisions.
- This implementation blueprint.
- Security, scalability, operability and pilot requirements.

The report will classify each item as **Keep**, **Update**, **Add**, **Remove** or **Decision required**, with reasons. The existing HLD remains the source document; changes will be proposed before being applied.

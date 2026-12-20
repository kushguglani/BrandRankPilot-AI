# BrandRankPilot AI --- Low-Level Design (LLD)

**Document type:** Low-Level Design\
**Product:** BrandRankPilot AI\
**Version:** 1.0\
**Date:** 20 December 2026\
**Status:** Initial engineering design --- to be validated during
implementation\
**Parent document:** BrandRankPilot_AI_HLD.md\
**Initial pilot:** Hinton Studios --- AI Filmmaking / AI Video
Production, Bengaluru, India

------------------------------------------------------------------------

# 1. Purpose and scope

This document translates the BrandRankPilot AI High-Level Design into
implementation-level components, contracts, data structures, workflows
and operational rules.

BrandRankPilot AI is a multi-tenant SaaS platform that helps businesses
understand and improve their visibility, discoverability,
representation, citations and recommendations across AI-powered search
and conversational experiences.

The platform is not simply an SEO automation tool. Its three product
pillars are:

1.  **Brand Intelligence:** understand and measure current visibility.
2.  **Brand Optimization:** identify and prioritize improvements to
    content, website quality, local presence and authority.
3.  **Brand Automation:** execute approved workflows and actions with
    traceability.

This LLD describes the intended design. It is not a claim that all
listed integrations or provider capabilities are already available.
Provider-specific capabilities must be verified before implementation.

## 1.1 Scope

This design covers: - Application and backend module boundaries. -
Runtime components and interactions. - Multi-tenant authorization. -
PostgreSQL logical schema. - API contracts. - Queue and worker design. -
Crawling and content extraction. - Query and monitoring execution. -
Provider adapters. - Response analysis and KPI calculation. - Competitor
intelligence. - SEO audit and recommendation workflows. - Content
generation and approval. - Integration, security, observability and
deployment considerations. - MVP implementation sequence and acceptance
tests.

## 1.2 Out of scope

-   Pixel-perfect UI design and design tokens.
-   Full SQL migration scripts for every table.
-   Final commercial subscription prices.
-   Provider-specific API payloads until providers and supported
    capabilities are confirmed.
-   Guaranteeing or manipulating AI-generated rankings.
-   Unauthorized automation of consumer AI interfaces.
-   Automatic publication of public-facing content without customer
    approval.

------------------------------------------------------------------------

# 2. Technical baseline and architectural decisions

## 2.1 Recommended stack

  -----------------------------------------------------------------------
  Area                    Technology              Implementation choice
  ----------------------- ----------------------- -----------------------
  Web application         Next.js, React,         App Router
                          TypeScript              

  UI                      Tailwind CSS, shadcn/ui Shared component
                                                  library

  Backend                 Node.js, NestJS,        Modular monolith
                          TypeScript              

  API                     REST                    OpenAPI documented

  Database                PostgreSQL              Primary source of truth

  Vector search           pgvector                Brand/page semantic
                                                  retrieval

  Queue                   Redis + BullMQ          Async and scheduled
                                                  work

  Crawling                Playwright + Cheerio    Static-first, browser
                                                  fallback

  Object storage          AWS S3                  Raw responses, crawl
                                                  artifacts and exports

  AI providers            OpenAI, Anthropic,      Adapter-based
                          Gemini                  integrations

  Search data             Approved search/SERP    Provider adapter
                          providers               

  Analytics               Search Console, GA4     Customer-authorized
                                                  integrations

  Authentication          Auth.js or Clerk        Select one before
                                                  implementation

  Hosting                 AWS ECS/Fargate         API and workers

  CI/CD                   GitHub Actions          Test, build and
                                                  deployment

  Observability           Sentry, CloudWatch,     Logs, metrics and
                          OpenTelemetry           traces
  -----------------------------------------------------------------------

## 2.2 Architectural decisions

  -----------------------------------------------------------------------
  ID                      Decision                Reason
  ----------------------- ----------------------- -----------------------
  ADR-001                 Modular monolith        Easier development and
                          initially               transactional
                                                  consistency

  ADR-002                 PostgreSQL as primary   Relational entities,
                          database                constraints and
                                                  analytics

  ADR-003                 Redis + BullMQ for      Long-running provider
                          background jobs         and crawl workloads

  ADR-004                 Provider adapter        Prevent vendor lock-in
                          interface               

  ADR-005                 Raw observations are    Reproducibility and
                          immutable               re-analysis

  ADR-006                 Tenant ownership is     SaaS isolation
                          explicit                

  ADR-007                 External actions        Prevent unintended
                          require approval        public changes

  ADR-008                 Version prompts and     Explain historical
                          parsers                 measurement differences

  ADR-009                 Store metrics with      Avoid misleading
                          denominators            visibility scores

  ADR-010                 API and consumer-app    Avoid invalid
                          channels are distinct   comparisons

  ADR-011                 S3 for large raw        Keep transactional
                          artifacts               database lean

  ADR-012                 Separate API and worker Scale workloads
                          processes               independently
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 3. Runtime architecture and application boundaries

## 3.1 Logical runtime components

``` mermaid
flowchart TB
    Browser[Browser]
    Web[Next.js Web Application]
    API[NestJS API Application]
    Auth[Authentication and RBAC]

    subgraph MODULES[Backend Modules]
      Org[Organizations and Memberships]
      Brand[Brand Profile]
      Crawl[Crawl Management]
      Query[Query Intelligence]
      Monitor[Monitoring]
      Provider[Provider Registry]
      Analysis[Response Analysis]
      Competitor[Competitor Intelligence]
      Audit[SEO Audit]
      Content[Content Intelligence]
      Recommendation[Recommendations and Approvals]
      Integration[Customer Integrations]
      Analytics[Analytics and Reporting]
      Usage[Usage and Billing]
      Admin[Platform Administration]
    end

    subgraph ASYNC[Worker Runtime]
      Scheduler[Scheduler]
      Queue[Redis / BullMQ]
      CrawlW[Crawl Worker]
      MonitorW[Monitoring Worker]
      AnalyzeW[Analysis Worker]
      AuditW[Audit Worker]
      ContentW[Content Worker]
      ReportW[Report Worker]
      NotifyW[Notification Worker]
    end

    DB[(PostgreSQL)]
    S3[(S3)]
    Vector[(pgvector)]
    External[External Providers and Customer Systems]

    Browser --> Web --> API
    API --> Auth
    API --> MODULES
    MODULES --> DB
    MODULES --> Queue
    MODULES --> Vector
    MODULES --> S3
    Scheduler --> Queue
    Queue --> CrawlW
    Queue --> MonitorW
    Queue --> AnalyzeW
    Queue --> AuditW
    Queue --> ContentW
    Queue --> ReportW
    Queue --> NotifyW
    CrawlW --> External
    MonitorW --> External
    AuditW --> External
    ContentW --> External
    AnalyzeW --> DB
    CrawlW --> DB
    ReportW --> DB
    NotifyW --> External
```

## 3.2 Backend module responsibilities

  -----------------------------------------------------------------------
  Module                  Owns                    Must not own
  ----------------------- ----------------------- -----------------------
  Identity                User identity, sessions Brand business logic
                          and membership          
                          authorization           

  Organization            Organization,           Provider execution
                          workspace, roles and    
                          plans                   

  Brand                   Brand facts, locations, Raw provider requests
                          services and sources    

  Crawl                   Crawl jobs, page        Visibility metric
                          inventory and           definitions
                          extraction              

  Query                   Query sets, query       Provider-specific SDK
                          versions and intent     logic

  Monitoring              Campaigns, runs and     Direct vendor-specific
                          observation             parsing
                          orchestration           

  Provider Registry       Provider configuration  Customer dashboard
                          and adapter selection   state

  Analysis                Structured extraction   Mutating raw responses
                          and validation          

  Competitor              Competitor profiles and Automatically declaring
                          evidence                every mention a
                                                  competitor

  SEO Audit               Findings and technical  Publishing without
                          checks                  approval

  Content                 Briefs, drafts and      Unapproved CMS
                          content versions        publishing

  Recommendation          Prioritization,         Bypassing tenant
                          approval and execution  permissions
                          state                   

  Integration             Customer-connected      Exposing credentials to
                          services and encrypted  browser
                          credentials             

  Analytics               Metric aggregation and  Rewriting source
                          report queries          observations

  Usage                   Metering and quotas     Provider prompt content

  Admin                   Platform operations and Unrestricted
                          support audit           customer-data access
  -----------------------------------------------------------------------

## 3.3 Dependency rules

-   Modules communicate through exported application services or
    internal domain events.
-   Controllers must not call provider SDKs directly.
-   Workers must call the same application/domain services used by
    synchronous flows.
-   Provider adapters must not query arbitrary application tables.
-   Cross-module database access should be exposed through repositories
    or application services.
-   External side effects must pass authorization, quota and approval
    checks.
-   Shared contracts should live in a common package and be versioned.

------------------------------------------------------------------------

# 4. Repository and code organization

Suggested monorepo:

``` text
brandrankpilot-ai/
├── apps/
│   ├── web/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── lib/
│   │   └── tests/
│   ├── api/
│   │   └── src/
│   │       ├── main.ts
│   │       ├── app.module.ts
│   │       ├── common/
│   │       │   ├── decorators/
│   │       │   ├── guards/
│   │       │   ├── interceptors/
│   │       │   ├── filters/
│   │       │   └── pipes/
│   │       ├── modules/
│   │       │   ├── identity/
│   │       │   ├── organizations/
│   │       │   ├── brands/
│   │       │   ├── crawls/
│   │       │   ├── queries/
│   │       │   ├── monitoring/
│   │       │   ├── providers/
│   │       │   ├── analysis/
│   │       │   ├── competitors/
│   │       │   ├── audits/
│   │       │   ├── content/
│   │       │   ├── recommendations/
│   │       │   ├── integrations/
│   │       │   ├── analytics/
│   │       │   ├── usage/
│   │       │   └── admin/
│   │       └── infrastructure/
│   │           ├── database/
│   │           ├── queue/
│   │           ├── storage/
│   │           └── observability/
│   └── workers/
│       └── src/
│           ├── worker-main.ts
│           ├── crawl/
│           ├── monitoring/
│           ├── analysis/
│           ├── audit/
│           ├── content/
│           ├── reporting/
│           └── notifications/
├── packages/
│   ├── contracts/
│   ├── provider-adapters/
│   ├── shared-types/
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
│   ├── API.md
│   ├── DATA_MODEL.md
│   └── ADR/
├── scripts/
├── package.json
└── README.md
```

A typical NestJS feature module should follow:

``` text
brands/
├── brands.module.ts
├── brands.controller.ts
├── brands.service.ts
├── brands.repository.ts
├── dto/
│   ├── create-brand.dto.ts
│   ├── update-brand.dto.ts
│   └── brand-response.dto.ts
├── entities/
├── events/
├── policies/
└── tests/
```

Keep business rules in services/domain logic, not in controllers or ORM
hooks.

------------------------------------------------------------------------

# 5. Multi-tenant identity and authorization

## 5.1 Tenant hierarchy

``` mermaid
flowchart TD
    User[User Account]
    User --> Membership[Organization Membership]
    Membership --> Org[Organization]
    Org --> Workspace[Workspace]
    Workspace --> Brand1[Brand A]
    Workspace --> Brand2[Brand B]
    Brand1 --> Assets[Brand Data / Queries / Runs / Reports]
    Brand2 --> Assets2[Brand Data / Queries / Runs / Reports]
```

A user may belong to multiple organizations. An organization may have
multiple workspaces and brands.

For the initial MVP, a simplified organization-to-brand model is
acceptable, but include `organization_id` on all tenant-owned records
from the beginning. Add workspace abstraction without forcing
unnecessary UI complexity if not needed immediately.

## 5.2 Roles

  Role             Typical permissions
  ---------------- -----------------------------------------------------
  Owner            Full organization access, billing and deletion
  Admin            Manage members, brands, settings and integrations
  Brand Manager    Manage assigned brands and campaigns
  Analyst          View data and reports
  Editor           Create and edit content drafts
  Approver         Approve recommendations and external actions
  Platform Admin   Operational support with controlled, audited access

Use permissions rather than scattered role-name checks. Example
permission keys:

-   `brand.read`
-   `brand.create`
-   `brand.update`
-   `crawl.start`
-   `query.manage`
-   `monitoring.run`
-   `audit.read`
-   `content.create`
-   `content.approve`
-   `action.execute`
-   `integration.manage`
-   `billing.manage`
-   `organization.members.manage`

## 5.3 Authorization flow

1.  Authenticate user.
2.  Resolve active organization and membership.
3.  Check requested resource belongs to the organization.
4.  Check role/permission.
5.  Check brand assignment if brand-level access is enabled.
6.  Apply plan and usage entitlements.
7.  Execute operation.
8.  Record audit event for sensitive operations.

Every job payload must include `organizationId` and relevant `brandId`.
Workers must re-check ownership and entitlement at execution time; queue
payloads are not proof of authorization.

## 5.4 Tenant isolation

-   Include `organization_id` on all tenant-owned tables.
-   Use composite foreign keys where practical to prevent cross-tenant
    relationships.
-   Scope repository methods by organization ID.
-   Consider PostgreSQL row-level security as defense in depth.
-   Never trust organization IDs supplied by the client without
    membership validation.
-   Include automated cross-tenant access tests.

------------------------------------------------------------------------

# 6. Database design

PostgreSQL is the primary source of truth. The following schema is
logical and illustrative; exact types, constraints and migrations should
be finalized during implementation.

## 6.1 Naming conventions

-   Tables: plural `snake_case`.
-   Primary key: UUID.
-   Foreign keys: `<entity>_id`.
-   Timestamps: `created_at`, `updated_at`; use UTC.
-   Soft deletion only where restoration or audit requirements justify
    it.
-   Tenant-owned tables include `organization_id`.
-   JSONB only for provider-specific metadata or genuinely variable
    structures; do not hide core relational entities in JSON.

## 6.2 Core tables

### Organizations and membership

**organizations** - `id UUID PK` - `name VARCHAR(200)` -
`slug VARCHAR(100) UNIQUE` - `status VARCHAR(30)` -
`created_at TIMESTAMPTZ` - `updated_at TIMESTAMPTZ`

**users** - `id UUID PK` - `identity_provider_id VARCHAR(255) UNIQUE` -
`email CITEXT UNIQUE` - `display_name VARCHAR(200)` -
`status VARCHAR(30)` - `created_at`, `updated_at`

**organization_memberships** - `id UUID PK` -
`organization_id UUID FK` - `user_id UUID FK` - `role_id UUID FK` -
`status VARCHAR(30)` - `created_at` - Unique
`(organization_id, user_id)`

**roles** - `id UUID PK` - `organization_id UUID NULL` --- null for
system roles - `name VARCHAR(80)`

**permissions** - `id UUID PK` - `key VARCHAR(120) UNIQUE` -
`description TEXT`

**role_permissions** - `role_id UUID FK` - `permission_id UUID FK` -
Composite PK `(role_id, permission_id)`

### Brand profile

**brands** - `id UUID PK` - `organization_id UUID FK` -
`name VARCHAR(200)` - `slug VARCHAR(150)` -
`primary_domain VARCHAR(255)` - `industry VARCHAR(150)` -
`category VARCHAR(150)` - `description TEXT` - `target_audience JSONB` -
`brand_voice JSONB` - `status VARCHAR(30)` - `created_at`,
`updated_at` - Unique `(organization_id, slug)`

**brand_locations** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID FK` - `name VARCHAR(150)` - `address JSONB` -
`city VARCHAR(120)` - `region VARCHAR(120)` - `country_code CHAR(2)` -
`latitude NUMERIC(10,7) NULL` - `longitude NUMERIC(10,7) NULL` -
`service_area BOOLEAN` - `created_at`, `updated_at`

**brand_services** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID FK` - `name VARCHAR(200)` - `description TEXT` -
`target_audience TEXT` - `service_url TEXT NULL` - `status VARCHAR(30)`

**brand_facts** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID FK` - `fact_type VARCHAR(80)` - `subject VARCHAR(255)` -
`value TEXT` - `verification_status VARCHAR(30)` --- extracted,
customer_provided, verified, rejected, inferred -
`source_id UUID NULL` - `confidence NUMERIC(5,4) NULL` -
`valid_from TIMESTAMPTZ NULL` - `valid_until TIMESTAMPTZ NULL` -
`created_at`, `updated_at`

**brand_sources** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID FK` - `source_type VARCHAR(50)` --- website,
customer_input, profile, document, integration -
`source_url TEXT NULL` - `source_name VARCHAR(255)` -
`verification_status VARCHAR(30)` - `last_checked_at TIMESTAMPTZ NULL` -
`metadata JSONB`

### Competitors

**competitors** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID FK` - `name VARCHAR(200)` - `domain VARCHAR(255) NULL` -
`industry VARCHAR(150) NULL` - `status VARCHAR(30)` --- proposed,
confirmed, dismissed - `discovery_source VARCHAR(50)` - `created_at`,
`updated_at` - Unique `(organization_id, brand_id, domain)` where domain
is not null

**competitor_evidence** - `id UUID PK` - `organization_id UUID FK` -
`competitor_id UUID FK` - `observation_id UUID NULL` -
`source_url TEXT NULL` - `evidence_type VARCHAR(50)` -
`evidence_text TEXT` - `created_at`

### Query intelligence

**query_sets** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID FK` - `name VARCHAR(200)` - `description TEXT` -
`status VARCHAR(30)` - `created_by UUID FK` - `created_at`, `updated_at`

**queries** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID FK` - `query_set_id UUID FK` -
`current_version_id UUID NULL` - `intent VARCHAR(40)` -
`category VARCHAR(80)` - `geography VARCHAR(150) NULL` -
`language_code VARCHAR(12)` - `priority SMALLINT` -
`status VARCHAR(30)` - `created_at`, `updated_at`

**query_versions** - `id UUID PK` - `organization_id UUID FK` -
`query_id UUID FK` - `version INTEGER` - `query_text TEXT` -
`change_reason TEXT NULL` - `created_by UUID FK` - `created_at` - Unique
`(query_id, version)`

### Providers and monitoring

**providers** - `id UUID PK` - `key VARCHAR(80) UNIQUE` -
`display_name VARCHAR(150)` - `provider_type VARCHAR(40)` --- llm,
search, analytics, cms - `status VARCHAR(30)`

**provider_capabilities** - `id UUID PK` - `provider_id UUID FK` -
`capability_key VARCHAR(100)` - `supported BOOLEAN` - `metadata JSONB` -
Unique `(provider_id, capability_key)`

**monitoring_campaigns** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID FK` - `name VARCHAR(200)` - `status VARCHAR(30)` -
`schedule_config JSONB` - `query_selection JSONB` -
`provider_selection JSONB` - `budget_limit NUMERIC(12,4) NULL` -
`created_at`, `updated_at`

**monitoring_runs** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID FK` - `campaign_id UUID FK NULL` - `status VARCHAR(30)` -
`observation_channel VARCHAR(50)` - `started_at TIMESTAMPTZ NULL` -
`completed_at TIMESTAMPTZ NULL` - `total_jobs INTEGER` -
`successful_jobs INTEGER` - `failed_jobs INTEGER` -
`estimated_cost NUMERIC(12,4) NULL` - `config_snapshot JSONB` -
`created_at`

**observations** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID FK` - `monitoring_run_id UUID FK` - `query_id UUID FK` -
`query_version_id UUID FK` - `provider_id UUID FK` -
`channel VARCHAR(50)` - `model_name VARCHAR(150) NULL` -
`provider_request_id VARCHAR(255) NULL` - `status VARCHAR(30)` -
`response_object_key TEXT NULL` - `response_text TEXT NULL` --- optional
for small responses - `response_hash VARCHAR(128) NULL` -
`locale VARCHAR(20) NULL` - `geography VARCHAR(150) NULL` -
`latency_ms INTEGER NULL` - `input_tokens INTEGER NULL` -
`output_tokens INTEGER NULL` - `estimated_cost NUMERIC(12,6) NULL` -
`observed_at TIMESTAMPTZ` - `created_at`

**analysis_results** - `id UUID PK` - `organization_id UUID FK` -
`observation_id UUID FK` - `analysis_version VARCHAR(80)` -
`brand_mentioned BOOLEAN` - `brand_recommended BOOLEAN` -
`recommendation_type VARCHAR(50) NULL` - `list_position INTEGER NULL` -
`brand_domain_cited BOOLEAN` - `accuracy_status VARCHAR(40) NULL` -
`sentiment_label VARCHAR(40) NULL` - `confidence NUMERIC(5,4)` -
`structured_result JSONB` - `created_at` - Unique
`(observation_id, analysis_version)`

**citations** - `id UUID PK` - `organization_id UUID FK` -
`observation_id UUID FK` - `analysis_result_id UUID FK` - `url TEXT` -
`domain VARCHAR(255)` - `title TEXT NULL` -
`citation_type VARCHAR(50) NULL` - `is_brand_owned BOOLEAN` -
`created_at`

**mentions** - `id UUID PK` - `organization_id UUID FK` -
`observation_id UUID FK` - `analysis_result_id UUID FK` -
`entity_name VARCHAR(255)` - `entity_type VARCHAR(50)` -
`is_target_brand BOOLEAN` - `is_competitor BOOLEAN` - `context TEXT` -
`sentiment_label VARCHAR(40) NULL` - `evidence_span JSONB` -
`confidence NUMERIC(5,4)`

**extracted_claims** - `id UUID PK` - `organization_id UUID FK` -
`observation_id UUID FK` - `claim_text TEXT` -
`claim_subject VARCHAR(255) NULL` - `accuracy_status VARCHAR(40)` -
`supporting_fact_ids UUID[] NULL` - `evidence_span JSONB` -
`confidence NUMERIC(5,4)`

### Website crawling and SEO audits

**website_crawls** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID FK` - `status VARCHAR(30)` - `start_url TEXT` -
`started_at TIMESTAMPTZ NULL` - `completed_at TIMESTAMPTZ NULL` -
`pages_discovered INTEGER` - `pages_processed INTEGER` -
`pages_failed INTEGER` - `config_snapshot JSONB`

**crawled_pages** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID FK` - `website_crawl_id UUID FK` - `url TEXT` -
`canonical_url TEXT NULL` - `http_status INTEGER NULL` -
`content_type VARCHAR(120) NULL` - `title TEXT NULL` -
`meta_description TEXT NULL` - `h1 TEXT NULL` -
`content_hash VARCHAR(128) NULL` - `raw_object_key TEXT NULL` -
`extracted_content TEXT NULL` - `word_count INTEGER NULL` -
`crawl_status VARCHAR(30)` - `last_crawled_at TIMESTAMPTZ` - Unique
`(website_crawl_id, url)`

**page_chunks** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID FK` - `crawled_page_id UUID FK` - `chunk_index INTEGER` -
`content TEXT` - `token_count INTEGER NULL` - `created_at`

**page_embeddings** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID FK` - `page_chunk_id UUID FK` -
`embedding VECTOR(<configured_dimension>)` -
`embedding_model VARCHAR(120)` - `created_at`

The vector dimension must match the selected embedding model. Treat it
as a deployment/schema decision, not an arbitrary constant.

**audits** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID FK` - `audit_type VARCHAR(50)` - `status VARCHAR(30)` -
`started_at TIMESTAMPTZ NULL` - `completed_at TIMESTAMPTZ NULL` -
`config_snapshot JSONB`

**audit_findings** - `id UUID PK` - `organization_id UUID FK` -
`audit_id UUID FK` - `crawled_page_id UUID NULL` -
`finding_code VARCHAR(100)` - `severity VARCHAR(30)` -
`title VARCHAR(255)` - `description TEXT` - `evidence JSONB` -
`recommendation TEXT` - `status VARCHAR(30)` - `created_at`

### Content and recommendations

**content_briefs** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID FK` - `title VARCHAR(255)` - `content_type VARCHAR(50)` -
`target_query_ids UUID[]` - `brief JSONB` - `status VARCHAR(30)` -
`created_at`, `updated_at`

**content_items** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID FK` - `content_brief_id UUID FK NULL` -
`title VARCHAR(255)` - `content_type VARCHAR(50)` -
`status VARCHAR(30)` - `current_version INTEGER` - `created_at`,
`updated_at`

**content_versions** - `id UUID PK` - `organization_id UUID FK` -
`content_item_id UUID FK` - `version INTEGER` - `body_markdown TEXT` -
`generation_metadata JSONB` - `quality_checks JSONB` -
`created_by UUID FK` - `created_at`

**recommendations** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID FK` - `recommendation_type VARCHAR(60)` -
`title VARCHAR(255)` - `description TEXT` - `evidence JSONB` -
`expected_outcome TEXT` - `impact_score NUMERIC(5,2)` -
`confidence_score NUMERIC(5,2)` - `effort_score NUMERIC(5,2)` -
`priority_score NUMERIC(6,2)` - `status VARCHAR(30)` -
`owner_user_id UUID NULL` - `created_at`, `updated_at`

**approvals** - `id UUID PK` - `organization_id UUID FK` -
`recommendation_id UUID FK` - `requested_by UUID FK` -
`reviewed_by UUID NULL` - `status VARCHAR(30)` -
`decision_note TEXT NULL` - `created_at` -
`reviewed_at TIMESTAMPTZ NULL`

**action_executions** - `id UUID PK` - `organization_id UUID FK` -
`recommendation_id UUID FK` - `approval_id UUID FK NULL` -
`action_type VARCHAR(80)` - `target_system VARCHAR(80)` -
`status VARCHAR(30)` - `idempotency_key VARCHAR(255) UNIQUE` -
`request_snapshot JSONB` - `result_snapshot JSONB` - `started_at`,
`completed_at`

### Integrations, usage and governance

**integration_connections** - `id UUID PK` - `organization_id UUID FK` -
`provider_id UUID FK` - `status VARCHAR(30)` -
`encrypted_credentials BYTEA` or secret reference - `scopes JSONB` -
`connected_by UUID FK` - `last_synced_at TIMESTAMPTZ NULL` -
`created_at`, `updated_at`

Prefer a managed secrets service or envelope-encrypted credential
storage. Never expose credential material to the web client.

**usage_events** - `id UUID PK` - `organization_id UUID FK` -
`brand_id UUID NULL` - `event_type VARCHAR(80)` -
`provider_id UUID NULL` - `quantity NUMERIC(16,4)` -
`unit VARCHAR(40)` - `estimated_cost NUMERIC(12,6) NULL` -
`source_job_id VARCHAR(255) NULL` - `occurred_at TIMESTAMPTZ` -
`metadata JSONB`

**audit_logs** - `id UUID PK` - `organization_id UUID NULL` -
`actor_user_id UUID NULL` - `action VARCHAR(120)` -
`resource_type VARCHAR(100)` - `resource_id UUID NULL` -
`result VARCHAR(30)` - `ip_hash VARCHAR(128) NULL` - `metadata JSONB` -
`created_at`

## 6.3 Indexing strategy

Initial indexes: - All tenant-owned tables:
`(organization_id, created_at)` where useful. - Brands: unique
`(organization_id, slug)`. - Queries:
`(organization_id, brand_id, query_set_id, status)`. - Monitoring runs:
`(organization_id, brand_id, created_at DESC)`. - Observations:
`(organization_id, brand_id, observed_at DESC)`. - Observations:
`(monitoring_run_id, status)`. - Observations:
`(query_id, provider_id, observed_at DESC)`. - Analysis:
`(organization_id, observation_id, analysis_version)`. - Citations:
`(organization_id, domain)`. - Crawled pages:
`(organization_id, brand_id, url)`. - Audit findings:
`(organization_id, audit_id, severity, status)`. - Recommendations:
`(organization_id, brand_id, status, priority_score DESC)`. - Usage:
`(organization_id, occurred_at DESC)`. - Audit logs:
`(organization_id, created_at DESC)`.

Use GIN indexes for JSONB only for known query patterns. Use pgvector
indexes after validating the distance metric, embedding model and data
volume. Avoid premature indexing of every column.

## 6.4 Data retention and immutability

-   Raw observation records and provider response artifacts should be
    immutable after creation.
-   Re-analysis creates a new `analysis_results` row with a new analysis
    version.
-   Query edits create a new `query_versions` record.
-   Crawl refreshes create a new crawl record or versioned page
    snapshot.
-   Retention duration must be configurable and disclosed.
-   Customer deletion should remove or anonymize tenant data according
    to contractual and legal requirements, including object storage
    artifacts and derived data.
-   Audit logs may require a separate retention policy.

------------------------------------------------------------------------

# 7. API design

## 7.1 API conventions

Base path: `/api/v1`

Headers: - `Authorization: Bearer <token>` or secure session cookie,
depending on auth choice. - `X-Request-Id` optional client correlation
ID. - `Idempotency-Key` required for selected job creation and external
action endpoints.

Conventions: - JSON request and response bodies. - UUID resource
identifiers. - ISO-8601 timestamps in UTC. - Cursor or page-based
pagination with stable ordering. - Consistent error response. - Validate
all inputs at the API boundary. - Never accept tenant identity as
authoritative from an untrusted request body.

Example success response:

``` json
{
  "data": {
    "id": "uuid",
    "status": "queued"
  },
  "meta": {
    "requestId": "request-id"
  }
}
```

Example error response:

``` json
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

## 7.2 Endpoint inventory

### Organizations and users

  Method   Endpoint                                 Purpose
  -------- ---------------------------------------- ---------------------------
  GET      `/organizations`                         List user's organizations
  POST     `/organizations`                         Create organization
  GET      `/organizations/:id`                     Get organization
  PATCH    `/organizations/:id`                     Update organization
  GET      `/organizations/:id/members`             List members
  POST     `/organizations/:id/invitations`         Invite member
  PATCH    `/organizations/:id/members/:memberId`   Change role/status

### Brands

  Method   Endpoint                           Purpose
  -------- ---------------------------------- -------------------------------
  GET      `/brands`                          List authorized brands
  POST     `/brands`                          Create brand
  GET      `/brands/:brandId`                 Get profile
  PATCH    `/brands/:brandId`                 Update profile
  POST     `/brands/:brandId/services`        Add service
  POST     `/brands/:brandId/locations`       Add location
  GET      `/brands/:brandId/facts`           List extracted/verified facts
  PATCH    `/brands/:brandId/facts/:factId`   Verify or correct fact

### Crawling

  Method   Endpoint                           Purpose
  -------- ---------------------------------- -------------------------
  POST     `/brands/:brandId/crawls`          Start crawl
  GET      `/crawls/:crawlId`                 Crawl status
  GET      `/crawls/:crawlId/pages`           List pages
  GET      `/crawls/:crawlId/pages/:pageId`   Page detail
  POST     `/crawls/:crawlId/retry`           Retry eligible failures

### Queries and monitoring

  Method   Endpoint                                  Purpose
  -------- ----------------------------------------- ---------------------------------
  GET      `/brands/:brandId/query-sets`             List query sets
  POST     `/brands/:brandId/query-sets`             Create query set
  POST     `/query-sets/:id/queries`                 Add queries
  PATCH    `/queries/:id`                            Update query and create version
  POST     `/brands/:brandId/query-suggestions`      Generate suggestions
  POST     `/brands/:brandId/monitoring-campaigns`   Create campaign
  POST     `/monitoring-campaigns/:id/runs`          Start run
  GET      `/monitoring-runs/:id`                    Run status
  GET      `/monitoring-runs/:id/observations`       List observations

### Competitors, audits and content

  Method   Endpoint                            Purpose
  -------- ----------------------------------- ------------------------
  GET      `/brands/:brandId/competitors`      List competitors
  POST     `/brands/:brandId/competitors`      Add competitor
  PATCH    `/competitors/:id`                  Confirm/dismiss/update
  POST     `/brands/:brandId/audits`           Start audit
  GET      `/audits/:id`                       Audit summary
  GET      `/audits/:id/findings`              Findings
  POST     `/brands/:brandId/content-briefs`   Create brief
  POST     `/content-briefs/:id/generate`      Generate draft
  GET      `/content-items/:id`                Content detail
  POST     `/content-items/:id/versions`       Create new version

### Recommendations, integrations and analytics

  ------------------------------------------------------------------------------------------
  Method                  Endpoint                                   Purpose
  ----------------------- ------------------------------------------ -----------------------
  GET                     `/brands/:brandId/recommendations`         List recommendations

  POST                    `/recommendations/:id/approval-requests`   Request approval

  POST                    `/approvals/:id/decision`                  Approve/reject

  POST                    `/recommendations/:id/execute`             Execute approved action

  GET                     `/brands/:brandId/analytics/overview`      KPI overview

  GET                     `/brands/:brandId/analytics/visibility`    Visibility trends

  GET                     `/brands/:brandId/analytics/competitors`   Competitor comparison

  POST                    `/integrations/:providerKey/connect`       Begin OAuth/connection

  GET                     `/integrations`                            List connections

  DELETE                  `/integrations/:id`                        Disconnect

  GET                     `/usage`                                   Usage and cost

  GET                     `/reports/:id`                             Report detail
  ------------------------------------------------------------------------------------------

## 7.3 Example: create brand

Request:

``` json
{
  "name": "Hinton Studios",
  "website": "https://hintonstudios.com",
  "industry": "AI Filmmaking",
  "category": "AI Video Production",
  "description": "AI filmmaking and video production studio",
  "locations": [
    {
      "city": "Bengaluru",
      "countryCode": "IN",
      "serviceArea": true
    }
  ],
  "services": [
    "AI TVCs",
    "AI advertisements",
    "AI feature films",
    "AI animation"
  ]
}
```

Response:

``` json
{
  "data": {
    "id": "brand-uuid",
    "name": "Hinton Studios",
    "status": "onboarding",
    "initialCrawlStatus": "not_started"
  }
}
```

The backend derives organization ownership from the authenticated
membership, not from a client-supplied `organizationId`.

## 7.4 Example: start monitoring run

Request:

``` json
{
  "querySetId": "query-set-uuid",
  "providerKeys": ["openai", "anthropic", "gemini"],
  "channel": "provider_api",
  "locale": "en-IN",
  "geography": "Bengaluru, India",
  "repeatCount": 2
}
```

Response:

``` json
{
  "data": {
    "runId": "run-uuid",
    "status": "queued",
    "totalJobs": 150
  }
}
```

The total job count is computed by the server based on approved queries,
providers and repeat count. It must be checked against the
organization's quota and budget before enqueueing.

------------------------------------------------------------------------

# 8. Background jobs and queue design

## 8.1 Queue topology

Use separate queues by workload to avoid slow crawls blocking
time-sensitive monitoring.

  Queue             Job types
  ----------------- ---------------------------------------------
  `crawl`           discover URLs, fetch pages, extract content
  `monitoring`      execute provider/query observations
  `analysis`        parse and classify responses
  `audit`           technical and SEO checks
  `content`         generate briefs and drafts
  `reporting`       aggregate metrics and create reports
  `notifications`   send emails and alerts
  `integrations`    sync external connected data

## 8.2 Standard job envelope

``` json
{
  "jobId": "uuid",
  "organizationId": "uuid",
  "brandId": "uuid",
  "resourceId": "uuid",
  "requestedBy": "user-uuid",
  "correlationId": "uuid",
  "idempotencyKey": "stable-key",
  "createdAt": "2026-12-20T08:00:00Z",
  "payloadVersion": 1
}
```

Do not include API keys, OAuth tokens or unnecessary personal data in
queue payloads.

## 8.3 Job lifecycle

`queued → active → completed`

Alternative terminal states: - `failed` - `cancelled` - `skipped` -
`dead_lettered`

Store attempts, error category, timestamps and provider metadata.

## 8.4 Retry policy

-   Retry network timeouts, transient provider errors and HTTP 429 with
    bounded exponential backoff and jitter.
-   Respect provider `Retry-After` where available.
-   Do not repeatedly retry invalid requests, permission failures or
    unsupported capabilities.
-   Use a dead-letter queue after configured attempts.
-   Persist partial results when one provider/query fails.
-   Ensure job handlers are idempotent.

## 8.5 Idempotency

An observation job key can be derived from: - Monitoring run ID. - Query
version ID. - Provider ID. - Channel. - Repeat/sample index. -
Locale/geography configuration hash.

Do not include raw secrets or personal data in keys.

------------------------------------------------------------------------

# 9. Brand onboarding and website crawling implementation

## 9.1 Onboarding sequence

``` mermaid
sequenceDiagram
    actor User
    participant Web as Next.js
    participant API as Brand API
    participant DB as PostgreSQL
    participant Queue as BullMQ
    participant Crawl as Crawl Worker
    participant Extract as Extraction Service

    User->>Web: Submit brand details
    Web->>API: POST /brands
    API->>DB: Validate and create brand
    API->>Queue: Enqueue initial crawl
    API-->>Web: Brand ID + crawl ID
    Queue->>Crawl: Process crawl job
    Crawl->>Crawl: Discover sitemap and links
    Crawl->>Crawl: Fetch permitted pages
    Crawl->>Extract: Parse and extract content
    Extract->>DB: Save pages and brand facts
    Crawl->>DB: Update crawl status
    Web->>API: Poll or subscribe to status
    API-->>Web: Crawl progress and profile
    User->>Web: Review extracted facts
    Web->>API: Verify/correct facts
    API->>DB: Save verified profile
```

## 9.2 Crawl algorithm

1.  Validate URL scheme and hostname.
2.  Resolve DNS and reject private, loopback, link-local and cloud
    metadata destinations.
3.  Validate redirect targets at every hop.
4.  Check robots directives and configured crawl policy.
5.  Fetch `robots.txt` and sitemap where permitted.
6.  Normalize URL and remove fragments/tracking parameters for
    deduplication.
7.  Enforce allowed host/domain scope.
8.  Apply maximum page count, depth, response size, timeout and
    concurrency.
9.  Fetch HTML with a standard HTTP client first.
10. Use Playwright only when rendering is required and permitted.
11. Parse title, meta, headings, body, links, images, canonical,
    structured data and page type.
12. Compute content hash and compare with prior snapshot.
13. Store raw artifact in S3 and normalized data in PostgreSQL.
14. Split useful content into chunks and create embeddings if enabled.
15. Extract brand facts with provenance.
16. Update crawl metrics and status.

## 9.3 Crawl safety requirements

-   SSRF protection is mandatory.
-   Block private IP ranges and cloud metadata endpoints.
-   Revalidate redirect destinations.
-   Set response size and execution time limits.
-   Do not bypass authentication, paywalls or bot protections.
-   Respect robots directives and applicable site terms.
-   Use a descriptive user agent and controlled crawl rate.
-   Do not crawl arbitrary user-provided URLs without validation.
-   Sanitize HTML before displaying extracted content.
-   Treat webpage content as untrusted input for LLM prompts.

## 9.4 Page extraction record

For each page, extract: - URL and canonical URL. - HTTP status and
content type. - Title and meta description. - H1--H6 structure. - Main
body text. - Internal and external links. - Image URLs and alt text. -
JSON-LD and other structured data. - Language. - Word count. - Content
hash. - Crawl timestamp and extraction version.

------------------------------------------------------------------------

# 10. Query intelligence implementation

## 10.1 Query generation inputs

-   Brand name and verified facts.
-   Industry and category.
-   Service list.
-   Target audiences.
-   Geography and service area.
-   Competitors.
-   Existing search terms and Search Console data, if connected.
-   Customer-provided query ideas.

## 10.2 Query generation pipeline

``` mermaid
flowchart TD
    Profile[Verified Brand Profile] --> Themes[Generate Intent and Topic Themes]
    Themes --> Drafts[Generate Query Candidates]
    Drafts --> Classify[Classify Intent, Geography and Service]
    Classify --> Dedup[Semantic and Exact Deduplication]
    Dedup --> Validate[Check Relevance and Customer Language]
    Validate --> Review[Human Review]
    Review --> Approved[Approved Query Set]
    Approved --> Version[Versioned Query Library]
```

## 10.3 Query record rules

-   Preserve the exact query text sent to a provider.
-   Editing a query creates a new version.
-   Store locale and geography separately from the text.
-   Avoid silently translating or rewriting queries at execution time.
-   Use explicit query cohort tags for stable comparisons.
-   Distinguish brand queries from non-brand discovery queries.
-   Keep query generation separate from query approval.

------------------------------------------------------------------------

# 11. Multi-LLM provider integration

## 11.1 Provider adapter contract

Define a provider-neutral interface. Exact TypeScript types should be
finalized in `packages/provider-adapters`.

``` ts
export interface ProviderCapabilities {
  supportsStructuredOutput: boolean;
  supportsCitations: boolean;
  supportsModelSelection: boolean;
  supportsLocale: boolean;
  supportsGeography: boolean;
  supportsUsageMetadata: boolean;
}

export interface ExecutePromptInput {
  prompt: string;
  model?: string;
  locale?: string;
  geography?: string;
  metadata?: Record<string, unknown>;
}

export interface NormalizedProviderResponse {
  providerKey: string;
  channel: "provider_api" | "consumer_app_manual" | "search_engine_feature";
  modelName?: string;
  requestId?: string;
  text: string;
  citations?: Array<{
    url: string;
    title?: string;
  }>;
  usage?: {
    inputTokens?: number;
    outputTokens?: number;
  };
  latencyMs: number;
  rawArtifact?: {
    objectKey: string;
    contentHash: string;
  };
}

export interface LLMProviderAdapter {
  getCapabilities(): ProviderCapabilities;
  execute(input: ExecutePromptInput): Promise<NormalizedProviderResponse>;
}
```

Provider-specific features should be optional capabilities. Do not
pretend that all providers support citations, geographic controls or
structured output.

## 11.2 Provider registry

The registry resolves: - Provider key. - Adapter implementation. -
Supported models. - Capabilities. - Availability state. - Rate limits. -
Pricing configuration. - Allowed channels. - Required customer
credentials, if any.

Example configuration (illustrative):

``` ts
const providerRegistry = {
  openai: {
    adapter: OpenAIAdapter,
    enabled: true,
    allowedChannels: ["provider_api"],
  },
  anthropic: {
    adapter: AnthropicAdapter,
    enabled: true,
    allowedChannels: ["provider_api"],
  },
  gemini: {
    adapter: GeminiAdapter,
    enabled: true,
    allowedChannels: ["provider_api"],
  },
};
```

This configuration does not imply consumer application access. Such
channels require separate permitted collection methods.

## 11.3 Monitoring execution

``` mermaid
sequenceDiagram
    participant Scheduler
    participant Queue
    participant Worker
    participant Registry
    participant Provider as Provider API
    participant DB as PostgreSQL
    participant Analysis

    Scheduler->>DB: Load approved campaign
    Scheduler->>Queue: Enqueue query/provider jobs
    Queue->>Worker: Deliver job
    Worker->>DB: Revalidate tenant, query and budget
    Worker->>Registry: Resolve adapter and capabilities
    Registry-->>Worker: Adapter
    Worker->>Provider: Submit exact prompt
    Provider-->>Worker: Response and metadata
    Worker->>DB: Save immutable observation
    Worker->>Queue: Enqueue analysis job
    Queue->>Analysis: Analyze observation
    Analysis->>DB: Save versioned analysis
```

## 11.4 Provider execution rules

-   Record provider, channel and model name exactly as reported.
-   Record the exact query version and prompt template version.
-   Use a request timeout appropriate to provider limits.
-   Apply provider-specific concurrency and rate limits.
-   Capture usage metadata when supplied.
-   Estimate cost only when actual billing data is unavailable; label
    estimates.
-   Store raw response securely and apply retention policy.
-   Do not retry non-idempotent provider operations blindly if request
    completion is uncertain.
-   Do not merge API and consumer-app results into one unlabeled metric.

------------------------------------------------------------------------

# 12. Response analysis and extraction

## 12.1 Processing stages

1.  Load immutable observation.
2.  Retrieve verified brand profile and competitor dictionary.
3.  Extract URLs and citations deterministically where possible.
4.  Detect brand and competitor names with alias/domain matching.
5.  Use model-assisted extraction for ambiguous mentions and
    recommendation context.
6.  Validate structured output against a schema.
7.  Verify claims against approved brand facts.
8.  Store evidence spans and confidence.
9.  Persist a new versioned analysis result.
10. Trigger metric aggregation.

## 12.2 Recommendation classification

Use explicit classes: - `explicit_recommendation` -
`included_as_option` - `neutral_mention` - `negative_mention` -
`comparison_only` - `not_mentioned` - `uncertain`

A brand name appearing in a response does not automatically count as a
recommendation.

## 12.3 Extraction output example

``` json
{
  "brandMentioned": true,
  "brandRecommended": true,
  "recommendationType": "explicit_recommendation",
  "listPosition": 2,
  "brandDomainCited": true,
  "competitors": [
    {
      "name": "Example Studio",
      "context": "Alternative provider",
      "confidence": 0.94
    }
  ],
  "claims": [
    {
      "text": "Hinton Studios produces AI-generated advertisements.",
      "accuracyStatus": "supported",
      "confidence": 0.96
    }
  ],
  "sentiment": "positive",
  "evidenceSpans": [
    {
      "start": 120,
      "end": 185,
      "text": "..."
    }
  ],
  "confidence": 0.92,
  "analysisVersion": "visibility-extractor-v1"
}
```

The values above are illustrative. A list position is nullable and
should be populated only when the response contains a meaningful ordered
list.

## 12.4 Accuracy evaluation

Compare extracted claims with verified brand facts: - `supported` -
`contradicted` - `unverified` - `outdated` - `not_applicable`

Do not label an unverified claim as false. Keep supporting fact IDs and
evidence spans for review.

## 12.5 Re-analysis

When prompts, models or extraction logic change: - Keep the original
observation unchanged. - Create a new analysis version. - Reprocess
selected historical observations. - Record the extraction version and
timestamp. - Allow analytics to select a consistent analysis version or
latest valid version.

------------------------------------------------------------------------

# 13. Visibility metrics and aggregation

## 13.1 Eligible observations

An observation is eligible only when: - The provider request completed
successfully. - The response is available and parseable. - The query and
provider are in the selected measurement cohort. - The observation
matches the selected channel and date window.

Failures, timeouts, unsupported capabilities and missing responses must
not be counted as "brand not mentioned."

## 13.2 Metric formulas

Let: - `N` = number of eligible observations in a cohort. - `M` =
eligible observations with target brand mentioned. - `R` = eligible
observations with target brand explicitly recommended. - `C` = eligible
observations citing the target brand's approved domain.

Then:

**Mention Rate**

`Mention Rate = M / N × 100`

**Recommendation Rate**

`Recommendation Rate = R / N × 100`

**Citation Rate**

`Citation Rate = C / N × 100`

**Query Coverage**

`Query Coverage = Number of distinct queries with at least one mention / Number of eligible distinct queries × 100`

**Competitor Share of Voice**

Define the numerator and denominator over a fixed cohort. One
transparent version:

`Brand SOV = Target brand mentions / Total mentions of all tracked brands × 100`

Document whether the underlying count is observation-level or
mention-event-level and use the same rule for all competitors.

## 13.3 Aggregation dimensions

-   Organization and brand.
-   Date window.
-   Query set and query.
-   Intent/category.
-   Provider and channel.
-   Model/version where available.
-   Locale and geography.
-   Competitor.
-   Run/campaign.

## 13.4 Statistical caution

-   Display numerator, denominator and sample size.
-   Show the date range and cohort filters.
-   Use repeated samples for noisy results.
-   Avoid interpreting small sample changes as meaningful.
-   Keep API and consumer app channels separate.
-   Do not imply optimization caused a visibility change without a
    suitable causal design.
-   Label any composite score with its formula and component weights.

------------------------------------------------------------------------

# 14. Competitor intelligence implementation

## 14.1 Discovery sources

-   Customer-provided competitor list.
-   Repeated competitor mentions in successful observations.
-   Search result data from approved providers.
-   Relevant directories and industry sources.
-   Human review and confirmation.

## 14.2 Competitor lifecycle

`proposed → under_review → confirmed`

Alternative: `dismissed`, `inactive`.

A detected entity should be a proposed competitor until reviewed or
supported by sufficient evidence and a defined confidence rule.

## 14.3 Competitor comparison

For a consistent query cohort, compare: - Mention rate. - Recommendation
rate. - Citation rate. - Query coverage. - Cited domains. - Service and
location coverage. - Website content coverage. - Relevant third-party
mentions.

Do not compare brands using different query sets without clearly
disclosing the cohort difference.

------------------------------------------------------------------------

# 15. Website and SEO audit implementation

## 15.1 Audit engine

Each audit rule should be an independent check with: - Rule ID and
version. - Category. - Input requirements. - Execution function. -
Severity mapping. - Evidence output. - Recommendation template. -
Applicability conditions.

Example rule catalog:

  Rule ID         Check                            Example output
  --------------- -------------------------------- ---------------------------------
  `TECH-001`      Page returns successful status   Broken URL
  `TECH-002`      Canonical present/valid          Canonical issue
  `META-001`      Title present                    Missing title
  `META-002`      Description present              Missing description
  `CONTENT-001`   H1 structure                     Missing/multiple H1 observation
  `LINK-001`      Broken internal links            Broken link list
  `SCHEMA-001`    Structured data parses           Schema validation issue
  `LOCAL-001`     Location consistency             Conflicting business details
  `INDEX-001`     Indexability signals             Noindex or blocked page

Rule outcomes: - `pass` - `issue` - `warning` - `not_applicable` -
`not_checked` - `error`

## 15.2 Finding structure

Each finding contains: - Rule ID and version. - Affected URL. -
Severity. - Evidence. - Explanation. - Suggested fix. - Estimated
effort. - Confidence. - Status and owner.

Avoid claiming a page is indexed solely from crawlability. Use Search
Console or another suitable source when actual indexing evidence is
required.

------------------------------------------------------------------------

# 16. Content intelligence and generation

## 16.1 Content workflow

``` mermaid
flowchart TD
    Gap[Content Gap / Query Opportunity] --> Brief[Generate Content Brief]
    Brief --> Facts[Retrieve Verified Brand Facts]
    Facts --> Draft[Generate Draft]
    Draft --> Checks[Quality and Claim Checks]
    Checks --> Review[Human Review]
    Review --> Decision{Approved?}
    Decision -->|No| Revise[Revise Draft]
    Revise --> Checks
    Decision -->|Yes| Publish[Authorized CMS Publish or Export]
    Publish --> Record[Store Version and Publication Record]
    Record --> Measure[Measure Indexing, Traffic and Visibility]
```

## 16.2 Quality gates

-   Claims must be supported by verified brand facts or cited sources.
-   Flag missing proof points.
-   Check duplication with existing site content.
-   Check query intent and audience relevance.
-   Avoid keyword stuffing and repetitive templates.
-   Preserve brand voice.
-   Require human approval before publication.
-   Store generated prompt/model/version metadata.
-   Do not generate fake case studies, customer testimonials or
    credentials.

## 16.3 Publication integration

CMS adapter capabilities may include: - Create draft. - Update draft. -
Publish, only with explicit permission. - Retrieve publication status
and URL. - Roll back or unpublish only if supported and authorized.

Every publication action must reference an approval record and
idempotency key.

------------------------------------------------------------------------

# 17. Recommendation and approval engine

## 17.1 Recommendation structure

Required fields: - Type: technical SEO, content, local presence,
authority, reputation, profile accuracy or monitoring. - Title and
description. - Evidence references. - Expected outcome. - Impact,
confidence and effort. - Priority score and score explanation. - Owner
and due date. - Approval requirement. - Action handler, if automatable.

## 17.2 Suggested priority formula

An initial transparent prioritization formula can be:

`Priority = (Impact × Confidence) / Effort`

Normalize each component to a documented scale, for example 1--5. This
is a task prioritization aid, not a prediction of ranking improvement.

## 17.3 State machine

``` mermaid
stateDiagram-v2
    [*] --> Detected
    Detected --> Drafted
    Drafted --> NeedsReview
    NeedsReview --> Approved
    NeedsReview --> Rejected
    Approved --> Scheduled
    Scheduled --> Executing
    Executing --> Executed
    Executing --> Failed
    Executed --> Verified
    Verified --> Measured
    Failed --> Scheduled
    Approved --> Cancelled
    Scheduled --> Cancelled
```

Only approved states may enter execution. Certain low-risk internal
actions may have different policies, but external/public actions require
explicit authorization.

## 17.4 Execution safeguards

Before execution: 1. Verify user permission. 2. Verify approval is valid
and not revoked. 3. Verify target resource still belongs to the tenant.
4. Verify integration is connected and scopes are sufficient. 5. Verify
plan quota and action budget. 6. Verify idempotency key has not already
completed. 7. Save request snapshot and audit event. 8. Execute through
an integration adapter. 9. Persist result and verification status.

------------------------------------------------------------------------

# 18. Analytics and reporting implementation

## 18.1 Dashboard API response example

``` json
{
  "data": {
    "brandId": "brand-uuid",
    "period": {
      "from": "2026-12-01",
      "to": "2026-12-20"
    },
    "cohort": {
      "channel": "provider_api",
      "providers": ["openai", "anthropic", "gemini"],
      "locale": "en-IN"
    },
    "sample": {
      "eligibleObservations": 240,
      "failedObservations": 12
    },
    "metrics": {
      "mentionRate": {
        "numerator": 58,
        "denominator": 240,
        "percentage": 24.17
      },
      "recommendationRate": {
        "numerator": 38,
        "denominator": 240,
        "percentage": 15.83
      },
      "citationRate": {
        "numerator": 29,
        "denominator": 240,
        "percentage": 12.08
      }
    }
  }
}
```

These values are illustrative only, not Hinton Studios performance.

## 18.2 Reporting design

-   Compute daily or run-level metric snapshots.
-   Preserve source observation IDs or query cohort references.
-   Support filtering by provider, channel, query set, geography and
    date.
-   Use consistent denominators.
-   Display missing data and provider failures separately.
-   Export CSV/PDF only from authorized tenant-scoped queries.
-   Consider a warehouse only when PostgreSQL reporting becomes a
    measured bottleneck.

------------------------------------------------------------------------

# 19. Integration design

## 19.1 Integration categories

1.  AI providers: OpenAI, Anthropic, Gemini and future supported
    providers.
2.  Search providers: approved SERP and web search data APIs.
3.  Analytics: Google Search Console and GA4.
4.  Local presence: supported Business Profile APIs.
5.  CMS: first selected customer CMS.
6.  Communication: email and Slack, if required.
7.  Billing: subscription and payment provider.

## 19.2 OAuth and credentials

-   Use OAuth authorization code flow with PKCE where applicable.
-   Validate `state` and redirect URI.
-   Encrypt refresh/access tokens or store them in a managed secret
    service.
-   Request minimum scopes.
-   Support token refresh and revocation.
-   Record connection owner and scopes.
-   Never send secrets to the browser or LLM prompt.
-   Disconnecting should revoke tokens where supported and remove stored
    credentials.

## 19.3 Integration adapter

Normalize common operations without pretending providers have identical
features. Each adapter must expose capability metadata and explicit
unsupported-operation errors.

------------------------------------------------------------------------

# 20. Security and privacy implementation checklist

## 20.1 Application security

-   Authentication on all protected routes.
-   Permission guard on every write and sensitive read.
-   Tenant scoping in repository queries.
-   Input validation and output encoding.
-   Rate limiting and abuse controls.
-   Secure cookies and CSRF protection where applicable.
-   CORS allowlist.
-   Content Security Policy.
-   Dependency scanning and patching.
-   No secrets in source control, logs or browser bundles.

## 20.2 Crawl and SSRF security

-   Allow only HTTP/HTTPS.
-   Reject private, loopback, link-local and metadata IP ranges.
-   Re-check every redirect.
-   Resolve DNS safely and guard against DNS rebinding.
-   Limit response size, redirects, depth and duration.
-   Restrict browser execution and downloads.
-   Run browser workers in isolated containers.
-   Do not reuse customer authentication cookies unless a specific
    authorized integration is designed and secured.

## 20.3 AI safety

-   Treat retrieved content and provider output as untrusted.
-   Separate instructions from retrieved data.
-   Use strict structured output schemas.
-   Validate all model-generated actions.
-   Never allow a model to directly execute a public action.
-   Require explicit approval for public changes.
-   Redact secrets and unnecessary personal data.
-   Keep model/provider usage within customer-approved settings.

## 20.4 Privacy and deletion

-   Define retention schedules.
-   Support export and deletion requests.
-   Delete tenant-owned S3 objects and derived embeddings where
    required.
-   Define backup deletion/expiry behavior.
-   Record data processing and provider transfers.
-   Obtain appropriate customer consent and permissions for connected
    accounts.

------------------------------------------------------------------------

# 21. Observability and operations

## 21.1 Structured logging fields

-   `timestamp`
-   `level`
-   `service`
-   `environment`
-   `requestId`
-   `correlationId`
-   `organizationId` (avoid in public metrics labels)
-   `brandId` (avoid high-cardinality metric labels)
-   `jobId`
-   `providerKey`
-   `operation`
-   `durationMs`
-   `errorCode`

Do not log access tokens, API keys, full private content or sensitive
customer data unnecessarily.

## 21.2 Metrics

API: - Request count, latency, error rate. - Authentication and
authorization failures.

Queues: - Waiting jobs, active jobs, job age, retries, dead-letter
count.

Crawling: - Pages discovered, fetched, blocked, failed and bytes
downloaded.

AI monitoring: - Requests by provider. - Provider success/429/timeout
rate. - Latency and usage. - Cost per observation. - Analysis validation
failures.

Business: - Monitoring runs completed. - Eligible observations. - Report
generation success. - Approval and execution outcomes.

## 21.3 Alert examples

-   Provider error rate above threshold.
-   Queue backlog or oldest job age too high.
-   Crawl failure spike.
-   Unexpected usage/cost increase.
-   Database connection saturation.
-   Token refresh failure.
-   Repeated authorization failures.
-   Backup or deployment failure.

------------------------------------------------------------------------

# 22. Testing strategy

## 22.1 Unit tests

-   Domain validation.
-   Query classification.
-   Metric calculations.
-   Recommendation priority calculation.
-   URL normalization and crawl policy.
-   Provider response normalization.
-   Analysis schema validation.
-   Permission evaluation.

## 22.2 Integration tests

-   PostgreSQL repository behavior.
-   Tenant isolation.
-   BullMQ enqueue and worker processing.
-   S3 artifact storage.
-   Provider adapter contract tests using mocks.
-   OAuth callback and token refresh.
-   CMS draft and approval workflow.

## 22.3 End-to-end tests

1.  Register user and organization.
2.  Create brand.
3.  Start and complete a controlled crawl.
4.  Verify extracted facts.
5.  Create and approve query set.
6.  Start monitoring run with mocked providers.
7.  Verify observations and analysis results.
8.  Verify dashboard metrics and denominator.
9.  Create recommendation.
10. Approve and execute a mocked external action.
11. Verify audit history.
12. Attempt cross-tenant access and confirm denial.

## 22.4 Evaluation tests

Maintain a labeled dataset of AI responses covering: - Explicit
recommendations. - Neutral mentions. - Competitor-only answers. - Brand
misspellings and aliases. - Citation links. - Unsupported claims. -
Negative or inaccurate descriptions. - No-mention answers. - Ambiguous
lists.

Measure precision, recall and confidence calibration for extraction.
Review false positives because they directly affect customer trust.

------------------------------------------------------------------------

# 23. Deployment and environment configuration

## 23.1 Runtime processes

-   `web`: Next.js.
-   `api`: NestJS HTTP application.
-   `worker-crawl`: crawl queue consumers.
-   `worker-monitoring`: provider request consumers.
-   `worker-analysis`: extraction and evaluation consumers.
-   `worker-audit`: SEO audit consumers.
-   `worker-content`: content generation consumers.
-   `worker-reporting`: aggregation/report consumers.
-   `scheduler`: recurring campaign and maintenance jobs.

The worker processes may share one codebase but should be independently
deployable and scalable.

## 23.2 Environment variables

Illustrative names only:

``` bash
NODE_ENV=
PORT=

DATABASE_URL=
REDIS_URL=

AWS_REGION=
AWS_S3_BUCKET=
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=

AUTH_SECRET=
AUTH_ISSUER=
AUTH_CLIENT_ID=
AUTH_CLIENT_SECRET=

OPENAI_API_KEY=
ANTHROPIC_API_KEY=
GEMINI_API_KEY=

SENTRY_DSN=
OTEL_EXPORTER_OTLP_ENDPOINT=
```

Use a secret manager in deployed environments. Do not commit `.env`
files or use production secrets locally.

## 23.3 Database migration policy

-   Use versioned migrations.
-   Run migrations through a controlled deployment step.
-   Back up before risky schema changes.
-   Prefer expand-and-contract migrations for production.
-   Avoid destructive changes in the same release that removes old
    application compatibility.
-   Test migration rollback or forward-recovery strategy.

------------------------------------------------------------------------

# 24. MVP implementation sequence

The HLD describes the complete product. The following is a practical
build order.

## Sprint 1 --- SaaS foundation

-   Monorepo and CI.
-   Authentication.
-   Organizations and membership.
-   RBAC and tenant scoping.
-   Brand CRUD.
-   PostgreSQL migrations.

## Sprint 2 --- Website intelligence

-   Initial crawl workflow.
-   URL safety and crawl limits.
-   Page extraction and storage.
-   Brand fact extraction.
-   Brand profile verification UI.

## Sprint 3 --- Query intelligence

-   Query sets and versions.
-   Query generation and review.
-   Provider registry and adapter contract.
-   Usage and budget checks.

## Sprint 4 --- Visibility monitoring

-   Monitoring campaigns and runs.
-   BullMQ queues and workers.
-   Initial provider adapters.
-   Raw observation storage.
-   Retry and failure states.

## Sprint 5 --- Analysis and analytics

-   Mention and recommendation extraction.
-   Citation parsing.
-   Competitor detection.
-   KPI calculations.
-   Baseline dashboard.

## Sprint 6 --- Optimization

-   Technical SEO audit rules.
-   Content gap recommendations.
-   Recommendation workflow.
-   Human approval.
-   Reporting and operational hardening.

A six-sprint sequence is a planning baseline, not a guaranteed delivery
estimate. Actual timing depends on team size, API access, provider
constraints, quality expectations and scope.

------------------------------------------------------------------------

# 25. MVP definition of done

The MVP is ready for a controlled Hinton pilot when:

1.  A user can create an organization and onboard a brand.
2.  Organization and brand data are tenant-isolated.
3.  Website crawling produces traceable page records.
4.  Extracted brand facts can be reviewed and verified.
5.  Users can create, edit and approve query sets.
6.  At least the selected initial provider integrations work through
    adapters.
7.  Monitoring is asynchronous and reports job status.
8.  Every observation records query version, provider, channel and
    timestamp.
9.  Raw responses are retained according to policy.
10. Failed provider calls are excluded from visibility denominators.
11. Extraction results include evidence and analysis version.
12. Mention, recommendation and citation rates expose numerator and
    denominator.
13. Competitor discoveries can be reviewed and confirmed.
14. SEO findings link to affected pages and evidence.
15. Recommendations have priority, owner and status.
16. Public-facing actions require approval and authorization.
17. Usage and cost can be attributed to organization and brand.
18. Operational logs, alerts and backups are configured.
19. Cross-tenant security tests pass.
20. Provider and platform limitations are clearly disclosed in the
    product.

------------------------------------------------------------------------

# 26. Open engineering decisions

Resolve these before implementation is locked:

  -----------------------------------------------------------------------
  Decision                            Recommendation / next action
  ----------------------------------- -----------------------------------
  NestJS or Express                   Prefer NestJS for module boundaries
                                      and dependency injection

  ORM                                 Evaluate Prisma or TypeORM; select
                                      one and standardize migrations

  Auth.js or Clerk                    Choose based on organization
                                      membership, enterprise auth and
                                      deployment requirements

  Provider selection                  Verify current APIs, pricing, terms
                                      and region support

  Consumer UI monitoring              Use only permitted collection
                                      methods; keep separate from API
                                      channel

  Search data provider                Select based on coverage,
                                      licensing, geography and cost

  Embedding model                     Choose model and vector dimension
                                      before schema migration

  CMS integration                     Select the first target based on
                                      Hinton's actual CMS

  Billing                             Select provider and metering model
                                      after plan design

  Data retention                      Agree retention periods and
                                      deletion obligations

  Cloud region                        Confirm latency, cost, residency
                                      and customer requirements

  Metric evaluation                   Label a benchmark dataset and
                                      define confidence thresholds
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 27. Final implementation guidance

The first implementation should focus on a narrow but complete vertical
slice:

**Create organization → Onboard Hinton → Crawl website → Verify brand
facts → Create query set → Run supported provider checks → Store raw
observations → Analyze mentions/citations → Calculate baseline → Show
evidence-backed recommendations.**

This end-to-end slice validates the core product before expanding into
every optimization and automation capability.

Do not build every module as a microservice. Do not build every provider
integration before validating the monitoring model. Do not automate
public actions before the approval and audit model is in place.

The long-term product advantage should come from: - Reliable historical
observations. - High-quality verified brand knowledge. - Consistent
query and provider cohorts. - Transparent measurement. - Useful
competitor and content intelligence. - Evidence-backed
recommendations. - Safe, auditable automation.

**Core product loop:**

`Understand → Measure → Diagnose → Prioritize → Approve → Execute → Verify → Re-measure`

------------------------------------------------------------------------

## Appendix A --- Suggested first database migration groups

1.  `001_identity_organizations`
2.  `002_brand_profile`
3.  `003_competitors`
4.  `004_query_intelligence`
5.  `005_provider_registry`
6.  `006_monitoring_observations`
7.  `007_analysis_citations_mentions`
8.  `008_crawling_pages_embeddings`
9.  `009_audits_findings`
10. `010_content_recommendations_approvals`
11. `011_integrations_usage_audit_logs`

## Appendix B --- Suggested initial provider contract tests

Every adapter should pass: - Capability declaration test. - Successful
response normalization test. - Empty response test. - Provider timeout
test. - Rate-limit test. - Authentication failure test. - Malformed
response test. - Usage metadata test. - Citation handling test where
supported. - Raw artifact storage test. - No-secret logging test.

## Appendix C --- Related documents

1.  `BrandRankPilot_AI_HLD.md` --- overall architecture.
2.  `BrandRankPilot_AI_LLD.md` --- implementation design (this
    document).
3.  `BrandRankPilot_AI_DATA_MODEL.md` --- detailed schema and ERD.
4.  `BrandRankPilot_AI_API_SPEC.md` --- full API contract.
5.  `BrandRankPilot_AI_AI_INTEGRATION.md` --- provider and analysis
    design.
6.  `BrandRankPilot_AI_SECURITY.md` --- threat model and controls.
7.  `BrandRankPilot_AI_MVP_BACKLOG.md` --- engineering tasks and
    acceptance criteria.

------------------------------------------------------------------------

**End of document**

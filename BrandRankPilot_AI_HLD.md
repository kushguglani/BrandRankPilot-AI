# BrandRankPilot AI --- High-Level Design (HLD)

**Document type:** High-Level Design\
**Product:** BrandRankPilot AI\
**Version:** 1.0 (Initial architecture proposal)\
**Date:** 20 December 2026\
**Status:** Draft for product and engineering review\
**Initial pilot:** Hinton Studios --- AI Filmmaking / AI Video
Production, Bengaluru, India

------------------------------------------------------------------------

## 1. Executive summary

BrandRankPilot AI is a multi-tenant SaaS platform for **AI brand
visibility, intelligence, optimization and workflow automation**.

The platform helps a business understand how it is represented and
discovered across AI-powered search and conversational experiences,
identify gaps relative to competitors, and take evidence-based actions
to improve its online discoverability, relevance, authority and trust.

It is broader than traditional SEO. SEO and website optimization are
important inputs and action areas, but the product's central outcome is
to measure and improve a brand's likelihood of being discovered,
mentioned, cited and recommended in relevant AI-generated answers.

The platform must not promise a fixed AI ranking or guaranteed
recommendation. AI responses vary by prompt wording, model, product
surface, geography, user context, retrieval sources and time.
BrandRankPilot AI will therefore measure repeated observations and
trends using transparent metrics.

### 1.1 Product pillars

1.  **Brand Intelligence** --- discover and measure the brand's current
    online and AI-search visibility.
2.  **Brand Optimization** --- identify and prioritize improvements to
    website content, technical SEO, local presence, reputation and
    authority.
3.  **Brand Automation** --- execute approved, auditable workflows and
    publishing or configuration actions.

### 1.2 Initial pilot

  -----------------------------------------------------------------------
  Attribute                           Initial value
  ----------------------------------- -----------------------------------
  Brand                               Hinton Studios

  Website                             https://hintonstudios.com

  Industry                            AI filmmaking / AI video production

  Geography                           Bengaluru, India; broader India
                                      queries

  Audiences                           Brands, advertising agencies,
                                      filmmakers

  Services                            AI TVCs, AI ads, AI feature films,
                                      AI animation

  Initial objective                   Establish a reliable baseline and
                                      improve relevant AI discovery
                                      visibility
  -----------------------------------------------------------------------

The underlying data model and tenant boundaries must support many
unrelated businesses, industries and locations.

------------------------------------------------------------------------

## 2. Goals, non-goals and design principles

### 2.1 Goals

-   Support multiple organizations, users, workspaces and brands.
-   Onboard a brand from structured input and authorized website
    crawling.
-   Build and maintain a verified brand knowledge profile.
-   Discover customer-intent queries by industry, service, audience and
    geography.
-   Run repeatable visibility checks across supported AI/search sources.
-   Preserve raw responses, citations, timestamps, prompt versions and
    run metadata.
-   Extract brand mentions, recommendations, competitors, citations,
    sentiment/context and factual accuracy.
-   Compare a brand with competitors using consistent query sets and
    observation windows.
-   Audit website, technical SEO, local SEO, content and structured
    data.
-   Find authority and reputation opportunities without fabricating
    endorsements or mentions.
-   Generate evidence-backed recommendations and content briefs.
-   Require approval and permissions before external changes or
    publication.
-   Measure progress, costs, operational health and business outcomes.

### 2.2 Non-goals for the first MVP

-   Guaranteeing that any AI assistant will recommend a customer.
-   Claiming that API output is identical to a consumer application's
    answer.
-   Automatically publishing content or changing a production website
    without authorization.
-   Fabricating reviews, testimonials, citations, backlinks or
    third-party endorsements.
-   Building a full social media management suite, CRM or advertising
    platform.
-   Supporting every AI/search platform on day one.
-   Replacing established analytics, search-console or website-hosting
    products.

### 2.3 Design principles

1.  **Evidence before recommendations:** every insight should link to
    observations, pages, citations or source data.
2.  **Repeatability:** version queries, prompts, parsers and measurement
    definitions.
3.  **Tenant isolation:** every customer-owned record is scoped to an
    organization and, where relevant, a brand.
4.  **Human approval:** external side effects are permissioned,
    reviewable and auditable.
5.  **Provider abstraction:** AI and search providers can be added,
    replaced or disabled independently.
6.  **Modular monolith first:** keep the initial system straightforward;
    separate workers and services when scale or ownership justifies it.
7.  **Cost-aware execution:** schedule, sample, cache and meter
    expensive external calls.
8.  **Data provenance:** preserve where every fact, answer, citation and
    recommendation came from.
9.  **No ranking guarantees:** report observed visibility and
    confidence, not a deterministic universal rank.
10. **Security and compliance by design:** respect provider terms,
    robots and crawl policies, privacy obligations, rate limits and
    customer permissions.

------------------------------------------------------------------------

## 3. Scope and capability map

The product is organized into the following capabilities. They are
logical modules; they do not need to be separate deployable
microservices in the MVP.

  -----------------------------------------------------------------------
  \#                      Capability              Main responsibility
  ----------------------- ----------------------- -----------------------
  1                       Organization, user and  Tenant setup, roles,
                          workspace management    plans, access and
                                                  billing context

  2                       Brand onboarding and    Brand identity,
                          profile                 website, industry,
                                                  locations, services,
                                                  audiences and
                                                  competitors

  3                       Website discovery and   Crawl authorized public
                          crawling                pages, extract content
                                                  and technical signals

  4                       Brand knowledge         Normalize entities,
                          graph/profile           services, locations,
                                                  claims, URLs and source
                                                  provenance

  5                       Query intelligence      Generate, classify,
                                                  deduplicate and manage
                                                  customer-intent prompts

  6                       AI visibility           Execute scheduled or
                          monitoring              ad-hoc checks across
                                                  AI/search providers

  7                       Response analysis       Detect mentions,
                                                  recommendations,
                                                  citations, competitors,
                                                  accuracy and context

  8                       Competitor intelligence Discover competitors
                                                  and compare visibility,
                                                  content and authority
                                                  signals

  9                       Website and SEO audit   Technical, on-page,
                                                  structured data, local
                                                  and indexability checks

  10                      Content intelligence    Gap analysis, briefs,
                                                  FAQs, landing-page and
                                                  article drafts

  11                      Authority and           Discover legitimate
                          reputation intelligence third-party mention,
                                                  directory, PR and
                                                  review opportunities

  12                      Recommendation and      Prioritize actions,
                          approval engine         assign owners, request
                                                  approval and track
                                                  outcomes

  13                      Automation engine       Run approved crawls,
                                                  audits, notifications,
                                                  content workflows and
                                                  integrations

  14                      Analytics and reporting Visibility metrics,
                                                  trends, competitor
                                                  share, outcomes and
                                                  exports

  15                      Integrations and        LLMs, search,
                          provider management     analytics, CMS,
                                                  business profiles and
                                                  external tools

  16                      Platform administration Usage, quotas, provider
                          and governance          health, audit logs,
                                                  security and support
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 4. System context --- ecosystem view

This diagram shows the people and external systems interacting with
BrandRankPilot AI.

``` mermaid
flowchart LR
    Owner[Business Owner / Marketing Team]
    Agency[Agency / Consultant]
    Admin[BrandRankPilot Platform Admin]

    subgraph BRP[BrandRankPilot AI SaaS Platform]
      App[Web Application]
      Core[Brand Intelligence, Optimization and Automation]
    end

    Owner --> App
    Agency --> App
    Admin --> App
    App --> Core

    Core <--> LLM[AI Platforms and APIs<br/>OpenAI / Anthropic / Gemini / Others]
    Core <--> Search[Search and Web Data Providers]
    Core <--> Web[Public Brand and Competitor Websites]
    Core <--> Analytics[Google Search Console / GA4]
    Core <--> Local[Business Profile and Local Data APIs]
    Core <--> CMS[Customer CMS / Website APIs]
    Core <--> Comms[Email / Slack / Notifications]
    Core <--> Billing[Subscription and Payment Provider]

    LLM --> Consumer[Consumer AI Experiences<br/>Observed separately where permitted]
```

**Important:** provider APIs and consumer-facing products are different
observation channels. The system must label the source precisely---for
example, `OpenAI API`, `ChatGPT consumer experience`, `Gemini API` or
`Google AI search experience`. Do not present API observations as if
they were direct measurements of the consumer UI.

------------------------------------------------------------------------

## 5. High-level system architecture

The following is the proposed logical architecture. It is intentionally
more comprehensive than the first MVP.

``` mermaid
flowchart TB
    subgraph CLIENT[Experience Layer]
      WebApp[Next.js Web App]
      PublicSite[Marketing Website / Docs]
    end

    subgraph EDGE[Edge and Access Layer]
      CDN[CDN / WAF]
      Gateway[API Gateway / BFF]
      Auth[Authentication and Authorization]
    end

    subgraph APP[Application Layer — Modular Monolith]
      Org[Organization / Workspace / RBAC]
      Brand[Brand Onboarding and Brand Profile]
      Query[Query Intelligence]
      Campaign[Monitoring Campaigns and Schedules]
      Audit[Website / SEO / Local Audit]
      Competitor[Competitor Intelligence]
      Content[Content Intelligence]
      Authority[Authority and Reputation Opportunities]
      Recommend[Recommendations and Approval Workflow]
      Analytics[Analytics and Reporting]
      Integration[Integration and Provider Registry]
      Admin[Admin, Plans, Quotas and Usage]
    end

    subgraph ASYNC[Async Processing Layer]
      Queue[Redis + BullMQ Queues]
      Scheduler[Scheduler / Recurring Jobs]
      CrawlWorker[Crawl and Extraction Workers]
      MonitorWorker[AI / Search Monitoring Workers]
      AnalyzeWorker[Response Analysis Workers]
      AuditWorker[SEO / Technical Audit Workers]
      ContentWorker[Content Generation Workers]
      ReportWorker[Aggregation and Report Workers]
      NotifyWorker[Notification Workers]
    end

    subgraph AI[AI Orchestration and Intelligence Layer]
      Router[Provider Router / Adapter Interface]
      Prompt[Prompt and Query Versioning]
      Guard[Policy, Safety and Data Guardrails]
      Extract[Structured Extraction and Normalization]
      Eval[Evaluation, Quality and Confidence]
      ModelObs[Model and Prompt Observability]
    end

    subgraph DATA[Data and Storage Layer]
      PG[(PostgreSQL)]
      Vector[(pgvector)]
      Redis[(Redis Cache / Queue)]
      Object[(Object Storage: S3)]
      Warehouse[(Analytics Store / Warehouse — later)]
      SearchIndex[(Search Index — optional)]
    end

    subgraph EXT[External Systems]
      OpenAI[OpenAI]
      Anthropic[Anthropic]
      Google[Google / Gemini]
      OtherLLM[Other LLMs / Perplexity / Copilot]
      SearchAPI[Search / SERP APIs]
      Websites[Brand and Competitor Websites]
      GSC[Search Console / GA4]
      GBP[Business Profile APIs]
      CMS[CMS / Website Platforms]
      Notify[Email / Slack]
      Pay[Billing Provider]
    end

    WebApp --> CDN --> Gateway
    PublicSite --> CDN
    Gateway --> Auth
    Gateway --> APP

    APP --> PG
    APP <--> Redis
    APP --> Queue
    Scheduler --> Queue

    Queue --> CrawlWorker
    Queue --> MonitorWorker
    Queue --> AnalyzeWorker
    Queue --> AuditWorker
    Queue --> ContentWorker
    Queue --> ReportWorker
    Queue --> NotifyWorker

    CrawlWorker <--> Websites
    CrawlWorker --> Object
    CrawlWorker --> PG
    MonitorWorker --> Router
    AuditWorker <--> SearchAPI
    AuditWorker <--> GSC
    AuditWorker <--> GBP
    ContentWorker --> Router
    AnalyzeWorker --> Router
    Router --> Prompt
    Router --> Guard
    Router --> Extract
    Router --> Eval
    Router <--> OpenAI
    Router <--> Anthropic
    Router <--> Google
    Router <--> OtherLLM
    AuditWorker <--> CMS
    NotifyWorker --> Notify
    APP <--> Pay

    AnalyzeWorker --> PG
    ReportWorker --> PG
    ReportWorker --> Warehouse
    Extract --> Vector
    APP <--> Vector
    APP --> SearchIndex
    ModelObs --> PG
```

### 5.1 Architecture interpretation

-   **Experience layer:** customer dashboard, onboarding, reports,
    settings and platform administration.
-   **Edge/access layer:** secure entry point, authentication,
    authorization, request validation and rate limiting.
-   **Application layer:** business capabilities organized as modules in
    one deployable backend initially.
-   **Async processing:** long-running crawls, model calls, analysis,
    report generation and scheduled monitoring run in workers, not in
    synchronous web requests.
-   **AI orchestration:** a provider-neutral layer handles prompt
    templates, model routing, retries, structured output, evaluations
    and cost/latency capture.
-   **Data layer:** PostgreSQL is the system of record; pgvector
    supports semantic retrieval; Redis supports queues and short-lived
    cache; object storage holds raw artifacts.
-   **External systems:** provider adapters isolate third-party APIs and
    customer-authorized integrations.

------------------------------------------------------------------------

## 6. Major module design

### 6.1 Organization, workspace and access management

Responsibilities: - Organization registration and onboarding. -
Workspaces and multiple brands per organization. - Invite members and
assign roles. - Role-based access control (RBAC). - Subscription plan,
feature entitlement, usage limits and quotas. - Tenant-level settings,
data export and deletion workflows.

Suggested roles: - Organization Owner - Organization Admin - Brand
Manager - Analyst / Read-only - Content Editor - Approver - Platform
Support Admin (strictly controlled and audited)

### 6.2 Brand onboarding and brand profile

Collect: - Brand name, legal or trading name, website and primary
domain. - Industry, category, subcategory and business model. -
Headquarters, service areas, locations and languages. - Products and
services with descriptions. - Target audiences, buyer personas and use
cases. - Differentiators and approved brand messaging. - Social
profiles, business listings and contact information. - Competitors and
known alternatives. - Existing CMS, analytics and search-console
connections.

Onboarding workflow:

``` mermaid
flowchart TD
    Start[Create Organization] --> Brand[Enter Brand Details]
    Brand --> Website[Provide Website and Domains]
    Website --> Crawl[Run Initial Crawl]
    Crawl --> Extract[Extract Pages, Services, Entities and Claims]
    Extract --> Review[Brand Owner Reviews Extracted Profile]
    Review --> Fix{Corrections Needed?}
    Fix -->|Yes| Edit[Edit and Verify Profile]
    Edit --> Review
    Fix -->|No| Competitors[Add / Discover Competitors]
    Competitors --> Queries[Generate Initial Query Set]
    Queries --> Baseline[Run Baseline Visibility Audit]
    Baseline --> Dashboard[Activate Brand Dashboard]
```

Crawled facts should be marked as extracted, verified, customer-provided
or inferred. Do not silently treat inferred facts as confirmed truth.

### 6.3 Website discovery, crawling and brand knowledge

Pipeline: 1. Validate domain ownership or customer authorization where
required. 2. Respect robots directives, site terms, crawl rate limits
and access controls. 3. Discover sitemap, canonical URLs and internal
links. 4. Fetch permitted pages with bounded concurrency. 5. Extract
title, metadata, headings, body, links, images/alt text, schema and page
type. 6. Normalize URLs, remove duplicates and identify stale or broken
pages. 7. Extract services, locations, named entities, claims, FAQs and
proof points. 8. Store raw crawl artifacts and normalized records with
timestamps and provenance. 9. Generate embeddings for relevant text
chunks. 10. Re-crawl on schedule or after an authorized trigger.

Crawl status should be visible per URL: queued, fetched, parsed,
skipped, blocked, failed or stale.

### 6.4 Query intelligence

Build a query library representing real customer discovery behaviour.

Query dimensions: - Intent: informational, commercial investigation,
transactional, navigational. - Geography: city, region, country,
global. - Service/product. - Audience or use case. - Brand vs
non-brand. - Competitor comparison. - Language and locale. - Funnel
stage and priority.

For Hinton, starter themes include: - Best AI filmmaking studio in
Bengaluru. - AI video production company in Bangalore. - AI TVC
production studio in India. - AI advertising film production for
brands. - AI filmmaking studios for agencies.

Features: - AI-assisted query generation from brand profile and keyword
themes. - Human review, editing and approval. - Deduplication and intent
classification. - Query grouping and tagging. - Query-set versioning. -
Search volume or demand estimates only when a reliable source is
connected. - Query sampling by priority and cost budget.

### 6.5 AI visibility monitoring

Monitoring run inputs: - Brand and competitor set. - Approved query set
and version. - Provider and observation channel. - Model/version where
available. - Locale, geography and language settings where supported. -
Prompt template and version. - Run date/time and execution
configuration.

Capture: - Exact submitted prompt. - Raw response and response
metadata. - Provider, model, API/UI channel and request identifiers
where available. - Whether the brand is mentioned. - Whether it is
explicitly recommended or merely referenced. - Position/order only when
a meaningful ordered list exists. - Brand website or other
citations/links. - Competitor mentions. - Factual claims and their
accuracy against the verified brand profile. - Sentiment and contextual
framing, with confidence. - Latency, token usage, estimated cost and
errors.

Do not assume all providers expose citations, location controls, model
versions or consumer-app access. Store unavailable fields as
unavailable, not as negative results.

### 6.6 Response analysis and metric calculation

A response-analysis pipeline should combine deterministic parsing with
model-assisted extraction and validation.

``` mermaid
flowchart TD
    Raw[Raw Provider Response] --> Normalize[Normalize Response Format]
    Normalize --> Parse[Extract Text, Links and Citations]
    Parse --> Detect[Detect Brand and Competitor Mentions]
    Detect --> Classify[Classify Recommendation and Context]
    Classify --> Verify[Check Claims Against Verified Brand Profile]
    Verify --> Confidence[Assign Evidence and Confidence]
    Confidence --> Store[Persist Structured Observation]
    Store --> Aggregate[Aggregate by Query, Provider and Time]
    Aggregate --> Dashboard[Dashboard and Reports]
```

Recommended extraction fields: - `brand_mentioned` -
`brand_recommended` - `recommendation_type` - `list_position`
(nullable) - `brand_domain_cited` - `citations[]` -
`competitor_mentions[]` - `claims[]` - `accuracy_status` -
`sentiment_or_tone` - `evidence_spans[]` - `confidence` -
`analysis_version`

Keep raw output immutable. If extraction logic changes, reprocess stored
observations with a new analysis version rather than overwriting
historical evidence.

### 6.7 Competitor intelligence

Competitor discovery sources: - Customer-entered competitors. - Repeated
competitor mentions in monitored answers. - Relevant search results and
directories. - Industry and location query research.

Compare: - Mention and recommendation frequency. - Citation frequency
and cited domains. - Query coverage. - Service and location coverage. -
Website page coverage and content gaps. - Structured data and technical
SEO signals. - Third-party mentions and authority opportunities. -
Platform-specific visibility patterns.

Competitor discovery must be reviewable: a company mentioned in one
answer is not automatically a confirmed direct competitor.

### 6.8 Website, technical SEO and local audit

Audit categories: - Crawlability and indexability. - HTTP status,
redirects, canonicalization and sitemap. - Page titles, meta
descriptions and heading structure. - Content depth, duplication and
freshness. - Internal linking and broken links. - Structured data /
schema validity. - Organization, LocalBusiness, Service, Article, FAQ
(where eligible and appropriate) and other relevant schema. - Mobile
usability and performance signals where data is available. - Image alt
text and media metadata. - Location consistency and local landing
pages. - Google Business Profile completeness where authorized. -
Contact details, business identity and service-area consistency. -
Search Console indexing and performance data where connected.

The audit should distinguish: - Confirmed issue. - Potential issue. -
Not checked / data unavailable. - Informational observation.

Recommendations must explain impact, evidence, effort, priority and
affected URL(s).

### 6.9 Content intelligence and generation

Inputs: - Verified brand profile. - Query gaps and search intent. -
Competitor content coverage. - Existing page inventory. - Customer proof
points and approved case studies. - Brand voice and content guidelines.

Outputs: - Content gap report. - Editorial calendar. - Blog and article
briefs. - Service and location landing-page briefs. - FAQs and support
content. - Case-study drafts. - LinkedIn and other channel drafts. -
Page refresh recommendations.

Controls: - Source facts from approved brand data. - Mark unsupported
claims for review. - Detect overlap/cannibalization with existing
pages. - Check originality and duplication. - Require human approval
before publication. - Preserve author, reviewer, version and publication
status. - Avoid thin, repetitive, mass-generated pages.

### 6.10 Authority and reputation intelligence

Discover legitimate opportunities: - Relevant industry publications. -
Reputable business directories. - Podcasts, interviews and expert
contributions. - Genuine client testimonials and case studies. -
Partnerships and association listings. - Relevant community
participation. - Unlinked brand mentions and correction opportunities. -
Relevant earned backlinks and editorial citations.

The platform may score and prioritize opportunities and draft outreach.
It must not fabricate reviews, testimonials, links or editorial
mentions, nor post or contact third parties without appropriate user
authorization.

### 6.11 Recommendations, approvals and action tracking

Each recommendation should include: - Problem/opportunity statement. -
Evidence and source links. - Expected outcome (not a guarantee). -
Impact, confidence, effort and priority. - Affected brand, page, query
or competitor. - Suggested action and draft. - Owner, approver and due
date. - Status and change history. - Before/after measurement window.

Suggested lifecycle:

`Detected → Drafted → Needs Review → Approved → Scheduled → Executed → Verified → Measured`

Also support `Rejected`, `Blocked`, `Failed` and `Rolled Back` states.

External actions---CMS publishing, website changes, outreach, directory
submissions and profile edits---must use explicit permissions, approval
gates and audit trails.

### 6.12 Automation engine

Use event-driven workflows and scheduled jobs for: - Recurring brand
crawls. - Query monitoring runs. - Re-analysis after parser/model
changes. - Weekly or monthly visibility reports. - Audit refreshes. -
Content brief generation. - Approval reminders. - Notifications for
material visibility changes. - Integration synchronization.

Workflow design: - Trigger and schedule. - Input validation. - Tenant
and permission check. - Idempotency key. - Retry policy and dead-letter
handling. - Rate limit and concurrency control. - Approval gate for
external side effects. - Audit event and execution log. - Cost and usage
attribution.

n8n may be used for selected integration workflows, but core product
rules and tenant authorization should remain in the application backend.

------------------------------------------------------------------------

## 7. AI and provider integration architecture

### 7.1 Provider adapter pattern

Avoid coupling product modules directly to one vendor's SDK. Define a
normalized internal interface, for example:

-   `submitPrompt()`
-   `getResponse()`
-   `getUsage()`
-   `getCitations()` (optional capability)
-   `getSupportedModels()`
-   `getCapabilities()`

Each adapter should declare its capabilities, limitations, rate limits,
supported regions, pricing metadata and terms/usage constraints.

Potential providers and channels: - OpenAI API. - Anthropic API. -
Gemini API. - Search APIs and Google AI search experiences where
supported. - Perplexity APIs or supported integrations. -
Microsoft/Copilot-related sources where supported. - Future providers
through the same adapter contract.

A provider being listed in the product roadmap does not mean a supported
consumer-app measurement API exists. Integrate only through permitted
and technically supported methods.

### 7.2 Separate observation channels

Every observation must identify its channel, for example: -
`provider_api` - `consumer_app_manual` - `search_engine_feature` -
`third_party_search_data`

Record the exact provider/product surface and collection method.
Consumer UI measurements may initially require a documented manual or
approved collection workflow. Do not use brittle or prohibited scraping
to simulate consumer usage.

### 7.3 Prompt and experiment management

Store: - Prompt template ID and version. - Query ID and version. -
Variables and locale. - Provider and model. - System/developer
instructions where controlled by the platform. - Sampling/run
configuration. - Parser and analysis version.

Run repeated observations where practical. Compare equivalent query
cohorts and time windows. Avoid treating a single answer as conclusive.

### 7.4 Reliability and quality controls

-   Provider-specific timeouts and retry policies.
-   Exponential backoff with jitter.
-   Circuit breakers and provider health checks.
-   Structured output validation.
-   Prompt injection and untrusted webpage-content defenses.
-   PII minimization and secret redaction.
-   Evaluation datasets for mention and citation extraction.
-   Human review for low-confidence or high-impact findings.
-   Model and prompt change tracking.

------------------------------------------------------------------------

## 8. Data architecture

### 8.1 Recommended storage

  -----------------------------------------------------------------------
  Store                               Purpose
  ----------------------------------- -----------------------------------
  PostgreSQL                          Primary transactional system of
                                      record

  pgvector                            Embeddings and semantic retrieval

  Redis                               Queue broker, short-lived cache,
                                      locks and rate limiting

  S3-compatible object storage        Raw crawl pages, raw responses,
                                      exports and generated artifacts

  Analytics warehouse (later)         High-volume historical analytics
                                      and cross-tenant product analytics,
                                      with strict privacy boundaries

  Search index (optional)             Fast full-text search across large
                                      content inventories
  -----------------------------------------------------------------------

PostgreSQL is recommended over MongoDB as the primary store because the
domain has related entities and requires reliable joins, constraints,
tenant scoping and analytics.

### 8.2 Core logical entities

A suggested starting data model:

``` mermaid
erDiagram
    ORGANIZATION ||--o{ USER_MEMBERSHIP : has
    ORGANIZATION ||--o{ BRAND : owns
    BRAND ||--o{ BRAND_LOCATION : has
    BRAND ||--o{ BRAND_SERVICE : offers
    BRAND ||--o{ BRAND_SOURCE : verifies_from
    BRAND ||--o{ COMPETITOR : tracks
    BRAND ||--o{ QUERY_SET : owns
    QUERY_SET ||--o{ QUERY : contains
    BRAND ||--o{ MONITORING_RUN : schedules
    MONITORING_RUN ||--o{ OBSERVATION : produces
    QUERY ||--o{ OBSERVATION : tested_by
    PROVIDER ||--o{ OBSERVATION : serves
    OBSERVATION ||--o{ CITATION : contains
    OBSERVATION ||--o{ MENTION : extracts
    BRAND ||--o{ WEBSITE_CRAWL : has
    WEBSITE_CRAWL ||--o{ CRAWLED_PAGE : contains
    BRAND ||--o{ AUDIT : receives
    AUDIT ||--o{ AUDIT_FINDING : identifies
    BRAND ||--o{ CONTENT_ITEM : owns
    BRAND ||--o{ RECOMMENDATION : receives
    RECOMMENDATION ||--o{ APPROVAL : requires
    RECOMMENDATION ||--o{ ACTION_EXECUTION : tracks
    ORGANIZATION ||--o{ INTEGRATION_CONNECTION : configures
    ORGANIZATION ||--o{ USAGE_EVENT : consumes
```

Core entities (illustrative; detailed schema design comes later): -
Organization, User, Membership, Role, Permission, Subscription,
Entitlement. - Brand, BrandLocation, BrandService, Audience, BrandFact,
BrandSource, BrandAsset. - Competitor, CompetitorEvidence. - QuerySet,
Query, QueryVersion, PromptTemplate, PromptVersion. - Provider,
ProviderCapability, IntegrationConnection. - MonitoringCampaign,
MonitoringRun, Observation, ResponseArtifact. - Mention,
RecommendationSignal, Citation, ExtractedClaim, EvidenceSpan. -
WebsiteCrawl, CrawledPage, PageChunk, PageEmbedding. - Audit,
AuditFinding, SEOIssue, LocalPresenceSnapshot. - ContentBrief,
ContentItem, ContentVersion, PublicationRecord. - AuthorityOpportunity,
OutreachDraft, ReputationSignal. - Recommendation, Approval,
ActionExecution, WorkflowRun. - MetricSnapshot, Report, Notification,
AuditLog, UsageEvent.

### 8.3 Data governance

-   Include `organization_id` on all tenant-owned records and `brand_id`
    where brand-scoped.
-   Enforce tenant isolation in application authorization and database
    access patterns; consider PostgreSQL row-level security as defense
    in depth.
-   Encrypt data in transit and at rest.
-   Store secrets in a managed secret store, never in application tables
    as plaintext.
-   Apply retention policies to raw responses, crawl data and exports.
-   Support customer export and deletion workflows.
-   Track provenance and timestamps for extracted facts.
-   Keep immutable audit events for sensitive actions.
-   Separate customer analytics from internal product analytics.

------------------------------------------------------------------------

## 9. Analytics and KPI definitions

Avoid one opaque score as the only product output. Expose the underlying
measures and show how any composite score is calculated.

  -----------------------------------------------------------------------
  KPI                                 Suggested definition
  ----------------------------------- -----------------------------------
  Mention Rate                        Eligible observations mentioning
                                      the brand / eligible observations

  Recommendation Rate                 Eligible observations explicitly
                                      recommending the brand / eligible
                                      observations

  Citation Rate                       Eligible observations citing an
                                      approved brand-owned domain /
                                      eligible observations

  Competitor Share of Voice           Brand's tracked mentions relative
                                      to all tracked brand/competitor
                                      mentions in the defined cohort

  Query Coverage                      Tracked queries with at least one
                                      brand mention or citation / tracked
                                      queries

  Accuracy Rate                       Evaluated brand claims assessed as
                                      accurate / evaluated claims

  Platform Coverage                   Supported provider/channel cohorts
                                      with valid observations

  Organic Search Performance          Connected Search Console
                                      impressions, clicks, CTR and
                                      position data

  Qualified Leads                     Leads attributed through connected
                                      analytics/CRM processes, where
                                      available

  Recommendation Action Completion    Approved recommendations completed
                                      and verified / approved
                                      recommendations
  -----------------------------------------------------------------------

### 9.1 Measurement rules

-   State the denominator and sample size.
-   Show date range, query cohort, provider, channel, locale and model
    when available.
-   Distinguish no mention from failed/unavailable observations.
-   Use repeated runs and comparable cohorts.
-   Show confidence or sample sufficiency where meaningful.
-   Avoid claiming causal impact from a before/after change without an
    appropriate evaluation design.
-   Keep historical snapshots so trends are reproducible.

------------------------------------------------------------------------

## 10. API and application boundary

The web app communicates with the backend through authenticated APIs.
Suggested API domains:

  API domain           Example responsibilities
  -------------------- --------------------------------------------
  `/auth`              Login, sessions, identity
  `/organizations`     Organization, members, roles
  `/brands`            Brand CRUD, locations, services, profile
  `/brand-sources`     Website and connected data sources
  `/crawls`            Crawl jobs, page inventory, status
  `/queries`           Query sets, query generation, approval
  `/monitoring`        Campaigns, schedules, runs and status
  `/observations`      Raw/normalized observation access
  `/competitors`       Competitor profiles and comparison
  `/audits`            SEO and website audits
  `/content`           Briefs, drafts, versions and review
  `/authority`         Opportunities and outreach drafts
  `/recommendations`   Prioritization, approval and action status
  `/analytics`         Metrics, trends and reports
  `/integrations`      Provider and customer integration setup
  `/usage`             Quotas, metering and cost visibility
  `/admin`             Platform operations and governance

Use pagination, filtering, request validation, consistent error formats,
API versioning and idempotency for job-creation endpoints. Long-running
tasks should return a job/run ID and expose status rather than hold an
HTTP request open.

------------------------------------------------------------------------

## 11. Key end-to-end workflows

### 11.1 New brand to first visibility report

1.  User creates an organization and brand.
2.  User enters brand details and authorizes website discovery.
3.  Crawler builds page inventory and extracts profile facts.
4.  User reviews and verifies the brand profile.
5.  Query intelligence proposes a starter query set.
6.  User approves queries, providers and monitoring budget.
7.  Scheduler creates monitoring jobs.
8.  Provider adapters execute checks.
9.  Response analysis extracts mentions, recommendations, citations and
    competitors.
10. Aggregation calculates baseline metrics.
11. Dashboard presents findings and evidence-backed recommendations.

### 11.2 Optimization feedback loop

``` mermaid
flowchart LR
    Measure[Measure Visibility] --> Diagnose[Identify Gaps]
    Diagnose --> Prioritize[Prioritize Opportunities]
    Prioritize --> Draft[Prepare Content / SEO / Authority Actions]
    Draft --> Review[Human Review and Approval]
    Review --> Execute[Execute Authorized Action]
    Execute --> Verify[Verify Change]
    Verify --> Recheck[Re-run Comparable Queries]
    Recheck --> Measure
```

### 11.3 Scheduled monitoring run

1.  Scheduler identifies due campaign.
2.  Validate tenant, plan, quota, provider health and budget.
3.  Create run and enqueue query/provider jobs.
4.  Workers call provider adapters with bounded concurrency.
5.  Persist raw response and metadata.
6.  Analyze and validate structured output.
7.  Aggregate metrics and update dashboard snapshots.
8.  Notify users if configured thresholds or material changes are
    detected.
9.  Record execution cost, failures and audit events.

### 11.4 Content publication

1.  Gap analysis creates a content brief.
2.  Generator drafts content using approved brand facts.
3.  Quality checks identify unsupported claims, duplication and overlap.
4.  Editor reviews and approves.
5.  Authorized CMS integration publishes or exports the content.
6.  Store publication URL, version and timestamp.
7.  Monitor indexing, traffic and related query visibility over time.

------------------------------------------------------------------------

## 12. Technology stack recommendation

Start with a modular monolith and independently scalable background
workers.

  -----------------------------------------------------------------------
  Layer                   Recommended technology  Notes
  ----------------------- ----------------------- -----------------------
  Frontend                Next.js, React,         Customer dashboard and
                          TypeScript              admin

  UI                      Tailwind CSS, shadcn/ui Reusable design system

  Backend                 Node.js, NestJS (or     NestJS provides useful
                          Express)                module and dependency
                                                  structure

  API                     REST initially          OpenAPI documentation

  Primary database        PostgreSQL              Transactional and
                                                  relational data

  Vector search           pgvector                Semantic retrieval and
                                                  content similarity

  Cache / queue           Redis + BullMQ          Async jobs, scheduling,
                                                  rate limits

  Crawling                Playwright + Cheerio    Respect access policy
                                                  and crawl limits

  AI providers            OpenAI, Anthropic,      Provider adapters and
                          Gemini                  capability registry

  Search data             Approved search / SERP  Provider-specific terms
                          APIs                    and data provenance

  Analytics               Google Search Console,  Customer-authorized
                          GA4                     connections

  Local presence          Supported Business      Subject to API
                          Profile APIs            eligibility and
                                                  permissions

  Workflow integration    n8n (selectively)       External workflow
                                                  orchestration

  Charts                  Recharts                Dashboard visualization

  Authentication          Auth.js or Clerk        Choose one based on
                                                  requirements

  Object storage          AWS S3                  Raw artifacts and
                                                  exports

  Infrastructure          AWS, Docker,            Managed, scalable
                          ECS/Fargate             deployment

  CI/CD                   GitHub Actions          Automated checks and
                                                  deployments

  Observability           Sentry, CloudWatch,     Errors, logs, traces
                          OpenTelemetry           and metrics

  Billing                 Stripe or suitable      Subscription and usage
                          regional provider       metering; select after
                                                  commercial review
  -----------------------------------------------------------------------

Do not introduce Kafka, Kubernetes, multiple microservices or a
dedicated data warehouse unless measured scale or operational
requirements justify them.

------------------------------------------------------------------------

## 13. Deployment architecture

### 13.1 Initial deployment

``` mermaid
flowchart TB
    User[Users] --> DNS[DNS]
    DNS --> CDN[CloudFront / CDN + WAF]
    CDN --> Web[Next.js Web App]
    CDN --> API[Backend API on ECS/Fargate]

    API --> DB[(Managed PostgreSQL)]
    API --> Redis[(Managed Redis)]
    API --> S3[(S3 Object Storage)]
    API --> Queue[ BullMQ Queues ]

    Queue --> Workers[ECS Worker Tasks]
    Workers --> Redis
    Workers --> DB
    Workers --> S3
    Workers --> Providers[External AI / Search / Analytics APIs]

    API --> Secrets[Secrets Manager]
    Workers --> Secrets
    API --> Obs[Logs / Metrics / Traces]
    Workers --> Obs
    Obs --> Alerts[Operational Alerts]
```

### 13.2 Environments

-   **Development:** local containers and test provider credentials.
-   **Staging:** production-like configuration with synthetic or
    approved test data.
-   **Production:** isolated secrets, least-privilege IAM, backups,
    monitoring and deployment approvals.

### 13.3 Scaling path

Start with: - One frontend deployment. - One API deployment. - One or
more worker deployments consuming separate queues. - Managed PostgreSQL,
Redis and object storage.

Scale independently by workload: - Crawl workers. - AI monitoring
workers. - Response analysis workers. - Content generation workers. -
Reporting workers.

Only split a module into a separately deployed service when there is a
concrete need for independent scaling, reliability, security boundary or
team ownership.

------------------------------------------------------------------------

## 14. Security, privacy and compliance

Security requirements: - Authentication with secure session handling. -
RBAC and tenant-scoped authorization on every request and job. - MFA for
privileged users where supported. - Encryption in transit and at rest. -
Secret management and rotation. - API rate limits and abuse
protection. - Input validation and output encoding. - CSRF/XSS/SSRF
protections as applicable. - Secure URL fetching to prevent SSRF,
private IP access and cloud metadata access. - Malware and content-type
checks for uploaded files. - Audit logging for integrations, approvals,
exports and external actions. - Backups and tested recovery
procedures. - Data retention and deletion controls. - Vendor due
diligence and data-processing agreements where required.

AI-specific controls: - Treat crawled pages and model responses as
untrusted input. - Defend against prompt injection in retrieved
content. - Never expose system prompts, secrets or one tenant's data to
another tenant. - Minimize personal data sent to model providers. - Use
provider settings and contractual terms appropriate to customer data. -
Validate model output before using it in application logic. - Require
human approval for high-impact or public-facing changes.

Legal and platform considerations: - Respect provider terms, API limits
and permitted usage. - Do not scrape consumer interfaces where
prohibited. - Respect robots directives and website terms for
crawling. - Follow applicable privacy, marketing, copyright and
consumer-protection requirements. - Do not create fake reviews,
endorsements, citations or backlinks. - Obtain customer permission
before modifying websites or third-party profiles.

------------------------------------------------------------------------

## 15. Reliability, observability and cost management

### 15.1 Operational metrics

Track: - API availability, latency and error rate. - Queue depth, job
age and worker throughput. - Crawl success, blocked and failed URL
rates. - Provider success rate, timeout rate and throttling. - Model
latency, token usage and cost per observation. - Analysis validation and
low-confidence rates. - Report generation duration. - Integration token
expiry and sync failures.

### 15.2 Cost controls

-   Per-organization and per-brand usage budgets.
-   Query/provider run limits by subscription.
-   Scheduled sampling rather than indiscriminate polling.
-   Cache where the semantics and provider terms allow it.
-   Deduplicate equivalent jobs.
-   Batch requests when supported.
-   Use smaller/cheaper models for suitable extraction tasks and
    stronger models only when justified.
-   Record actual provider usage and estimated costs.
-   Provide a preview of expected run cost where possible.
-   Pause or require approval when budgets are exceeded.

### 15.3 Failure handling

-   Retry transient errors with bounded exponential backoff.
-   Do not retry permanent authorization or validation errors
    indefinitely.
-   Use dead-letter queues for repeatedly failing jobs.
-   Make jobs idempotent.
-   Preserve partial results when a provider fails.
-   Mark missing observations explicitly.
-   Provide user-visible run status and actionable failure reasons.

------------------------------------------------------------------------

## 16. MVP scope and delivery phases

The long-term architecture contains all product capabilities, but the
first release should be deliberately smaller.

### Phase 0 --- Product foundation

-   Confirm requirements and metric definitions.
-   Choose supported providers and permitted collection methods.
-   Finalize tenant model, security and usage budgets.
-   Define initial Hinton query set and competitor review process.

### Phase 1 --- Core SaaS foundation

-   Authentication, organizations, memberships and RBAC.
-   Brand onboarding and profile.
-   Website crawler and page inventory.
-   Verified brand facts and source provenance.

### Phase 2 --- Visibility monitoring

-   Query set management.
-   Provider adapter framework.
-   Initial API integrations.
-   Monitoring campaigns and background workers.
-   Raw response storage and normalized observations.

### Phase 3 --- Intelligence dashboard

-   Mention, recommendation and citation extraction.
-   Competitor detection and review.
-   Baseline metrics and trend views.
-   Query-level and provider-level evidence.

### Phase 4 --- Optimization recommendations

-   Website and technical SEO audit.
-   Content and FAQ gap analysis.
-   Evidence-backed recommendations.
-   Human review and approval workflow.

### Phase 5 --- Controlled automation

-   Content briefs and drafts.
-   Selected authorized CMS or analytics integrations.
-   Notifications and scheduled reports.
-   Usage metering, operational hardening and pilot feedback.

### MVP acceptance criteria

-   A customer can create an organization and onboard a brand.
-   Tenant data is isolated and access is role-controlled.
-   The crawler produces a traceable page inventory.
-   Users can create and approve query sets.
-   Monitoring runs record provider, channel, query, timestamp and raw
    response.
-   Failed/unavailable provider calls are not counted as negative
    visibility observations.
-   Structured extraction is traceable to raw evidence and analysis
    version.
-   Dashboard metrics expose denominators and filters.
-   Recommendations include evidence and approval status.
-   No public-facing action occurs without the required authorization.
-   Usage and cost can be attributed to an organization/brand.

------------------------------------------------------------------------

## 17. Risks, constraints and mitigations

  -----------------------------------------------------------------------
  Risk / constraint       Why it matters          Mitigation
  ----------------------- ----------------------- -----------------------
  AI response variability Results change by       Repeated runs, fixed
                          prompt, time, model and cohorts, trend
                          context                 reporting

  API vs consumer UI      API output may not      Label observation
  differences             match user-facing       channel; separate
                          products                measurement streams

  Limited provider access Some products have no   Use permitted APIs and
                          supported programmatic  transparent manual
                          interface               observations

  Attribution uncertainty An optimization may not Record changes and use
                          cause a visibility      comparable measurement
                          change                  windows; avoid causal
                                                  overclaims

  Third-party authority   Genuine mentions and    Discover opportunities;
                          editorial trust cannot  support ethical
                          be manufactured         outreach and earned
                                                  coverage

  Provider changes        Models, APIs, pricing   Adapter pattern,
                          and limits evolve       capability registry and
                                                  versioned observations

  Cost growth             Many queries across     Budgets, sampling,
                          many models can become  quotas, caching and
                          expensive               usage metering

  Data quality            Incorrect brand facts   Verified profile,
                          can create incorrect    provenance and owner
                          recommendations         review

  Prompt injection        Retrieved web content   Treat content as
                          may contain malicious   untrusted data and
                          instructions            isolate tool
                                                  permissions

  Tenant leakage          Cross-customer exposure Tenant-scoped
                          is critical             authorization, tests
                                                  and database controls

  SEO policy risk         Low-quality mass        Quality gates,
                          content can harm trust  originality checks and
                                                  human approval
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 18. Decisions to finalize during detailed design

The following are open decisions, not assumptions that should be
silently locked in:

1.  NestJS versus Express for the backend.
2.  Auth.js versus Clerk and exact organization/RBAC model.
3.  Initial provider APIs and exact supported observation channels.
4.  Whether a search/SERP data provider is needed in MVP and which
    provider meets licensing and geography needs.
5.  Initial cloud region, hosting topology and data residency
    requirements.
6.  Billing provider and plan/usage model.
7.  First CMS integration, if any.
8.  Data retention periods for raw responses and crawl artifacts.
9.  Query sampling frequency and per-run cost ceiling.
10. Whether analytics warehouse is needed in the first release
    (recommendation: no).
11. Which authority opportunities can be sourced reliably and lawfully.
12. Exact definitions and confidence thresholds for recommendation,
    citation and accuracy metrics.

------------------------------------------------------------------------

## 19. Recommended initial Hinton pilot configuration

Suggested initial query categories:

  Category            Example query theme
  ------------------- -------------------------------------------------
  Local discovery     AI filmmaking studios in Bengaluru
  Local service       AI video production company in Bangalore
  National service    AI TVC production studios in India
  Commercial intent   AI advertising film production for brands
  Audience intent     AI filmmaking partners for advertising agencies

Start with approximately 50 reviewed queries across these categories.
Select a manageable subset of providers and run repeated observations to
establish a baseline. Record the collection channel and date for every
observation.

Before changing Hinton's website, produce: - Brand profile and verified
facts. - Website crawl and technical audit. - Query inventory. - Initial
AI visibility baseline. - Competitor set with evidence. - Citation and
content gap report. - Prioritized optimization backlog.

This makes the pilot measurable and prevents premature website changes
based on assumptions.

------------------------------------------------------------------------

## 20. Final architectural recommendation

Build BrandRankPilot AI as a **multi-tenant modular monolith with
independently scalable background workers**.

Use: - Next.js / React / TypeScript for the web application. - Node.js
with NestJS (or Express) for application APIs. - PostgreSQL as the
source of truth. - pgvector for semantic retrieval. - Redis and BullMQ
for background processing. - S3 for raw artifacts. - Provider adapters
for AI and search integrations. - A versioned analysis and measurement
pipeline. - Approval-based automation with complete audit history.

The central product loop is:

**Understand the brand → Measure AI visibility → Discover gaps →
Prioritize improvements → Approve actions → Execute → Re-measure →
Learn.**

The platform's defensibility should come from reliable longitudinal
data, transparent measurement, high-quality brand knowledge, competitor
intelligence, useful recommendations and trustworthy workflows---not
from claiming control over AI model rankings.

------------------------------------------------------------------------

## Appendix A --- Suggested repository structure

One possible modular-monolith repository structure:

``` text
brandrankpilot-ai/
├── apps/
│   ├── web/                     # Next.js customer and admin UI
│   ├── api/                     # NestJS application API
│   └── workers/                 # BullMQ worker entry points
├── packages/
│   ├── contracts/               # Shared DTOs, schemas and API contracts
│   ├── provider-adapters/        # OpenAI, Anthropic, Gemini, search adapters
│   ├── ui/                      # Shared UI components
│   ├── config/                  # Shared lint, TS and runtime config
│   └── observability/           # Logging and telemetry helpers
├── infrastructure/
│   ├── docker/
│   ├── aws/
│   └── ci/
├── docs/
│   ├── HLD.md
│   ├── API.md
│   ├── DATA_MODEL.md
│   └── ADR/
├── scripts/
├── tests/
└── README.md
```

This is a suggested future structure, not a requirement to create every
package on day one.

## Appendix B --- Suggested separate design documents

The HLD should be followed by focused documents: 1. Low-Level Design
(LLD) for backend modules and worker contracts. 2. Detailed database
schema and tenant isolation design. 3. API specification (OpenAPI). 4.
Provider adapter and AI observation-channel specification. 5. Metric
definitions and evaluation methodology. 6. Threat model and security
design. 7. Deployment, CI/CD, backup and disaster-recovery runbook. 8.
MVP backlog, milestones and acceptance criteria.

------------------------------------------------------------------------

**End of document**

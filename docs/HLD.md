# BrandRankPilot AI — High-Level Design (HLD)

**Document type:** High-Level Design  
**Product:** BrandRankPilot AI  
**Version:** 1.1  
**Date:** 22 December 2026  
**Status:** Architecture baseline for implementation; controlled evolution through reviewed revisions  
**Supersedes:** HLD v1.0 (20 December 2026)  
**Initial pilot candidate:** Hinton Studios — AI Filmmaking / AI Video Production, Bengaluru, India

---

## Document control

### Purpose

This document is the architectural source of truth for BrandRankPilot AI. It defines the product boundaries, system context, logical architecture, data and evidence principles, integration strategy, security posture, deployment direction and delivery sequence.

The HLD is intentionally technology-aware but not a substitute for:
- Low-Level Design (LLD).
- Detailed database schema and ERD.
- API contracts / OpenAPI specification.
- Provider-specific integration specifications.
- Audit methodology and scoring specifications.
- Threat model and operational runbooks.

Those documents must remain consistent with this HLD. Where a detailed specification is more specific, it may define implementation detail but must not silently contradict an HLD decision. Material changes to the architecture require a recorded decision and an HLD revision.

### Change summary — v1.1

This revision preserves the existing v1.0 architecture and strengthens alignment with the agreed product and data-source specifications. The principal changes are:

1. Clarifies the product's two measurement environments: traditional search/web discovery and AI-powered search/conversational experiences.
2. Makes the collection-to-evidence-to-intelligence pipeline explicit.
3. Strengthens organization, brand, job and object-storage tenant boundaries.
4. Aligns first-party crawling with Crawlee, HTTP-first CheerioCrawler and selective PlaywrightCrawler rendering.
5. Specifies the initial AI provider integration direction and distinguishes API observations from consumer-app observations.
6. Establishes a common audit lifecycle and three independently executable audit categories.
7. Defines a canonical evidence envelope and provenance requirements.
8. Clarifies measurement eligibility, completeness and missing-data semantics.
9. Aligns implementation phases with the first crawl-to-technical-SEO vertical slice.
10. Updates the decision register and document governance.

### Source-of-truth hierarchy

When documents appear inconsistent, resolve them in this order:

1. Approved product and architecture decisions recorded in this HLD and its decision register.
2. Detailed specifications explicitly referenced by this HLD, provided they do not contradict it.
3. LLD and implementation contracts.
4. Implementation code and operational configuration.

Code that differs from approved design is not automatically the new design. Record the difference and decide whether the code or the design should change.

---

# 1. Executive summary

BrandRankPilot AI is a multi-tenant SaaS platform for **brand visibility, intelligence, optimization and controlled workflow automation**.

The platform helps businesses understand how they are discovered and represented across traditional search and AI-powered search/conversational experiences. It measures observed mentions, recommendations, citations, brand accuracy, competitor presence and related discoverability signals. It then identifies evidence-backed opportunities to improve website content, technical health, relevance, authority and trust.

BrandRankPilot AI is broader than traditional SEO. SEO and website optimization are important inputs and action areas, but the product's central outcome is to help businesses understand and improve how accurately and consistently they are discovered, represented, cited and recommended across relevant discovery environments.

The platform must not promise fixed AI rankings, guaranteed citations or guaranteed recommendations. AI responses vary by prompt, model, product surface, retrieval sources, geography, locale, user context and time. The platform therefore measures repeatable observations with transparent cohorts, denominators, source labels, confidence and limitations.

## 1.1 Product pillars

1. **Brand Intelligence** — discover and measure a brand's online and AI-search visibility, representation, citations and competitor context.
2. **Brand Optimization** — identify and prioritize evidence-backed improvements to website content, technical SEO, answer quality, local presence and legitimate authority.
3. **Brand Automation** — support approved, auditable workflows while keeping customers in control of external and public-facing changes.

## 1.2 Measurement environments

BrandRankPilot AI measures two complementary environments:

1. **Traditional search and web discovery:** search-console performance, website crawlability and indexability, page content, performance, search-result datasets and other permitted web signals.
2. **AI-powered search and conversational experiences:** controlled observations from supported AI provider APIs and, where lawfully and technically supported, separately labelled consumer-facing product observations.

These environments must not be conflated. Search rankings, search impressions, AI mentions, explicit recommendations and citations are different measures and must be reported separately.

## 1.3 Initial pilot candidate

| Attribute | Initial value |
|---|---|
| Brand | Hinton Studios |
| Website | https://hintonstudios.com |
| Industry | AI filmmaking / AI video production |
| Geography | Bengaluru, India; broader India queries |
| Audiences | Brands, advertising agencies, filmmakers |
| Services | AI TVCs, AI ads, AI feature films, AI animation |
| Initial objective | Establish a reliable baseline and identify measurable AI and traditional search discoverability opportunities |

Hinton Studios is the proposed initial pilot candidate, not an assumed customer commitment. The underlying data model and tenant boundaries must support unrelated businesses, industries, brands and locations without customer-specific application logic.

## 1.4 Product outcome and limitations

The product provides measurement, diagnosis and recommendations. It does not control third-party search engines or AI model outputs. Reports must distinguish:
- Directly observed facts.
- Provider-reported metrics.
- Third-party estimates.
- Deterministic rule-based findings.
- AI-assisted classifications or judgements.
- Human-verified conclusions.

Every material insight should be traceable to its underlying evidence and methodology version.

---

# 2. Goals, non-goals and design principles

## 2.1 Goals

- Support multiple organizations, users, memberships and brands.
- Support multiple brands under one organization and users belonging to multiple organizations.
- Onboard brands from structured customer input and authorized website collection.
- Build and maintain a reviewable brand knowledge profile with source provenance.
- Discover customer-intent queries by industry, service, audience, geography and language.
- Run repeatable visibility checks across supported AI/search sources.
- Preserve raw responses, citations, timestamps, prompt versions, provider configuration and run metadata.
- Extract brand mentions, explicit recommendations, competitors, citations, claims, sentiment/context and factual accuracy.
- Compare brands with approved competitors using consistent query sets and observation windows.
- Run independent technical SEO, AEO/content quality and GEO/AI visibility audits.
- Identify legitimate authority, reputation and content opportunities without fabricating evidence.
- Generate evidence-backed recommendations and content briefs.
- Require authorization and human approval before external or public-facing changes.
- Measure progress, source coverage, data completeness, usage, cost and operational health.

## 2.2 Non-goals for the initial MVP

- Guaranteeing that any AI assistant or search engine will recommend a customer.
- Claiming API output is identical to a consumer application's answer.
- Scraping consumer interfaces where prohibited or using brittle automation to simulate consumer usage.
- Automatically publishing content or changing a production website without authorization and approval.
- Fabricating reviews, testimonials, citations, backlinks or third-party endorsements.
- Building a full social media management suite, CRM or advertising platform.
- Supporting every AI/search platform on day one.
- Replacing established analytics, search-console or website-hosting products.
- Building a distributed microservices architecture before scale or operational needs justify it.
- Depending on a third-party vendor's proprietary score as BrandRankPilot AI's own methodology.

## 2.3 Design principles

1. **Evidence before recommendations:** every insight links to observations, pages, citations or source data.
2. **Repeatability:** version queries, prompts, parsers, provider configurations and measurement definitions.
3. **Tenant isolation:** customer-owned records, jobs, artifacts and reports are organization-scoped and brand-scoped where applicable.
4. **Human approval:** external side effects are permissioned, reviewable and auditable.
5. **Provider abstraction:** external providers can be added, replaced or disabled independently.
6. **Modular monolith first:** keep the initial application straightforward; separate workers and services only when justified.
7. **Cost-aware execution:** schedule, sample, cache where permitted, meter and cap expensive external calls.
8. **Data provenance:** preserve where every fact, answer, citation, finding and recommendation came from.
9. **No ranking guarantees:** report observed visibility and limitations, not a deterministic universal rank.
10. **Missing is not zero:** unavailable, failed, unsupported, unconfigured and incomplete sources must not be interpreted as negative observations.
11. **Separation of stages:** collection, raw evidence retention, normalisation, classification, scoring, diagnosis and recommendation are distinct stages.
12. **Security and compliance by design:** respect provider terms, robots directives, crawl policies, privacy obligations, rate limits and customer permissions.
13. **Versioned methodology:** historical results must remain interpretable after rules, prompts, models or parsers change.
14. **Customer control:** customers approve brand facts, competitors and public-facing actions.

---

# 3. Scope and capability map

The product is organized into logical capabilities. They do not need to be separate deployable microservices in the MVP.

| # | Capability | Main responsibility |
|---:|---|---|
| 1 | Organization, user and workspace management | Tenant setup, memberships, roles, plans, access and billing context |
| 2 | Brand onboarding and profile | Brand identity, domains, industry, locations, services, audiences and approved facts |
| 3 | Website discovery and crawling | Crawl permitted pages and extract content and technical signals |
| 4 | Brand knowledge profile | Normalize entities, services, locations, claims, URLs and provenance |
| 5 | Query intelligence | Generate, classify, deduplicate, review and version customer-intent prompts |
| 6 | AI visibility monitoring | Execute scheduled or ad-hoc checks across supported AI providers/channels |
| 7 | Response analysis | Detect mentions, recommendations, citations, competitors, claims and context |
| 8 | Competitor intelligence | Discover candidates and compare approved competitors |
| 9 | Technical SEO audit | Evaluate crawlability, indexability, metadata, structure and performance signals |
| 10 | AEO and content quality | Evaluate how well content answers relevant customer questions |
| 11 | GEO and AI visibility audit | Evaluate brand presence and representation in AI-generated answers |
| 12 | Content intelligence | Identify gaps and prepare briefs and drafts |
| 13 | Authority and reputation intelligence | Identify legitimate directory, PR, editorial and review opportunities |
| 14 | Recommendation and approval engine | Prioritize actions, assign owners, request approval and track outcomes |
| 15 | Automation engine | Run approved crawls, audits, notifications and content workflows |
| 16 | Analytics and reporting | Metrics, trends, competitor comparisons, completeness and exports |
| 17 | Integrations and provider management | AI, search, analytics, CMS and external data connectors |
| 18 | Platform administration and governance | Usage, quotas, provider health, audit logs, security and support |

---

# 4. System context — ecosystem view

```mermaid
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

    Core <--> AI[AI Provider APIs]
    Core <--> Search[Search / Web Data Providers]
    Core <--> Web[Brand and Competitor Websites]
    Core <--> Analytics[Google Search Console / GA4]
    Core <--> Performance[PSI / CrUX]
    Core <--> Local[Eligible Business Profile APIs]
    Core <--> CMS[Customer CMS / Website APIs]
    Core <--> Comms[Email / Notifications]
    Core <--> Billing[Billing Provider]

    AI --> Consumer[Consumer AI Experiences]
```

**Observation-channel rule:** provider APIs and consumer-facing products are different observation channels. Record the exact provider and product surface, for example `OpenAI API`, `ChatGPT consumer experience`, `Gemini API` or a named search feature. Do not present API observations as direct measurements of a consumer UI.

Consumer UI measurements may require a documented manual or approved collection workflow. Do not use prohibited scraping or brittle automation to simulate consumer usage.

---

# 5. High-level system architecture

The architecture is a **modular monolith with independently scalable background workers**. The diagram is a logical architecture, not a requirement to deploy each box as a separate service.

```mermaid
flowchart TB
    subgraph CLIENT[Experience Layer]
      WebApp[Next.js Web App]
      PublicSite[Marketing Website / Documentation]
    end

    subgraph EDGE[Edge and Access Layer]
      CDN[CDN / WAF]
      Gateway[API / BFF]
      Auth[Authentication and Authorization]
    end

    subgraph APP[Application Layer — Modular Monolith]
      Org[Organization / Membership / RBAC]
      Brand[Brand Profile and Onboarding]
      Query[Query and Prompt Management]
      Campaign[Monitoring Campaigns and Schedules]
      Audit[Audit Orchestration]
      Competitor[Competitor Intelligence]
      Recommend[Recommendations and Approval]
      Analytics[Analytics and Reporting]
      Integration[Integration and Provider Registry]
      Admin[Administration / Usage / Quotas]
    end

    subgraph COLLECT[Collection Layer]
      Orchestrator[Collection Orchestrator]
      Crawler[First-party Crawler]
      Connectors[Official and Third-party Connectors]
      AIAdapters[AI Provider Adapters]
    end

    subgraph PIPELINE[Evidence and Intelligence Layer]
      Raw[Raw Evidence Store]
      Normalize[Normalisation]
      Classify[Classification and Extraction]
      Evaluate[Audit Rules / Scoring / Evaluation]
      Diagnose[Diagnosis and Recommendations]
    end

    subgraph ASYNC[Async Processing]
      Queue[Redis + BullMQ]
      Scheduler[Scheduler]
      CrawlWorkers[Crawl Workers]
      ProviderWorkers[Provider Workers]
      AnalysisWorkers[Analysis Workers]
      AuditWorkers[Audit Workers]
      ReportWorkers[Reporting Workers]
    end

    subgraph DATA[Data and Storage]
      PG[(PostgreSQL)]
      Vector[(pgvector)]
      Redis[(Redis)]
      Object[(S3-compatible Object Storage)]
      Warehouse[(Analytics Warehouse — later)]
    end

    subgraph EXT[External Systems]
      OpenAI[OpenAI]
      Gemini[Google Gemini]
      Claude[Anthropic Claude]
      Perplexity[Perplexity]
      Websites[Public Websites]
      GSC[Google Search Console]
      GA4[Google Analytics 4]
      PSI[PageSpeed Insights / CrUX]
      Other[Approved Additional Providers]
    end

    WebApp --> CDN --> Gateway --> Auth --> APP
    APP --> PG
    APP <--> Redis
    APP --> Queue
    Scheduler --> Queue

    Queue --> CrawlWorkers
    Queue --> ProviderWorkers
    Queue --> AnalysisWorkers
    Queue --> AuditWorkers
    Queue --> ReportWorkers

    CrawlWorkers --> Crawler
    ProviderWorkers --> AIAdapters
    Orchestrator --> Connectors
    Crawler --> Websites
    AIAdapters --> OpenAI
    AIAdapters --> Gemini
    AIAdapters --> Claude
    AIAdapters --> Perplexity
    Connectors --> GSC
    Connectors --> GA4
    Connectors --> PSI
    Connectors --> Other

    Crawler --> Raw
    Connectors --> Raw
    AIAdapters --> Raw
    Raw --> Normalize --> Classify --> Evaluate --> Diagnose

    Normalize --> PG
    Classify --> PG
    Evaluate --> PG
    Diagnose --> PG
    Normalize --> Object
    Classify --> Vector
    ReportWorkers --> PG
    ReportWorkers --> Object
    ReportWorkers --> Warehouse
```

## 5.1 Architecture interpretation

- **Experience layer:** customer dashboard, onboarding, reports, settings and platform administration.
- **Edge/access layer:** secure entry point, authentication, authorization, request validation, abuse protection and rate limiting.
- **Application layer:** business capabilities organized as modules in one deployable backend initially.
- **Collection layer:** first-party crawler and provider-specific connectors collect source data.
- **Evidence and intelligence layer:** raw evidence is retained, normalised, classified, evaluated and converted into findings and recommendations.
- **Async processing:** long-running crawls, model calls, analysis, audits and reports run in workers, not in synchronous web requests.
- **Data layer:** PostgreSQL is the transactional system of record; pgvector supports semantic retrieval where useful; Redis supports queues and short-lived cache; object storage holds raw artifacts and exports.
- **External systems:** provider adapters isolate third-party APIs and customer-authorized integrations.

## 5.2 Canonical collection-to-intelligence flow

All data sources should follow a consistent logical lifecycle:

```text
Source Registry
      |
      v
Collection Request / Schedule
      |
      v
Collection Run
      |
      v
Connector or Crawler
      |
      v
Raw Evidence / Artifact
      |
      v
Normalised Observation
      |
      v
Classification / Extraction
      |
      v
Audit Rule / Metric Evaluation
      |
      v
Finding / Diagnosis
      |
      v
Recommendation
      |
      v
Report / Dashboard
```

The stages are logically separate even if some are implemented in the same worker or application module. Each stage must have its own status, version and failure semantics where applicable.

## 5.3 Logical module boundaries

- Organization and access modules own tenant membership, roles and authorization.
- Brand modules own brand profile, domains, locations, services and approved facts.
- Collection modules own source configuration, connector execution and collection status.
- Evidence modules own raw artifact references, provenance and canonical observations.
- Audit modules own methodology versions, rule evaluation, findings and completeness.
- GEO modules own prompt sets, provider execution, answer analysis and visibility metrics.
- Recommendation modules own diagnosis, prioritization, approval and action tracking.
- Reporting modules read derived, versioned data and must not silently recalculate historical results using current rules.

Core product rules and tenant authorization remain in the application backend. External workflow tools such as n8n may be used selectively for integration orchestration, but must not become the source of truth for product logic, permissions or audit history.

---

# 6. Major module design

## 6.1 Organization, workspace and access management

Responsibilities:
- Organization registration and onboarding.
- Multiple brands per organization.
- Users and memberships, including users belonging to multiple organizations.
- Invitations and role assignment.
- Role-based access control (RBAC) and, where required, brand-level permissions.
- Subscription plan, feature entitlement, usage limits and quotas.
- Tenant-level settings, data export and deletion workflows.

Suggested roles:
- Organization Owner.
- Organization Admin.
- Brand Manager.
- Analyst / Read-only.
- Content Editor.
- Approver.
- Platform Support Admin (strictly controlled and audited).

Tenant hierarchy:

```text
BrandRankPilot AI
  ├── Organization / Tenant A
  │     ├── Users and Memberships
  │     ├── Brand A1
  │     ├── Brand A2
  │     ├── Integrations and Usage
  │     └── Reports and Audit History
  └── Organization / Tenant B
        ├── Users and Memberships
        ├── Brand B1
        ├── Brand B2
        ├── Integrations and Usage
        └── Reports and Audit History
```

Every tenant-owned record, background job, raw artifact and report must be associated with its owning organization and, where relevant, brand. Authorization must be enforced by backend services and data-access boundaries, not only by frontend filtering.

## 6.2 Brand onboarding and brand profile

Collect:
- Brand name, legal or trading name, website and primary domain.
- Industry, category, subcategory and business model.
- Headquarters, service areas, locations and languages.
- Products and services with descriptions.
- Target audiences, buyer personas and use cases.
- Differentiators and approved brand messaging.
- Social profiles, business listings and contact information.
- Customer-entered competitors and known alternatives.
- Existing CMS, analytics and search-console connections.

Onboarding workflow:

```mermaid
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
    Queries --> Baseline[Run Approved Baseline Audits]
    Baseline --> Dashboard[Activate Brand Dashboard]
```

Crawled facts must be marked as extracted, verified, customer-provided or inferred. Inferred facts must not silently become confirmed facts. Customer approval and correction history should be retained.

## 6.3 Website discovery, crawling and brand knowledge

The first-party crawler is a core platform capability and follows the dedicated Section 2.5 specification.

### Crawler direction

- **Crawlee** is the primary crawler framework.
- **CheerioCrawler** is the default HTTP-first collection path.
- **PlaywrightCrawler** is used selectively when required content or signals cannot be reliably collected through HTTP.
- Rendering escalation is policy-driven and bounded; browser rendering is not the default for every URL.

### Collection pipeline

1. Validate submitted URLs, domains and permitted crawl scope.
2. Apply robots directives, site terms, crawl policies and configured rate limits.
3. Discover sitemap URLs and eligible internal links.
4. Fetch permitted pages using bounded concurrency.
5. Escalate selectively to browser rendering when justified.
6. Extract title, metadata, headings, body text, links, images/alt text, structured data and page type.
7. Normalize URLs, handle redirects and canonical URLs, deduplicate and identify stale or broken pages.
8. Extract services, locations, named entities, claims, FAQs and proof points as candidate brand facts.
9. Store raw crawl artifacts and normalised page observations with timestamps and provenance.
10. Generate embeddings for selected text chunks when semantic retrieval is needed.
11. Re-crawl on an approved schedule or authorized trigger and record changes.

Crawl status should be visible per URL: queued, fetched, parsed, skipped, blocked, failed or stale.

### Crawl safety

Crawl execution must enforce URL and redirect validation, SSRF protections, private/link-local/metadata IP blocking, DNS safety, response-size limits, redirect/depth/time limits, bounded concurrency and browser isolation. Customer authentication cookies must not be reused unless a specifically authorized and secured integration has been designed.

## 6.4 Query intelligence

Build a query library representing real customer discovery behaviour.

Query dimensions:
- Intent: informational, commercial investigation, transactional, navigational.
- Geography: city, region, country, global.
- Service/product.
- Audience or use case.
- Brand vs non-brand.
- Competitor comparison.
- Language and locale.
- Funnel stage and priority.

Features:
- AI-assisted query generation from approved brand profile and keyword themes.
- Human review, editing and approval.
- Deduplication and intent classification.
- Query grouping and tagging.
- Query-set and query versioning.
- Search volume or demand estimates only when a reliable source is connected.
- Query sampling by priority and cost budget.

For Hinton, starter themes include:
- Best AI filmmaking studio in Bengaluru.
- AI video production company in Bangalore.
- AI TVC production studio in India.
- AI advertising film production for brands.
- AI filmmaking studios for agencies.

A query's generated origin, review status and approved version must be retained. A generated query is not automatically a validated customer-intent query.

## 6.5 AI visibility monitoring

Monitoring run inputs:
- Brand and approved competitor set.
- Approved query set and version.
- Provider and observation channel.
- Model/version or provider configuration where available.
- Locale, geography and language settings where supported.
- Prompt template and version.
- Run date/time, repeat-sampling configuration and execution budget.

### Initial provider strategy

The initial API integration set is:

| Provider | Initial integration direction | Important distinction |
|---|---|---|
| OpenAI | Responses API with web-search capability | API response is not automatically a ChatGPT consumer-app observation |
| Google Gemini | GenerateContent API with Google Search grounding | Grounding metadata/citations depend on capability and response |
| Anthropic Claude | Messages API with web-search tool | Web search is a tool capability, not a guarantee of citations in every response |
| Perplexity | Generated-answer / Agent API | Perplexity Search API alone returns search results, not a generated answer |

Provider capabilities, model identifiers, terms, quotas and API versions must be verified at implementation time. Model identifiers must be managed through provider configuration/registry rather than scattered hardcoded assumptions.

### Initial GEO baseline configuration

The initial baseline planning configuration is:
- 35 reviewed prompts per brand.
- Four initial AI providers.
- Three repeat executions per provider/prompt configuration.
- 420 planned executions per baseline before retries (35 × 4 × 3).

This is a configurable baseline, not a permanent system limit. Prompt count, repetition, provider selection, locale and budget must be adjustable by campaign and brand.

### Capture requirements

Capture, where available:
- Exact submitted prompt and prompt version.
- Raw response and response metadata.
- Provider, product surface, API/UI channel, model/configuration and request identifiers.
- Collection timestamp and run/repeat identifier.
- Citation URLs and search activity/grounding metadata.
- Token/usage metadata, latency, estimated cost and errors.
- Locale, geography and language.
- Response status and completeness.

Do not assume every provider exposes citations, location controls, model versions, consumer-app access or equivalent metadata. Unsupported or unavailable fields must be represented as unavailable, not as negative results.

### Observation channel separation

At minimum distinguish:
- `provider_api`
- `consumer_app_manual`
- `search_engine_feature`
- `third_party_search_data`

The exact provider/product surface and collection method must be stored. API observations must not be presented as direct measurements of a consumer UI.

### Credential and usage strategy

For the MVP, BrandRankPilot AI-managed API accounts are the default strategy. Customer BYOK is a future enterprise option, not an MVP requirement. Usage and cost must be attributed to organization and brand. Credentials remain server-side, encrypted or held in a managed secret store, and must never be exposed to browser clients or logs.

## 6.6 Response analysis and metric calculation

A response-analysis pipeline combines deterministic parsing with model-assisted extraction, schema validation and human review where required.

```mermaid
flowchart TD
    Raw[Raw Provider Response] --> Normalize[Normalize Response Format]
    Normalize --> Parse[Extract Text, Links and Citations]
    Parse --> Detect[Detect Brand and Competitor Mentions]
    Detect --> Classify[Classify Recommendation and Context]
    Classify --> Verify[Check Claims Against Verified Brand Profile]
    Verify --> Confidence[Assign Evidence and Confidence]
    Confidence --> Store[Persist Versioned Analysis]
    Store --> Aggregate[Aggregate Eligible Observations]
    Aggregate --> Dashboard[Dashboard and Reports]
```

Recommended extraction fields:
- `brand_mentioned`
- `brand_recommended`
- `recommendation_type`
- `list_position` (nullable; only where a meaningful ordered list exists)
- `brand_domain_cited`
- `citations[]`
- `competitor_mentions[]`
- `claims[]`
- `accuracy_status`
- `sentiment_or_tone`
- `evidence_spans[]`
- `confidence`
- `analysis_version`

Keep raw output immutable. If extraction logic changes, reprocess stored observations with a new analysis version rather than overwriting historical evidence.

Mention, explicit recommendation, citation, citation support, accuracy and sentiment are distinct classifications. Do not collapse them into one binary visibility flag.

## 6.7 Competitor intelligence

Competitor discovery sources:
- Customer-entered competitors.
- Repeated competitor mentions in monitored answers.
- Relevant search results and directories.
- Industry and location query research.

Compare:
- Mention and recommendation frequency.
- Citation frequency and cited domains.
- Query coverage.
- Service and location coverage.
- Website page coverage and content gaps.
- Structured data and technical SEO signals.
- Third-party mentions and legitimate authority opportunities.
- Platform-specific visibility patterns.

Competitor discovery must be reviewable. A company mentioned in one answer is not automatically a confirmed direct competitor. System-suggested competitors require rationale, supporting evidence and confidence; customers must be able to approve, reject or edit the set. Customer-approved competitors and system-suggested candidates must remain distinguishable.

## 6.8 Website, technical SEO and local audit

Audit categories include:
- Crawlability and indexability.
- HTTP status, redirects, canonicalization and sitemap.
- Page titles, meta descriptions and heading structure.
- Content depth, duplication and freshness.
- Internal linking and broken links.
- Structured data/schema validity.
- Relevant Organization, LocalBusiness, Service, Article and other eligible schema.
- Mobile usability and performance signals where data is available.
- Image alt text and media metadata.
- Location consistency and local landing pages.
- Google Business Profile completeness where authorized.
- Contact details, business identity and service-area consistency.
- Search Console indexing and performance data where connected.

Findings must distinguish:
- Confirmed issue.
- Potential issue.
- Not checked / data unavailable.
- Informational observation.

Recommendations must explain impact, evidence, effort, priority and affected URL(s). A missing source or unavailable check must not be scored as a failure.

## 6.9 AEO and content quality

AEO evaluates whether the brand's available content answers relevant customer questions clearly, accurately and comprehensively.

Inputs:
- Approved brand profile and facts.
- Customer-intent query/question set.
- Website page inventory and extracted content.
- Relevant audience, service and geography.
- Approved proof points, case studies and content guidelines.

Assessments may include:
- Question-to-page coverage.
- Answer clarity and completeness.
- Factual consistency with approved brand facts.
- Entity and service clarity.
- Evidence and proof-point availability.
- Content structure and extractability.
- Relevant schema and page structure.
- Duplication, freshness and content gaps.

AEO findings must cite the page/question and supporting content evidence. AI-assisted quality judgements must be labelled as such and carry analysis version and confidence.

## 6.10 GEO and AI visibility audit

GEO evaluates observed brand presence and representation in supported AI-generated answers using controlled prompt sets.

Assess:
- Brand mention rate.
- Explicit recommendation rate.
- Owned-domain citation rate.
- Competitor presence and share of voice.
- Query coverage.
- Brand fact accuracy and unsupported claims.
- Citation relevance and support, where assessable.
- Provider/channel-specific differences.
- Sample sufficiency and observation completeness.

The audit must declare prompt set, prompt version, provider, channel, model/configuration, locale, time window, number of planned and eligible observations, failures and analysis version. Do not introduce a universal cross-platform GEO score until the methodology is independently defined and validated. Provider-specific metrics must retain their native definitions.

## 6.11 Audit and assessment framework

BrandRankPilot AI maintains three independently executable audit categories:

| Audit | Main purpose |
|---|---|
| Technical SEO Audit | Website structure, crawlability, indexability, metadata, performance and technical health |
| AEO and Content Quality Audit | Whether content answers relevant customer questions accurately and comprehensively |
| GEO and AI Visibility Audit | Whether brands are mentioned, recommended and cited in AI-generated answers |

### Common audit lifecycle

```mermaid
flowchart TD
    Request[Audit Request] --> Snapshot[Immutable Configuration Snapshot]
    Snapshot --> Collect[Source Collection]
    Collect --> Evidence[Evidence Normalisation]
    Evidence --> Evaluate[Rule Evaluation / Classification]
    Evaluate --> Findings[Findings Generation]
    Findings --> Score[Scoring and Confidence]
    Score --> Diagnose[Diagnosis and Recommendations]
    Diagnose --> Report[Audit Report]
```

Each audit must preserve:
- Audit type and version.
- Configuration snapshot and scope.
- Planned sources and actual source status.
- Collection run references.
- Raw evidence and normalised observations.
- Rule, parser and analysis versions.
- Findings and supporting evidence references.
- Score formula and component weights, where scoring is used.
- Completeness, limitations and confidence.
- Recommendations and review status.

Collection, normalisation, classification, scoring, diagnosis and recommendation generation are separate logical stages. A scoring or classification change must not require recollecting original source data unless the new methodology explicitly requires a new source.

Audits must support partial completion. A failed connector must not fail unrelated sources or erase successful results.

## 6.12 Content intelligence and generation

Inputs:
- Verified brand profile.
- Query gaps and search intent.
- Competitor content coverage.
- Existing page inventory.
- Customer proof points and approved case studies.
- Brand voice and content guidelines.

Outputs:
- Content gap report.
- Editorial calendar.
- Blog and article briefs.
- Service and location landing-page briefs.
- FAQs and support content.
- Case-study drafts.
- Social/channel drafts.
- Page refresh recommendations.

Controls:
- Source facts from approved brand data.
- Mark unsupported claims for review.
- Detect overlap/cannibalization with existing pages.
- Check originality and duplication.
- Require human approval before publication.
- Preserve author, reviewer, version and publication status.
- Avoid thin, repetitive, mass-generated pages.

## 6.13 Authority and reputation intelligence

Discover legitimate opportunities:
- Relevant industry publications.
- Reputable business directories.
- Podcasts, interviews and expert contributions.
- Genuine client testimonials and case studies.
- Partnerships and association listings.
- Relevant community participation.
- Unlinked brand mentions and correction opportunities.
- Relevant earned backlinks and editorial citations.

The platform may score and prioritize opportunities and draft outreach. It must not fabricate reviews, testimonials, links or editorial mentions, nor post or contact third parties without appropriate user authorization.

## 6.14 Recommendations, approvals and action tracking

Each recommendation should include:
- Problem/opportunity statement.
- Evidence and source links.
- Expected outcome (not a guarantee).
- Impact, confidence, effort and priority.
- Affected brand, page, query or competitor.
- Suggested action and draft.
- Owner, approver and due date.
- Status and change history.
- Before/after measurement window.

Suggested lifecycle:

`Detected → Drafted → Needs Review → Approved → Scheduled → Executed → Verified → Measured`

Also support `Rejected`, `Blocked`, `Failed` and `Rolled Back` states.

External actions—CMS publishing, website changes, outreach, directory submissions and profile edits—must use explicit permissions, approval gates and audit trails.

## 6.15 Automation engine

Use event-driven workflows and scheduled jobs for:
- Recurring brand crawls.
- Query monitoring runs.
- Re-analysis after parser/model changes.
- Weekly or monthly visibility reports.
- Audit refreshes.
- Content brief generation.
- Approval reminders.
- Notifications for material visibility changes.
- Integration synchronization.

Workflow execution must include trigger/schedule, input validation, tenant and permission checks, idempotency, bounded retries, dead-letter handling, rate/concurrency control, approval gates for external side effects, audit events and cost/usage attribution.

---

# 7. AI and provider integration architecture

## 7.1 Provider adapter pattern

Avoid coupling product modules directly to one vendor SDK. Define a normalized internal interface, for example:
- `submitPrompt()`
- `getResponse()`
- `getUsage()`
- `getCitations()` (optional capability)
- `getSupportedModels()`
- `getCapabilities()`

Each adapter declares capabilities, limitations, supported models/configurations, rate limits, regions, pricing metadata and terms/usage constraints. Provider-specific features must remain explicit; do not pretend providers have identical functionality.

## 7.2 Provider registry and model configuration

Maintain a provider/model capability registry with:
- Provider and product identifier.
- Adapter and connector version.
- Supported operation/capability.
- Model identifier/configuration and effective dates where available.
- Supported locales/regions.
- Citation/search/grounding capability metadata.
- Rate limits and usage metadata.
- Terms, retention and permitted-use constraints.
- Availability/deprecation status.

Do not scatter model IDs or assumptions across business logic. Provider changes must be traceable to the observations collected under each configuration.

## 7.3 Separate observation channels

Every observation identifies its channel:
- `provider_api`
- `consumer_app_manual`
- `search_engine_feature`
- `third_party_search_data`

Record exact provider/product surface and collection method. Consumer UI measurements may initially require a documented manual or approved collection workflow. Do not use prohibited scraping to simulate consumer usage.

## 7.4 Prompt and experiment management

Store:
- Prompt template ID and version.
- Query ID and version.
- Variables and locale.
- Provider and model/configuration.
- System/developer instructions where controlled by the platform.
- Sampling and repeat-run configuration.
- Parser and analysis version.
- Collection date and execution status.

Run repeated observations where practical. Compare equivalent query cohorts and time windows. Avoid treating a single answer as conclusive.

## 7.5 Reliability and quality controls

- Provider-specific timeouts and retry policies.
- Exponential backoff with jitter for transient failures.
- Circuit breakers and provider health checks.
- Structured output validation.
- Prompt-injection and untrusted webpage-content defenses.
- PII minimization and secret redaction.
- Evaluation datasets for mention, recommendation and citation extraction.
- Human review for low-confidence or high-impact findings.
- Model, provider and prompt change tracking.
- Provider failures isolated from unrelated provider jobs.
- No retry solely because the target brand was not mentioned.

---

# 8. Data architecture

## 8.1 Recommended storage

| Store | Purpose |
|---|---|
| PostgreSQL | Primary transactional system of record |
| pgvector | Embeddings and semantic retrieval where useful |
| Redis | Queue broker, short-lived cache, locks and rate limiting |
| S3-compatible object storage | Raw crawl pages, raw responses, exports and generated artifacts |
| Analytics warehouse (later) | High-volume historical analytics and cross-tenant product analytics with strict privacy boundaries |
| Search index (optional) | Fast full-text search across large content inventories |

PostgreSQL is recommended as the primary store because the domain has related entities and requires reliable joins, constraints, tenant scoping and analytics.

## 8.2 Core logical entities

The detailed schema belongs in the Database Design document. The HLD identifies these logical entities:

- Identity: Organization, User, Membership, Role, Permission, Subscription, Entitlement.
- Brand: Brand, BrandDomain, BrandLocation, BrandService, Audience, BrandFact, BrandSource, BrandAsset.
- Competitors: Competitor, CompetitorCandidate, CompetitorEvidence, CompetitorApproval.
- Query intelligence: QuerySet, Query, QueryVersion, PromptTemplate, PromptVersion.
- Providers: Provider, ProviderCapability, ProviderModelConfiguration, IntegrationConnection.
- Monitoring: MonitoringCampaign, MonitoringRun, ProviderExecution, Observation, ResponseArtifact.
- Analysis: Mention, RecommendationSignal, Citation, ExtractedClaim, EvidenceSpan, AnalysisResult.
- Collection: CollectionSource, CollectionRun, RawArtifact, NormalisedObservation.
- Crawling: WebsiteCrawl, CrawledPage, PageChunk, PageEmbedding, PageChange.
- Audits: Audit, AuditConfigurationSnapshot, AuditSourceStatus, AuditFinding, AuditRule, MethodologyVersion.
- Content: ContentBrief, ContentItem, ContentVersion, PublicationRecord.
- Authority: AuthorityOpportunity, OutreachDraft, ReputationSignal.
- Recommendations: Recommendation, Approval, ActionExecution, WorkflowRun.
- Reporting: MetricSnapshot, Report, Notification.
- Governance: AuditLog, UsageEvent, ProviderUsage, RetentionPolicy.

These are logical entities, not a requirement that every item become an independent table. The detailed schema must use domain-specific typed records where appropriate rather than forcing all source data into a generic structure.

## 8.3 Canonical evidence envelope

Every collected or imported observation should use a common provenance envelope, with source-specific typed payloads.

| Field | Purpose |
|---|---|
| `organization_id` | Tenant ownership |
| `brand_id` | Brand ownership where applicable |
| `source_type` | Crawler, GSC, GA4, PSI, CrUX, AI provider, third party, etc. |
| `provider_id` / `product_id` | Exact provider and product surface |
| `connector_version` | Connector implementation version |
| `collection_run_id` | Collection execution |
| `source_record_id` | Original source/request identifier where available |
| `observation_type` | Page, keyword, AI answer, citation, metric, etc. |
| `observed_at` | Source observation time |
| `collected_at` | Platform collection time |
| `period_start` / `period_end` | Aggregate reporting period where applicable |
| `locale` / `geography` / `language` / `device` | Measurement context, nullable when unavailable |
| `entity_ref` | Brand, competitor, domain, URL, query, prompt or location |
| `metric_name` / `metric_value` / `metric_unit` / `denominator` | Exact metric semantics where applicable |
| `methodology_or_model` | Provider method, model/configuration or audit methodology |
| `raw_artifact_ref` | Link to retained raw evidence, subject to licensing |
| `normalisation_version` | Normalisation logic version |
| `analysis_version` | Classification/extraction version |
| `quality_status` / `completeness` / `warnings` | Data quality and coverage |
| `license_policy_ref` / `retention_until` | Source-specific use and retention controls |

Do not force every provider into one overly generic numeric table. Use typed observation payloads or domain-specific tables behind a shared envelope.

## 8.4 Evidence lifecycle and provenance

The canonical lifecycle is:

`Source → Collection Run → Raw Artifact → Normalised Observation → Analysis → Finding / Metric → Recommendation`

Requirements:
- Raw evidence is stored separately from derived findings and metrics.
- Every derived result references its supporting observations and raw evidence.
- Collection and analysis versions are retained.
- Re-analysis creates a new version; it does not overwrite historical evidence.
- Original observation time and platform collection time are distinct.
- Source-specific licensing and retention rules govern raw payload retention.
- Missing, failed, stale, unsupported and unconfigured data have distinct states.
- Partial collection and partial audits are supported.
- Data export and deletion include derived records, object artifacts and embeddings where required.

## 8.5 Tenant data governance

- Include `organization_id` on all tenant-owned records and `brand_id` where brand-scoped.
- Use tenant-aware foreign keys and query constraints in the detailed schema.
- Enforce tenant isolation in application authorization and database access patterns; evaluate PostgreSQL Row-Level Security as defense in depth.
- Carry organization and brand context through all background jobs.
- Apply tenant-scoped object-storage access policies and non-guessable artifact references.
- Encrypt data in transit and at rest.
- Store secrets in a managed secret store or encrypted credential facility, never as plaintext.
- Apply source-specific retention policies to raw responses, crawl data and exports.
- Support customer export and deletion workflows.
- Track provenance and timestamps for extracted facts.
- Keep immutable audit events for sensitive actions.
- Separate customer analytics from internal product analytics.

---

# 9. Analytics and KPI definitions

Avoid one opaque score as the only product output. Expose underlying measures and show how any composite score is calculated.

| KPI | Suggested definition |
|---|---|
| Mention Rate | Eligible observations mentioning the brand / eligible observations |
| Recommendation Rate | Eligible observations explicitly recommending the brand / eligible observations |
| Citation Rate | Eligible observations citing an approved brand-owned domain / eligible observations |
| Competitor Share of Voice | Brand's tracked mentions relative to all tracked brand/competitor mentions in a defined cohort |
| Query Coverage | Eligible tracked queries with at least one brand mention / eligible tracked queries |
| Accuracy Rate | Evaluated brand claims assessed as accurate / evaluated claims |
| Platform Coverage | Supported provider/channel cohorts with valid observations |
| Data Completeness | Successfully collected expected source items / expected source items, with source-specific definition |
| Organic Search Performance | Connected Search Console impressions, clicks, CTR and position data |
| Qualified Leads | Leads attributed through connected analytics/CRM processes, where available |
| Recommendation Action Completion | Approved recommendations completed and verified / approved recommendations |

## 9.1 Measurement rules

- State numerator, denominator and sample size.
- Show date range, query cohort, provider, channel, locale and model/configuration when available.
- Distinguish no mention from failed, unavailable, unsupported or incomplete observations.
- Use repeated runs and comparable cohorts.
- Show confidence or sample sufficiency where meaningful.
- Avoid claiming causal impact from a before/after change without an appropriate evaluation design.
- Keep historical snapshots so trends are reproducible.
- Do not blend provider-native scores without a documented mapping and validation.
- Distinguish observation-level and mention-event-level share of voice.
- Do not infer zero from missing data.
- Make data completeness visible alongside performance metrics.

## 9.2 GEO measurement caution

GEO observations are non-deterministic. Reports must expose planned and eligible sample counts, provider failures, repeat count, prompt-set version, channel and time window. Cross-provider comparisons are valid only when cohorts and configuration are sufficiently comparable. No universal cross-platform GEO score is approved by this HLD.

---

# 10. API and application boundary

The web application communicates with the backend through authenticated APIs.

| API domain | Example responsibilities |
|---|---|
| `/auth` | Login, sessions, identity |
| `/organizations` | Organization, members, roles |
| `/brands` | Brand CRUD, locations, services, profile |
| `/brand-sources` | Website and connected data sources |
| `/collections` | Collection requests, source status and run history |
| `/crawls` | Crawl jobs, page inventory and status |
| `/queries` | Query sets, query generation, approval and versioning |
| `/monitoring` | Campaigns, schedules, runs and status |
| `/observations` | Raw/normalised observation access |
| `/competitors` | Competitor candidates, approvals and comparison |
| `/audits` | Audit creation, status, findings, metrics and evidence |
| `/content` | Briefs, drafts, versions and review |
| `/authority` | Opportunities and outreach drafts |
| `/recommendations` | Prioritization, approval and action status |
| `/analytics` | Metrics, trends and reports |
| `/integrations` | Provider and customer integration setup |
| `/usage` | Quotas, metering and cost visibility |
| `/admin` | Platform operations and governance |

API contracts are defined in the separate API specification. Use pagination, filtering, request validation, consistent error formats, API versioning and idempotency for job-creation endpoints. Long-running tasks return a job/run ID and expose status rather than holding an HTTP request open.

All endpoints and jobs must apply organization and brand authorization. A resource identifier alone is never proof of access.

---

# 11. Key end-to-end workflows

## 11.1 First working vertical slice — crawl to technical SEO report

```mermaid
flowchart TD
    User[User Signs In] --> Org[Create Organization]
    Org --> Brand[Create Brand and Domain]
    Brand --> Validate[Validate URL and Crawl Scope]
    Validate --> Job[Create Crawl Job]
    Job --> Queue[Enqueue Crawl]
    Queue --> Crawl[Discover and Fetch Pages]
    Crawl --> Extract[Extract Page Observations]
    Extract --> Evidence[Persist Raw Evidence and Normalised Records]
    Evidence --> Rules[Run Initial Technical SEO Rules]
    Rules --> Findings[Create Evidence-backed Findings]
    Findings --> Report[Generate Report]
    Report --> UI[Display Findings and Crawl Completeness]
```

The first vertical slice proves tenant-aware onboarding, safe asynchronous crawling, evidence persistence, deterministic technical rules and a basic report. It does not depend on all AI providers or the full audit/scoring framework.

## 11.2 New brand to first visibility report

1. User creates an organization and brand.
2. User enters brand details and authorizes website discovery.
3. Crawler builds page inventory and extracts candidate profile facts.
4. User reviews and verifies the brand profile.
5. Query intelligence proposes a starter query set.
6. User approves queries, providers and monitoring budget.
7. Scheduler creates monitoring jobs.
8. Provider adapters execute checks.
9. Response analysis extracts mentions, recommendations, citations and competitors.
10. Aggregation calculates baseline metrics from eligible observations.
11. Dashboard presents findings, evidence and limitations.

## 11.3 Optimization feedback loop

```mermaid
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

## 11.4 Scheduled monitoring run

1. Scheduler identifies due campaign.
2. Validate tenant, plan, quota, provider health and budget.
3. Create run and enqueue query/provider jobs.
4. Workers call provider adapters with bounded concurrency.
5. Persist raw response and metadata.
6. Analyze and validate structured output.
7. Aggregate eligible metrics and update dashboard snapshots.
8. Notify users if configured thresholds or material changes are detected.
9. Record execution cost, failures and audit events.

## 11.5 Content publication

1. Gap analysis creates a content brief.
2. Generator drafts content using approved brand facts.
3. Quality checks identify unsupported claims, duplication and overlap.
4. Editor reviews and approves.
5. Authorized CMS integration publishes or exports the content.
6. Store publication URL, version and timestamp.
7. Monitor indexing, traffic and related query visibility over time.

---

# 12. Technology stack recommendation

Start with a modular monolith and independently scalable background workers.

| Layer | Recommended technology | Notes |
|---|---|---|
| Frontend | Next.js, React, TypeScript | Customer dashboard and admin |
| UI | Tailwind CSS, shadcn/ui | Reusable design system |
| Backend | Node.js, NestJS | Preferred backend framework for module boundaries and dependency injection; confirm before scaffold |
| API | REST initially | OpenAPI documentation |
| Primary database | PostgreSQL | Transactional and relational data |
| Vector search | pgvector | Semantic retrieval when justified |
| Cache / queue | Redis + BullMQ | Async jobs, scheduling, rate limits |
| Crawling | Crawlee + CheerioCrawler + PlaywrightCrawler | HTTP-first, selective browser rendering |
| AI providers | OpenAI, Gemini, Anthropic Claude, Perplexity | Provider adapters and capability registry |
| Search data | Approved search / SERP APIs | Provider-specific terms and provenance |
| Analytics | Google Search Console, GA4 | Customer-authorized connections |
| Performance | PageSpeed Insights, CrUX | Lab and field data kept separate |
| Local presence | Eligible Business Profile APIs | Subject to API eligibility and permissions |
| Workflow integration | n8n selectively | External workflow orchestration only; core rules remain in backend |
| Charts | Recharts or equivalent | Dashboard visualization |
| Authentication | Auth.js or Clerk | Select after organization membership, RBAC and enterprise requirements review |
| ORM | Prisma or TypeORM | Select one before migrations and standardize migrations |
| Object storage | AWS S3 | Raw artifacts and exports |
| Infrastructure | AWS, Docker, ECS/Fargate | Managed, scalable deployment |
| CI/CD | GitHub Actions | Automated checks and deployments |
| Observability | OpenTelemetry, Sentry, CloudWatch | Errors, logs, traces and metrics |
| Billing | Stripe or suitable regional provider | Select after commercial and regional review |

Do not introduce Kafka, Kubernetes, multiple microservices or a dedicated data warehouse unless measured scale or operational requirements justify them.

Technology choices marked for confirmation must be resolved through an Architecture Decision Record before implementation depends on them. The HLD does not imply that a provider account, API entitlement, contract or production environment already exists.

---

# 13. Deployment architecture

## 13.1 Initial deployment

```mermaid
flowchart TB
    User[Users] --> DNS[DNS]
    DNS --> CDN[CloudFront / CDN + WAF]
    CDN --> Web[Next.js Web App]
    CDN --> API[Backend API on ECS/Fargate]

    API --> DB[(Managed PostgreSQL)]
    API --> Redis[(Managed Redis)]
    API --> S3[(S3 Object Storage)]
    API --> Queue[BullMQ Queues]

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

## 13.2 Environments

- **Development:** local containers and test provider credentials.
- **Staging:** production-like configuration with synthetic or approved test data.
- **Production:** isolated secrets, least-privilege IAM, backups, monitoring and deployment approvals.

## 13.3 Scaling path

Start with:
- One frontend deployment.
- One API deployment.
- One or more worker deployments consuming separate queues.
- Managed PostgreSQL, Redis and object storage.

Scale independently by workload:
- Crawl workers.
- AI monitoring workers.
- Response analysis workers.
- Audit workers.
- Content generation workers.
- Reporting workers.

Only split a module into a separately deployed service when there is a concrete need for independent scaling, reliability, security boundary or team ownership.

---

# 14. Security, privacy and compliance

## 14.1 Application and tenant security

- Authentication with secure session handling.
- RBAC and tenant-scoped authorization on every request and job.
- Organization and brand authorization for sensitive reads and all writes.
- MFA for privileged users where supported.
- Encryption in transit and at rest.
- Secret management and rotation.
- API rate limits and abuse protection.
- Input validation and output encoding.
- CSRF/XSS/SSRF protections as applicable.
- Secure URL fetching to prevent SSRF, private IP access and cloud metadata access.
- Malware and content-type checks for uploaded files.
- Audit logging for integrations, approvals, exports and external actions.
- Backups and tested recovery procedures.
- Data retention and deletion controls.
- Vendor due diligence and data-processing agreements where required.
- Tenant isolation tests at API, repository and persistence boundaries.

## 14.2 Crawl security

- Allow only HTTP/HTTPS.
- Reject private, loopback, link-local and metadata IP ranges.
- Re-check every redirect.
- Resolve DNS safely and guard against DNS rebinding.
- Limit response size, redirects, depth and duration.
- Restrict browser execution and downloads.
- Run browser workers in isolated containers.
- Do not reuse customer authentication cookies unless a specific authorized integration is designed and secured.
- Treat crawled pages and downloaded artifacts as untrusted input.

## 14.3 AI-specific controls

- Treat crawled pages and model responses as untrusted input.
- Defend against prompt injection in retrieved content.
- Separate instructions from retrieved data.
- Never expose system prompts, secrets or one tenant's data to another tenant.
- Minimize personal data sent to model providers.
- Use provider settings and contractual terms appropriate to customer data.
- Validate model output before using it in application logic.
- Never allow a model to directly execute a public action.
- Require human approval for high-impact or public-facing changes.
- Redact secrets and unnecessary personal data from logs and prompts.

## 14.4 Legal and platform considerations

- Respect provider terms, API limits and permitted usage.
- Do not scrape consumer interfaces where prohibited.
- Respect robots directives and website terms for crawling.
- Follow applicable privacy, marketing, copyright and consumer-protection requirements.
- Do not create fake reviews, endorsements, citations or backlinks.
- Obtain customer permission before modifying websites or third-party profiles.
- Review licensing before storing, displaying, exporting or redistributing third-party data.

---

# 15. Reliability, observability and cost management

## 15.1 Operational metrics

Track:
- API availability, latency and error rate.
- Queue depth, job age and worker throughput.
- Crawl success, blocked and failed URL rates.
- Provider success rate, timeout rate and throttling.
- Model latency, token usage and cost per observation.
- Analysis validation and low-confidence rates.
- Audit completion and source completeness.
- Report generation duration.
- Integration token expiry and sync failures.

## 15.2 Cost controls

- Per-organization and per-brand usage budgets.
- Query/provider run limits by subscription.
- Scheduled sampling rather than indiscriminate polling.
- Cache where semantics and provider terms allow it.
- Deduplicate equivalent jobs.
- Batch requests when supported.
- Use smaller/cheaper models for suitable extraction tasks and stronger models only when justified.
- Record actual provider usage and cost where available.
- Provide circuit breakers and configurable campaign budgets.
- Attribute usage to tenant, brand, provider and operation.

## 15.3 Failure handling

- A failed connector must not fail the complete audit.
- Mark source state as `success`, `partial`, `stale`, `failed`, `not_configured`, `not_authorized`, `unsupported` or `quota_exceeded`, as applicable.
- Missing data is unknown, not zero.
- Retry transient errors with bounded exponential backoff and jitter.
- Do not retry permanent authorization or policy failures indefinitely.
- Preserve last successful observation and label it stale rather than silently overwriting it.
- Record provider outages and partial coverage in reports.
- Deduplicate idempotently using provider IDs or deterministic source keys.
- Keep raw error metadata sufficient for diagnosis without logging secrets.

---

# 16. MVP scope and delivery phases

The long-term architecture contains all product capabilities, but the first release should be deliberately smaller. The sequence below aligns with the Implementation Blueprint and proves the evidence foundation before broad provider expansion.

| Phase | Scope | Exit outcome |
|---|---|---|
| Phase 0 — Engineering foundation | Repository conventions, environments, CI, application skeleton, architecture decisions | Developer setup and engineering baseline agreed |
| Phase 1 — SaaS foundation | Authentication, organizations, memberships, RBAC, tenant isolation, brand/domain onboarding | Tenant-aware brand onboarding works |
| Phase 2 — First-party collection | Crawlee setup, crawl orchestration, discovery, extraction, raw evidence and normalised page observations | Safe asynchronous crawl with traceable evidence |
| Phase 3 — First audit vertical slice | Initial deterministic technical SEO rules, findings, completeness and report | Crawl-to-technical-SEO report works end to end |
| Phase 4 — Official data integrations | GSC, GA4, PSI and CrUX | Customer-authorized source data is collected with provenance |
| Phase 5 — GEO measurement | Prompt library, provider registry/adapters, repeat runs, answer/citation capture and classification | Controlled AI visibility baseline works |
| Phase 6 — Audit intelligence | AEO and GEO methodologies, competitor analysis, scoring, diagnosis and recommendations | Versioned, evidence-backed audits and recommendations |
| Phase 7 — Product hardening | Usage budgets, permissions, reporting, monitoring, reliability, retention and pilot readiness | Controlled pilot operations are supportable |
| Phase 8 — Selective third-party sources and automation | Provider trials only for validated data gaps; approved workflows and CMS actions | Incremental capabilities justified by evidence and customer demand |

Priorities describe sequencing, not fixed calendar dates. Estimate effort after the HLD/LLD, repository tooling and access requirements are reviewed.

## 16.1 First working vertical slice

The first milestone is:

`Sign in → Create organization → Create brand → Register website → Start crawl → Extract pages → Store evidence → Execute technical SEO rules → Generate findings → Display report`

Include:
- Authentication and tenant-aware authorization.
- Organization/workspace and brand creation.
- Domain registration and validation.
- Crawl job creation, status and progress.
- HTTP-first crawling using Crawlee/CheerioCrawler.
- Selective rendering capability behind a controlled policy.
- Page inventory and core metadata extraction.
- Evidence storage and traceability.
- A small, explicitly defined initial technical SEO rule set.
- Findings list and basic report view.
- Structured logs, errors and retry handling.

Exclude from the first slice:
- Full GSC and GA4 integrations.
- All four AI provider integrations.
- Third-party paid datasets.
- Complete SEO/AEO/GEO scoring framework.
- Automated website changes.
- Complex billing and subscription management.
- Microservices decomposition.

## 16.2 MVP acceptance criteria

- A customer can create an organization and onboard a brand.
- Tenant data is isolated and access is role-controlled.
- The crawler produces a traceable page inventory.
- Crawl jobs run asynchronously and expose status and partial outcomes.
- Raw evidence and normalised observations are stored with provenance.
- Initial technical SEO findings are deterministic and link to evidence.
- Failed/unavailable sources are not counted as negative observations.
- Users can review and verify extracted brand facts.
- Query sets can be created, edited, versioned and approved before monitoring.
- Monitoring observations record provider, channel, query/prompt version, timestamp and configuration.
- Structured extraction is traceable to raw evidence and analysis version.
- Dashboard metrics expose denominators, sample sizes and filters.
- Competitor discoveries can be reviewed and confirmed.
- Recommendations include evidence, priority and approval status.
- No public-facing action occurs without required authorization.
- Usage and cost can be attributed to organization and brand.
- Operational logs, alerts, backups and data lifecycle controls are configured.
- Cross-tenant security tests pass.
- Provider and platform limitations are clearly disclosed in the product.

---

# 17. Risks, constraints and mitigations

| Risk / constraint | Why it matters | Mitigation |
|---|---|---|
| AI response variability | Results change by prompt, time, model and context | Repeated runs, fixed cohorts and cautious trend reporting |
| API vs consumer UI differences | API output may not match user-facing products | Label observation channel and maintain separate measurement streams |
| Limited provider access | Some products have no supported programmatic interface | Use permitted APIs and transparent manual observations |
| Attribution uncertainty | Optimization may not cause visibility change | Record changes and use comparable windows; avoid causal overclaims |
| Third-party authority | Genuine mentions and editorial trust cannot be manufactured | Discover opportunities and support ethical outreach |
| Provider changes | Models, APIs, pricing and limits evolve | Adapter pattern, capability registry and versioned observations |
| Cost growth | Many queries across models can become expensive | Budgets, sampling, quotas, circuit breakers and usage metering |
| Data quality | Incorrect brand facts can create incorrect recommendations | Verified profile, provenance and owner review |
| Prompt injection | Retrieved web content may contain malicious instructions | Treat content as untrusted data and isolate tool permissions |
| Tenant leakage | Cross-customer exposure is critical | Tenant-scoped authorization, database controls and automated tests |
| SEO policy risk | Low-quality mass content can harm trust | Quality gates, originality checks and human approval |
| Licensing restrictions | Third-party data may not be redistributable | Contractual hard gates and source-specific retention/display policies |
| Partial source coverage | Missing sources can distort scores | Completeness indicators and explicit unavailable states |
| Methodology drift | Changed prompts/rules can invalidate comparisons | Versioned configurations and reproducible historical results |

---

# 18. Architecture decision register

This register distinguishes agreed architectural direction from choices that remain open. A recommendation in this document does not imply that credentials, contracts, cloud resources or provider entitlements already exist.

| ID | Decision | Status |
|---|---|---|
| ADR-HLD-001 | BrandRankPilot AI is a multi-tenant SaaS platform; Hinton is a pilot candidate, not hard-coded platform logic | Agreed baseline |
| ADR-HLD-002 | Use a modular monolith with independently scalable background workers | Agreed baseline |
| ADR-HLD-003 | PostgreSQL is the primary transactional system of record | Agreed baseline |
| ADR-HLD-004 | Redis + BullMQ is the initial background job direction | Agreed baseline |
| ADR-HLD-005 | Crawlee is the primary crawler framework; CheerioCrawler is HTTP-first and PlaywrightCrawler is selective | Agreed baseline |
| ADR-HLD-006 | Preserve raw evidence separately from normalised and derived records | Agreed baseline |
| ADR-HLD-007 | Use versioned methodology, prompts, parser and analysis | Agreed baseline |
| ADR-HLD-008 | Missing, failed or unavailable source data is not zero and is not a negative visibility observation | Mandatory rule |
| ADR-HLD-009 | Initial AI API provider set is OpenAI, Gemini, Claude and Perplexity, subject to current API capability and access verification | Agreed initial scope |
| ADR-HLD-010 | API observations and consumer-app observations are separate channels | Mandatory rule |
| ADR-HLD-011 | BrandRankPilot-managed AI API credentials are the MVP default; customer BYOK is deferred | Agreed MVP strategy |
| ADR-HLD-012 | Initial GEO baseline planning uses 35 prompts × 4 providers × 3 repeats = 420 planned executions before retries | Agreed initial configuration; configurable |
| ADR-HLD-013 | No universal cross-platform GEO score until methodology is defined and validated | Mandatory guardrail |
| ADR-HLD-014 | Own the audit definitions, evidence model, normalisation, scoring, findings and recommendations | Agreed product direction |
| ADR-HLD-015 | Third-party providers supplement the platform; no vendor purchase is approved by this HLD | Agreed procurement guardrail |
| ADR-HLD-016 | Build the first crawl-to-technical-SEO-report vertical slice before broad AI integrations | Agreed delivery direction |
| ADR-HLD-017 | Human approval is required for public-facing changes | Mandatory rule |
| ADR-HLD-018 | Do not introduce microservices, Kafka or Kubernetes without measured justification | Agreed guardrail |
| ADR-HLD-019 | Evaluate PostgreSQL RLS and tenant-aware constraints in detailed database design | Required design evaluation |
| ADR-HLD-020 | NestJS is the preferred backend framework; confirm before implementation scaffold | Recommended; confirmation required |
| ADR-HLD-021 | Select Prisma or TypeORM before creating production migrations | Open |
| ADR-HLD-022 | Select Auth.js or Clerk after identity/RBAC requirements review | Open |
| ADR-HLD-023 | Confirm initial cloud region, hosting topology and data residency requirements | Open |
| ADR-HLD-024 | Define source-specific retention and deletion periods | Open |
| ADR-HLD-025 | Select first CMS integration, if required by pilot | Open |
| ADR-HLD-026 | Select billing provider and subscription/usage model after commercial review | Open |
| ADR-HLD-027 | Evaluate a warehouse only after measured data volume and reporting needs justify it | Deferred |
| ADR-HLD-028 | Evaluate third-party data providers only after a documented gap, legal review and proof of value | Deferred / conditional |

Any change to an agreed baseline must include rationale, alternatives considered, impact on dependent documents and an owner/approval record.

---

# 19. Recommended initial Hinton pilot configuration

Suggested initial query categories:

| Category | Example query theme |
|---|---|
| Local discovery | AI filmmaking studios in Bengaluru |
| Local service | AI video production company in Bangalore |
| National service | AI TVC production studios in India |
| Commercial intent | AI advertising film production for brands |
| Audience intent | AI filmmaking partners for advertising agencies |

For GEO baseline planning, start with approximately 35 reviewed prompts and the agreed initial four-provider/three-repeat configuration. The final prompt set must be reviewed for relevance before execution. Record the collection channel, provider configuration, locale and date for every observation.

Before changing Hinton's website, produce:
- Brand profile and verified facts.
- Website crawl and technical audit.
- Query inventory.
- Initial AI visibility baseline.
- Competitor set with evidence and customer review.
- Citation and content gap report.
- Prioritized optimization backlog.

This makes the pilot measurable and prevents premature website changes based on assumptions.

---

# 20. Final architectural recommendation

Build BrandRankPilot AI as a **multi-tenant modular monolith with independently scalable background workers**.

Use:
- Next.js / React / TypeScript for the web application.
- Node.js with NestJS as the preferred backend direction, subject to final confirmation.
- PostgreSQL as the source of truth.
- pgvector for semantic retrieval where useful.
- Redis and BullMQ for background processing.
- Crawlee with HTTP-first CheerioCrawler and selective PlaywrightCrawler rendering.
- S3-compatible object storage for raw artifacts.
- Provider adapters for AI, search and analytics integrations.
- A canonical evidence envelope and versioned collection/analysis pipeline.
- Three independent audit categories: Technical SEO, AEO and GEO.
- Approval-based automation with complete audit history.

The central product loop is:

**Understand the brand → Measure discoverability → Diagnose gaps → Prioritize improvements → Approve actions → Execute → Verify → Re-measure → Learn.**

The platform's defensibility should come from reliable longitudinal data, transparent measurement, high-quality verified brand knowledge, competitor intelligence, useful recommendations and trustworthy workflows—not from claiming control over AI model rankings.

---

# Appendix A — Suggested repository structure

One possible modular-monolith repository structure:

```text
brandrankpilot-ai/
├── apps/
│   ├── web/                     # Next.js customer and admin UI
│   ├── api/                     # NestJS application API
│   └── workers/                 # BullMQ worker entry points
├── packages/
│   ├── contracts/               # Shared DTOs, schemas and API contracts
│   ├── provider-adapters/        # AI, search and data-source adapters
│   ├── crawling/                # Crawlee policies and extraction
│   ├── evidence/                # Evidence envelope and provenance
│   ├── audit-engine/             # Rules, methodology and findings
│   ├── ui/                      # Shared UI components
│   ├── config/                  # Shared lint, TS and runtime config
│   └── observability/            # Logging and telemetry helpers
├── infrastructure/
│   ├── docker/
│   ├── aws/
│   └── ci/
├── docs/
│   ├── HLD.md
│   ├── LLD.md
│   ├── DATA_MODEL.md
│   ├── API_SPEC.md
│   └── ADR/
├── scripts/
├── tests/
└── README.md
```

This is a suggested future structure, not a requirement to create every package on day one.

# Appendix B — Related design documents

The HLD is supported by the following focused documents:

1. Low-Level Design (LLD) — backend modules, persistence behaviour and worker contracts.
2. Detailed database schema and ERD — tables, keys, constraints, indexes and tenant isolation.
3. API specification (OpenAPI) — endpoint contracts and asynchronous job interfaces.
4. Data Sources and Integrations — source inventory and source-specific collection contracts.
5. First-party Data Collection — crawler, extraction, evidence and crawl safety.
6. AI Platform Integrations — provider adapters, prompt execution and GEO observation contracts.
7. Audit methodology — Technical SEO, AEO and GEO dimensions, rules and scoring.
8. Threat model and security design.
9. Deployment, CI/CD, backup and disaster-recovery runbook.
10. MVP backlog, milestones and acceptance criteria.

# Appendix C — HLD governance and future updates

This HLD is the current architectural baseline, not a claim that the platform is already implemented. It will evolve as implementation, pilot evidence, provider capabilities and customer requirements are validated.

For each future revision:
- Update the version and date.
- Add a concise change summary.
- Identify impacted sections and dependent documents.
- Record material decisions in the architecture decision register.
- Update the LLD, database design, API contracts and implementation plan where affected.
- Preserve historical versions and avoid silently changing the meaning of previously collected observations.
- Keep implementation status distinct from approved design status.

A change to a detailed specification does not automatically change this HLD. Material architectural changes must be reviewed and reflected here.

---

**Document owner:** BrandRankPilot AI  
**Document status:** HLD v1.1 — proposed architecture baseline for implementation  
**Next document in sequence:** HLD-aligned Low-Level Design (LLD) review and update

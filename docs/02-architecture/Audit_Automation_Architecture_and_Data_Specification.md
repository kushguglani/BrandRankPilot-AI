# BrandRankPilot AI — Audit Automation Architecture & Data Specification

**Version:** 1.0 (draft)  
**Date:** 21 December 2026  
**Architecture decision:** Hybrid — official APIs, first-party crawler, controlled AI prompt testing and selected third-party sources  
**Pilot:** Hinton Studios (`www.hintonstudios.com`)

## 1. Executive summary

BrandRankPilot AI will use a hybrid collection architecture. It will combine:

1. Official APIs for first-party data where authorised and available.
2. A BrandRankPilot-owned crawler for repeatable website and technical checks.
3. Controlled AI prompt testing to observe mentions, recommendations, descriptions and citations.
4. Selected third-party SEO/GEO providers where they add useful coverage or reduce build cost.

BrandRankPilot should own its audit definitions, normalised evidence model, scoring logic, recommendation engine, audit history and reporting experience. The product must not depend on one vendor's proprietary score.

**Core loop:** Discover brand → Collect evidence → Audit → Measure → Diagnose → Recommend → Improve with approval → Re-measure.

**Core principle:** Collect once, preserve evidence, calculate separately. Raw observations retain provenance. Normalisation and scoring are separate, versioned processes.

## 2. Goals and non-goals

### Goals
- Repeatable SEO, AEO and GEO audits.
- Multiple brands, domains, competitors, locales and audit schedules.
- Immutable raw evidence and historical snapshots.
- Explainable findings linked to source evidence.
- Clear separation of direct observations, vendor estimates and AI-generated judgements.
- Manual and automated collection through consistent interfaces.
- Versioned, transparent scoring.
- Prioritised recommendations with impact, effort, confidence and dependencies.
- Human approval before website changes or publishing.
- Multi-tenant SaaS readiness.

### Non-goals for the first release
- Guarantee Google rankings or AI recommendations.
- Reproduce every metric from every competitor platform.
- Bypass access controls, CAPTCHAs, authentication or provider terms.
- Automatically edit or publish customer websites.
- Treat vendor scores as interchangeable.
- Treat one AI response as a stable ranking or market-wide truth.

## 3. Hybrid architecture decision

| Source type | Role | Why |
|---|---|---|
| First-party APIs | GSC, GA4, eligible GBP data | Authorised customer performance data |
| First-party crawler | Technical SEO and page extraction | Own repeatable checks and evidence |
| Controlled prompt testing | AI answer observations | Own prompt set and transparent sampling |
| Third-party sources | Backlinks, SERP/GEO datasets, specialist checks | Fill gaps where buying is better than building |
| AI-assisted analysis | Content quality, answer classification, sentiment | Assist interpretation, always preserve source evidence |

Use sources in this order where possible: customer-authorised first-party data, BrandRankPilot observations, selected external datasets, then AI-derived judgements. If sources disagree, preserve both and disclose the difference.

## 4. Logical architecture

```text
Brand onboarding / Projects / Audit scheduler
                    |
             Audit Orchestrator
                    |
      +-------------+--------------+
      |             |              |
      v             v              v
  SEO Engine     AEO Engine     GEO Engine
      |             |              |
  +---+---+      +--+---+       +--+---+
  |       |      |      |       |      |
Crawler  GSC/   Crawler Content Prompt Third-party
         GA4/                  runner GEO sources
         GBP
      |             |              |
      +-------------+--------------+
                    |
             Raw Evidence Store
                    |
        Normalisation / Entity Mapping
                    |
          Metric Calculation Services
                    |
           Scoring & Diagnosis Engine
                    |
        Recommendation / Prioritisation
                    |
            Reports / Dashboard
                    |
          Human-approved improvements
                    |
               Re-audit
```

### Core services

| Service | Responsibility |
|---|---|
| Brand & Project | Brands, domains, services, markets, competitors |
| Audit Orchestrator | Run creation, task scheduling, status, retries |
| Connector Service | OAuth/API integrations and third-party providers |
| Crawler Service | URL discovery, fetching, extraction and crawl checks |
| Prompt Testing | Prompt library, controlled execution, response capture |
| Evidence Service | Raw observations, provenance and evidence references |
| Normalisation | Convert provider data to internal structures |
| Metric Service | Calculate rates, counts and comparisons |
| Scoring | Apply versioned SEO/AEO rules |
| Diagnosis | Explain related findings and likely causes |
| Recommendation | Prioritise and track actions |
| Reporting | Dashboard, exports and audit comparisons |
| Identity & Access | Tenant isolation, roles, integration permissions |

## 5. Data sources and collection specification

### 5.1 Google Search Console

**Purpose:** First-party Google Search performance and indexing evidence.

Potential data:
- Queries, pages, clicks, impressions, CTR and average position.
- Device/country/search appearance dimensions where supported.
- URL inspection and sitemap information subject to API availability and quota.

Collection:
- Official Search Console API.
- OAuth 2.0 from a user with access to the relevant property.
- Select and verify the exact property for `www.hintonstudios.com`.

Limitations:
- Search Analytics API is not a complete raw query log; low-volume rows can be omitted and results are limited.
- Data is delayed and may be revised.
- URL Inspection has quotas and does not replace a full site crawl.

### 5.2 Google Analytics 4

**Purpose:** First-party acquisition, landing-page and engagement evidence.

Potential data:
- Users, sessions, engaged sessions and engagement rate.
- Landing pages, source/medium, channel groups and campaigns.
- Key events/conversions where configured.
- Geography and device dimensions where appropriate.

Collection:
- Official Google Analytics Data API.
- OAuth 2.0 or an authorised service-account arrangement.
- Confirm the selected GA4 property and web stream correspond to Hinton.

Limitations:
- GA4 is not a ranking source.
- Data depends on consent, tagging, filters and event configuration.
- Missing conversion tracking does not prove no leads occurred.

### 5.3 Google Business Profile

**Purpose:** Local profile information and customer interaction signals.

Potential data, subject to current API access and eligibility:
- Business location information.
- Performance metrics such as calls, website clicks or direction requests where exposed.
- Profile completeness and business information.

Collection:
- Official Business Profile APIs where account, project and location meet access requirements.
- OAuth and explicit location selection.

Limitations:
- API access and available metrics vary. Do not promise that every dashboard metric is available.
- Provide manual export/import as a fallback if API access is unavailable.

### 5.4 Bing Webmaster Tools

Optional source for search performance, indexing and crawl diagnostics where the official API or authorised export exposes the required data. Not a blocker for the first Hinton baseline.

### 5.5 PageSpeed Insights / Chrome UX Report

- Use PageSpeed Insights API for URL-level lab diagnostics and field Core Web Vitals where available.
- Distinguish Lighthouse lab results from field data.
- Store mobile/desktop strategy, timestamp and response.
- Field data may be unavailable for low-traffic pages; single lab runs vary.

### 5.6 First-party website crawler

**Purpose:** Technical SEO, on-page and structured-data inspection.

Initial capabilities:
- Discover URLs from sitemap, internal links and seed URLs.
- Respect robots.txt, crawl directives and site limits.
- Per-domain rate limits, timeouts, concurrency and maximum URL/depth limits.
- Capture status codes, redirects, canonical, robots directives, title, meta description and headings.
- Extract links, image alt text, language, structured data and main content.
- Detect missing/duplicate metadata and broken internal links.
- Identify orphan-page candidates by comparing sitemap and internal-link discovery.
- Support JavaScript rendering only when static fetching is insufficient.

Initial checks:
1. HTTP status and redirect chains.
2. robots.txt and sitemap references.
3. Sitemap URL status and canonical consistency.
4. Indexability directives.
5. Canonical presence and consistency.
6. Title and meta description presence/duplication.
7. H1 and heading structure.
8. Internal links and broken links.
9. Image alt text.
10. Structured-data extraction and validation.
11. HTTPS and mixed-content indicators.
12. Performance checks through a separate performance source.

Safety:
- Crawl only domains the customer owns or is authorised to audit.
- Honour robots.txt, terms and rate limits.
- Never bypass authentication, CAPTCHAs, paywalls or technical access controls.
- Do not crawl private staging systems without explicit authorisation.
- Use a transparent user agent and contact information.
- Do not use aggressive request patterns.

### 5.7 Controlled AI prompt testing

**Purpose:** Observe how selected AI platforms answer customer questions and whether they mention, recommend or cite a brand.

Collection options:
- Official AI APIs where they support the desired search/grounding behaviour.
- Approved third-party GEO providers.
- Controlled manual testing with a documented capture protocol when no suitable API exists.

Store for every run:
- Prompt ID and exact prompt text.
- Brand and competitor set.
- Platform, model/version if exposed, API/UI mode.
- Date/time, locale, language and geography settings.
- Search/browsing mode where known.
- Raw response and citation URLs.
- Collection method/provider.
- Run number, errors and retry metadata.

Classify separately:
- Brand mentioned: yes/no.
- Explicitly recommended: yes/no.
- Owned-domain citation: yes/no.
- Third-party citations and URLs.
- Mention position, using a defined method.
- Brand accuracy: correct / partial / incorrect / insufficient evidence.
- Sentiment: positive / neutral / negative / mixed / unclear.
- Competitors mentioned/recommended.

Limitations:
- Answers vary by time, session, model, location and user context.
- API answers may not reproduce consumer search experiences.
- Model identity and browsing mode may not always be visible.
- One answer is one observation, not a universal ranking.
- Do not automate consumer-interface scraping where prohibited by platform terms.
- Repeat important prompts and show sample size and variation.

### 5.8 Selected third-party sources

Potential categories:
- Backlink/referring-domain datasets.
- Keyword and SERP datasets.
- GEO visibility monitoring.
- Structured-data validation.
- Uptime and performance monitoring.

Accept a provider only if it has clear metric definitions, documented coverage, stable API/export access, reasonable cost/quotas, suitable data-processing terms and provenance that can be retained. Do not silently mix vendor scores with BrandRankPilot scores.

## 6. Audit engines and dimensions

### SEO Engine

| Dimension | Checks | Data source |
|---|---|---|
| Crawlability | robots, status, internal links, crawl depth | Crawler |
| Indexability | noindex, canonical, sitemap, redirects | Crawler + GSC |
| On-page | titles, descriptions, headings, content | Crawler |
| Architecture | URL structure, navigation, internal links | Crawler |
| Performance | CWV, mobile and loading diagnostics | PSI / CrUX |
| Structured data | Schema types, syntax, visible-content alignment | Crawler + validator |
| Local SEO | Business NAP, location and profile consistency | Website + GBP |
| Authority | Backlinks, referring domains and mentions | Third-party |
| Search performance | Queries, clicks, impressions, CTR, position | GSC |

### AEO Engine

| Dimension | Checks | Data source |
|---|---|---|
| Question coverage | Customer questions and topic coverage | Prompt research + content map |
| Answer clarity | Directness, readability, completeness, usefulness | Rules + AI-assisted review |
| Structure | Headings, lists, FAQs, extractable passages | Crawler + parser |
| Entity clarity | Brand, services, location and expertise | Website + schema |
| Factual support | Portfolio, case studies, proof and claims | Content review |
| Freshness | Outdated claims, stale pages and dates | Crawler + review |
| Schema | Accuracy and relevance | Validator + review |
| Accessibility | Important content available to crawlers | Crawler/render comparison |

AEO is not simply the presence of FAQ schema. It assesses whether the site provides clear, reliable and useful answers.

### GEO Engine

| Dimension | Checks | Data source |
|---|---|---|
| Mention rate | Responses mentioning brand | Prompt tests/provider |
| Recommendation rate | Explicit recommendations | Prompt tests/provider |
| Owned-domain citation rate | Responses citing owned domain | Prompt tests/provider |
| Third-party citations | Other cited sources | Prompt tests/provider |
| Mention position | Defined position/order in answer | Parser + review |
| Share of voice | Brand presence relative to tracked competitors | Normalised responses |
| Sentiment | Description polarity and context | AI-assisted + evidence |
| Brand accuracy | Correctness of brand facts | Rules + review |
| Prompt coverage | Intent/topic/location coverage | Prompt library |
| Consistency | Repeat-run variation | Repeated runs |

## 7. Data model

The system should be multi-tenant-ready from the beginning, even if the pilot initially has one organisation.

| Entity | Purpose | Key fields |
|---|---|---|
| Tenant | Customer organisation | id, name, plan, status |
| User | Product user | id, tenant_id, role |
| Brand | Audited brand | id, tenant_id, name, industry |
| Domain | Web property | id, brand_id, hostname, verified_at |
| BrandService | Services/products | id, brand_id, name, location |
| Competitor | Comparison entity | id, brand_id, name, domain, rationale |
| Integration | Connected source | id, tenant_id, provider, status, scopes |
| AuditRun | One audit execution | id, brand_id, type, status, timestamps |
| AuditConfig | Immutable run config | id, audit_run_id, version, settings |
| CrawlRun | Crawl execution | id, audit_run_id, domain_id, status |
| Page | Discovered URL | id, domain_id, url |
| PageObservation | Dated page snapshot | id, crawl_run_id, page_id, metadata |
| Prompt | Reusable GEO prompt | id, brand_id, text, intent, locale |
| PromptRun | Prompt execution | id, audit_run_id, prompt_id, provider, model |
| AIResponse | Raw answer | id, prompt_run_id, response_text, citations |
| Evidence | Source observation | id, audit_run_id, source_type, payload_ref |
| Metric | Calculated value | id, audit_run_id, name, value, formula_version |
| Finding | Issue/opportunity | id, audit_run_id, dimension, severity, confidence |
| Recommendation | Proposed action | id, finding_id, action, effort, status |
| ScoreSnapshot | Versioned score | id, audit_run_id, score_type, methodology_version |
| AuditComparison | Two-run comparison | id, baseline_run_id, comparison_run_id |

### Evidence record

Every finding must link to one or more evidence records. Suggested fields:
- `tenant_id`, `brand_id`, `audit_run_id`
- `source_type`, `source_name`, `source_record_id`
- `observed_at`, `collected_at`
- `url` or `prompt_id`
- `raw_payload_location`, `normalised_payload`
- `data_quality_status`, `confidence`, `methodology_version`

Raw evidence should be immutable. New normalisation logic should create new derived records rather than silently overwriting original evidence.

## 8. Connector and API design

### Shared connector contract

```ts
interface DataConnector<TConfig, TResult> {
  provider: string;
  validate(config: TConfig): Promise<ConnectionStatus>;
  collect(input: CollectionInput): Promise<CollectionResult<TResult>>;
  healthCheck(): Promise<ConnectionHealth>;
}

type CollectionInput = {
  tenantId: string;
  brandId: string;
  auditRunId: string;
  dateRange?: { startDate: string; endDate: string };
  resourceIds?: string[];
};

type CollectionResult<T> = {
  records: T[];
  collectedAt: string;
  provider: string;
  warnings: string[];
  cursor?: string;
  completeness?: "complete" | "partial" | "unknown";
};
```

### Connector rules
- Provider-specific code stays inside connector modules.
- Normalise only after collection.
- Store provider request/response metadata.
- Support pagination and incremental extraction.
- Use rate limits, retries with backoff and idempotency.
- Distinguish expired authorisation from provider outage.
- Never log tokens or secrets.
- Expose freshness and collection completeness.
- Provide manual CSV/import where APIs are unavailable.

### OAuth and credential security
- Use OAuth 2.0 for user-authorised Google integrations.
- Request least-privilege scopes.
- Encrypt refresh/access tokens at rest using managed key infrastructure.
- Keep tokens out of logs and client-side bundles.
- Support disconnect, revoke and token deletion.
- Record who connected an account and when.
- Enforce per-tenant access controls and audit logs.
- Never ask users to paste passwords or secrets into chat or ordinary forms.

## 9. Orchestration and scheduling

### Audit lifecycle

```text
DRAFT -> QUEUED -> COLLECTING -> NORMALISING
      -> ANALYSING -> SCORING -> GENERATING_FINDINGS
      -> COMPLETED
```

Other terminal states: `PARTIAL`, `FAILED`, `CANCELLED`.

### Independent tasks
- Website crawl.
- GSC collection.
- GA4 collection.
- GBP collection.
- PageSpeed checks.
- AEO content analysis.
- GEO prompt execution.
- Competitor observations.
- Metric/score calculation.

Each task should be independently retryable. A failed connector must not erase successful results from other sources.

### Initial scheduling hypotheses
- Technical crawl: weekly or on-demand.
- GSC/GA4: weekly or monthly reporting, respecting provider freshness.
- GEO: weekly for a small prompt set; monthly for larger sets.
- Full baseline: on-demand.
- Competitor testing: same prompts and conditions as the brand.

Avoid excessive prompt frequency; it increases cost and noise.

### Change detection
Compare compatible audits for:
- New/resolved technical issues.
- Metadata changes.
- New/lost citations.
- Prompt-level mention/recommendation changes.
- Search clicks/impressions/CTR changes.
- Citation-source changes.

Mark comparisons incompatible when provider, prompt set, model or methodology differs materially.

## 10. Scoring and measurement

### Keep these outputs separate
1. **SEO Health:** deterministic, rule-based checks.
2. **AEO Readiness:** content structure and answer-quality assessment.
3. **GEO Visibility Metrics:** observed mention, recommendation, citation and share-of-voice measures.
4. **Data Coverage / Confidence:** completeness and reliability of the evidence.

Do not force GEO into one 0–100 score until repeatable evidence supports it.

### Proposed metric definitions

**Mention rate**

`responses mentioning brand / valid responses × 100`

**Recommendation rate**

`responses explicitly recommending brand / valid responses × 100`

**Owned-domain citation rate**

`responses citing brand's owned domain / valid responses × 100`

**Competitor share of voice**

`brand's counted mentions / all counted brand mentions in tracked set × 100`

Define how multiple mentions in one answer are counted before implementation.

**Brand accuracy rate**

`responses with correct brand facts / responses containing brand facts × 100`

### Score methodology requirements
Document included checks, weights, severity penalties, applicability, missing-data handling, confidence, normalisation, version and examples. Final weights must wait until Hinton and additional brand samples are reviewed.

### Coverage and confidence
Display:
- Pages crawled / discovered.
- Prompts executed / planned.
- Valid AI responses / attempted responses.
- Connected data sources.
- Date range and freshness.
- Missing permissions and unavailable metrics.
- GEO repeat-run count.

Confidence should reflect data completeness, source reliability, sample size and consistency—not an unexplained AI opinion.

## 11. Findings and recommendations

Each finding should contain:
- Title, explanation, category and dimension.
- Affected URL, prompt or source.
- Evidence references.
- Severity: Critical / High / Medium / Low.
- Confidence: High / Medium / Low.
- Business impact hypothesis.
- Recommended action.
- Effort and dependencies.
- Re-test method.
- Owner and status.

Proposed priority aid:

`Priority = Impact × Confidence × Relevance ÷ Effort`

Use bounded scales and validate the ranking with human reviewers. Severity and confidence are separate.

Human approval rules:
- Recommendations may be generated automatically.
- Content drafts may be proposed automatically.
- Production code/content changes require explicit approval.
- Prefer PRs, previews and rollback plans for code changes.
- Record accepted, rejected and completed recommendations.

## 12. Reporting requirements

### Executive overview
- Brand/domain and audit date.
- Comparison period.
- SEO Health and AEO Readiness.
- GEO mention/recommendation/citation rates.
- Data coverage and confidence.
- Top findings and actions.

### Evidence views
- Page-level technical findings.
- Search query and landing-page tables.
- Prompt-by-prompt AI responses.
- Citation-domain and URL tables.
- Competitor comparisons.
- Historical change charts.

### Chart rules
- Show units, date range, denominator and source.
- Never plot incompatible vendor scores on one axis.
- Use time-series charts only with multiple dated observations.
- Show sample size beside GEO rates.
- Label estimates versus direct observations.
- Allow drill-down from metric to source evidence.

## 13. Security, privacy and compliance

- Enforce tenant isolation at database and service layers.
- Encrypt data in transit and at rest.
- Use least-privilege scopes and managed secrets storage.
- Avoid unnecessary personal data from analytics and profiles.
- Define retention and deletion policies.
- Support integration disconnect and token revocation.
- Log administrative and sensitive access events.
- Respect provider terms, website terms, robots directives and rate limits.
- Never bypass authentication or technical controls.
- Do not expose one customer's data to another tenant.
- Separate customer data from model training unless explicit consent and policy allow it.
- Provide export and deletion workflows.

## 14. Reliability, cost and observability

### Reliability
- Idempotent jobs, exponential-backoff retries and dead-letter handling.
- Per-provider circuit breakers.
- Partial audit completion.
- Job timeouts and cancellation.
- Backfill where providers permit it.

### Cost controls
- Crawl budgets per brand/plan.
- Prompt budgets per audit/platform.
- Cache stable page observations where appropriate.
- Incremental API extraction.
- Model selection by task complexity.
- Third-party cost tracking and tenant usage metering.
- Confirmation before expensive large-scale audits.

### Observability
Track audit completion/duration, connector success, API quota, crawler error rate, GEO prompt cost, valid-response rate, freshness, recommendation acceptance and re-audit changes.

## 15. Suggested technology direction

This is a proposal, not a final commitment.

| Layer | Suggested direction | Rationale |
|---|---|---|
| Frontend | Next.js / React / TypeScript | Dashboard and familiar ecosystem |
| Backend | Node.js / TypeScript | Shared language and connector ecosystem |
| API | REST initially, typed contracts | Simple integration and orchestration |
| Database | PostgreSQL | Tenant, audit and evidence metadata |
| Queue | Redis-backed or managed job queue | Long-running jobs |
| Object storage | S3-compatible | Raw payloads, crawl artefacts and exports |
| Crawler | Node.js HTTP crawler; browser rendering when needed | Controlled collection |
| Validation | Zod / JSON Schema | Data contracts |
| Auth | Managed auth/OAuth | User and provider authorisation |
| Observability | Structured logs, metrics and tracing | Reliability and cost visibility |

Start with a modular monolith plus background workers. Split services only when scale or operational requirements justify it.

## 16. Phased implementation roadmap

### Phase 0 — Hinton discovery and manual baseline
- Inspect repository and live website.
- Inventory pages, services, domains and integrations.
- Define prompt set and competitor set.
- Collect authorised first-party data and exports.
- Record manual results where automation does not yet exist.
- Validate which checks matter.

### Phase 1 — First-party crawler and technical SEO
- Domain onboarding/verification.
- Sitemap and URL discovery.
- Fetch and parse pages.
- Technical checks and evidence capture.
- Findings and page-level report.
- Audit history.

**Exit criterion:** User can run a crawl and receive a repeatable technical report with evidence and affected URLs.

### Phase 2 — Google integrations
- GSC OAuth and property selection.
- GSC query/page performance.
- GA4 OAuth and property selection.
- Landing-page/acquisition reporting.
- GBP connector if eligible; manual import fallback.
- Freshness, permission and quota handling.

**Exit criterion:** Authorised first-party data is stored in a dated audit.

### Phase 3 — AEO analysis
- Question and intent library.
- Page-to-question mapping.
- Content structure and answer-quality checks.
- Evidence-linked findings.
- Human review of AI-assisted classifications.

### Phase 4 — GEO prompt testing
- Prompt library and grouping.
- Controlled execution through supported APIs/providers.
- Raw response and citation capture.
- Mention/recommendation/citation classification.
- Repeat runs and historical comparison.

### Phase 5 — Recommendation and reporting
- Prioritisation and confidence.
- Findings into work items.
- Report export and dashboard.
- Re-audit comparison.
- Recommendation status tracking.

### Phase 6 — SaaS hardening
- Multi-tenant roles/permissions.
- Plans, usage limits and billing.
- Customer onboarding.
- Integration management.
- Retention, deletion and support operations.

## 17. Hinton pilot checklist

### Access and properties
- [ ] Confirm exact Search Console property for `www.hintonstudios.com`.
- [ ] Confirm GA4 property and website data stream.
- [ ] Confirm Business Profile location and API eligibility, if applicable.
- [ ] Confirm repository branch and commit used for audit.
- [ ] Confirm production domain and important subdomains.
- [ ] Confirm permission to crawl production website.

### Baseline configuration
- [ ] Select date ranges.
- [ ] Record crawl limits and user agent.
- [ ] Set target geography: India; Bengaluru-focused prompts where relevant.
- [ ] Set language: English initially.
- [ ] Confirm Hinton services and target customers.
- [ ] Confirm competitors and rationale.
- [ ] Freeze a versioned prompt set before comparison.

### Collection and review
- [ ] Crawl sitemap and internal links.
- [ ] Capture metadata and structured data.
- [ ] Run technical and performance checks.
- [ ] Collect GSC data.
- [ ] Collect GA4 data.
- [ ] Collect GBP data where available.
- [ ] Complete AEO question/content mapping.
- [ ] Run GEO prompts on selected platforms.
- [ ] Preserve raw responses and cited URLs.
- [ ] Record unavailable sources and failures.
- [ ] Manually verify high-severity findings.
- [ ] Validate denominators and AI classifications.
- [ ] Separate direct observations from estimates.
- [ ] Approve baseline before optimisation.

## 18. Open decisions

1. Which AI platforms belong in the first GEO set?
2. How many repeated runs per prompt are needed for a stable rate?
3. Which third-party providers justify their cost?
4. First target customer: individual brands, agencies or both?
5. Which checks are free versus paid?
6. What are final scoring weights and confidence thresholds?
7. What retention period is appropriate for raw responses and analytics?
8. Which locales/languages follow the initial India/English pilot?

## 19. Architecture acceptance criteria

- [ ] Every source has an owner, access method and limitation.
- [ ] Every audit stores an immutable configuration snapshot.
- [ ] Raw evidence traces to source and timestamp.
- [ ] Connector failures do not erase successful results.
- [ ] Scoring is versioned and separate from collection.
- [ ] Findings link to evidence and affected URLs/prompts.
- [ ] Metrics expose units, denominators, date range and source.
- [ ] Historical audits can be compared without overwriting old runs.
- [ ] Credentials are securely stored and revocable.
- [ ] Tenant isolation is enforced.
- [ ] Production changes require human approval.
- [ ] Hinton's first technical audit can run without every future integration being built.

## 20. Final recommendation

Implement in this order:

1. Manually baseline Hinton using the access already granted.
2. Build the first-party crawler and technical SEO audit.
3. Add GSC and GA4 official API integrations.
4. Build AEO analysis around a validated question/content framework.
5. Build controlled GEO prompt testing with transparent sampling.
6. Add recommendations, reporting and scheduled re-audits.

**BrandRankPilot AI should own the meaning of its findings—not merely display numbers collected from other platforms.**

---

## Appendix A — Illustrative internal endpoint map

```text
POST   /api/brands
GET    /api/brands/:brandId
POST   /api/brands/:brandId/domains
POST   /api/brands/:brandId/integrations/:provider/connect
GET    /api/brands/:brandId/integrations
POST   /api/brands/:brandId/audits
GET    /api/audits/:auditRunId
GET    /api/audits/:auditRunId/status
GET    /api/audits/:auditRunId/findings
GET    /api/audits/:auditRunId/metrics
GET    /api/audits/:auditRunId/evidence
POST   /api/audits/:auditRunId/recommendations/:id/approve
POST   /api/audits/:auditRunId/recommendations/:id/reject
POST   /api/audits/:auditRunId/compare/:baselineAuditId
```

## Appendix B — Illustrative finding JSON

```json
{
  "id": "finding_example_001",
  "auditRunId": "audit_example_001",
  "category": "SEO",
  "dimension": "indexability",
  "title": "Important service page is marked noindex",
  "severity": "high",
  "confidence": "high",
  "affectedUrl": "https://www.example.com/service/",
  "evidenceIds": ["evidence_example_001"],
  "explanation": "The page contains a noindex directive.",
  "recommendedAction": "Verify the intended indexing policy and remove the directive only if the page should appear in search.",
  "effort": "low",
  "status": "needs_review",
  "methodologyVersion": "seo-v1"
}
```

*Illustrative example only; not an actual Hinton finding.*

**Document owner:** BrandRankPilot AI product discovery  
**Next activity:** Hinton baseline data collection and repository/live-site discovery.

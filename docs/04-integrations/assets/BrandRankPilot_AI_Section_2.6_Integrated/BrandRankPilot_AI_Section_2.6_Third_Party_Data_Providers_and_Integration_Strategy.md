# BrandRankPilot AI — Section 2.6: Third-party Data Providers and Integration Strategy

**Document status:** Complete — proposed architecture and evaluation baseline  
**Version:** 1.0  
**Scope:** Sections 2.6.1–2.6.7  
**Dependency:** Chunk 2 Sections 1 and 2.1–2.5; Section 2.5 remains frozen  
**Decision posture:** No commercial vendor or paid subscription is approved by this document.

---

## 1. Executive summary

BrandRankPilot AI should own the product's differentiating intelligence: audit definitions, evidence model, first-party website collection, controlled AI prompt testing, classification, scoring, recommendations, history and reporting. Third-party providers should be introduced only when they supply data that is materially difficult, expensive or legally/operationally impractical to reproduce.

The recommended approach is **API-first, provider-neutral and evidence-preserving**:

1. Use customer-authorised official data sources first (GSC, GA4, PSI/CrUX, eligible GBP and Bing Webmaster Tools).
2. Continue to own the website crawler, page extraction, technical observations and controlled GEO prompt execution.
3. Evaluate external SEO datasets for keyword/SERP/backlink coverage gaps.
4. Evaluate GEO monitoring vendors as an independent benchmark or supplementary observation source—not as a replacement for Section 2.4's controlled tests.
5. Defer broad local reputation, social listening and PR monitoring until a validated customer use case requires them.
6. Normalise all provider output into a common evidence contract while preserving raw payloads, vendor metric names, methodology and licensing constraints.

**Key recommendation:** Do not select a single all-in-one provider now. Keep adapters modular and run a small, time-boxed proof of value against a representative pilot dataset before any paid commitment.

## 2.6.1 Third-party provider landscape

### A. Provider categories

| Category | Example providers / sources | Typical data | What it can add to BrandRankPilot AI | Initial posture |
|---|---|---|---|---|
| SEO intelligence suites | Semrush, Ahrefs | Keyword metrics, domain/competitor research, backlink indexes, SERP/rank data, historical datasets | Competitive search intelligence beyond the customer's own GSC data and our own crawl | Evaluate P1 |
| SERP and search data APIs | DataForSEO and comparable SERP-data APIs | Localised SERPs, organic results, SERP features, Maps results, keyword datasets; some AI-search result datasets | Repeatable query/location/device-specific search observations at scale | Evaluate P1; pay-per-use pilot |
| GEO / AI visibility monitoring | Profound, Peec AI, OtterlyAI, Scrunch AI, Ahrefs Brand Radar, Semrush AI visibility products | Prompt tracking, brand presence, citations, share of voice, sentiment, answer captures, model/platform breakdowns | Independent benchmark, broader platform coverage, historical/vendor observations | Evaluate P1 after Section 2.4 baseline is running |
| Local SEO and listings | Google Business Profile APIs, BrightLocal, Semrush Local | Business location data, listing consistency, local rank tracking, review data | Multi-directory presence and local pack/grid monitoring | P1 for location-based brands; P2 otherwise |
| Reviews and reputation | Google Business Profile Reviews API; specialist review platforms | Ratings, review text, response status, review volume and themes | Trust/reputation evidence that can inform entity and brand accuracy | P2; consent and platform terms required |
| Search engine webmaster data | Bing Webmaster Tools API | Bing rank/traffic, crawl stats, link and keyword details | Search-engine coverage beyond Google | P1 after MVP stabilises |
| Site audit / technical intelligence | Semrush Site Audit, Ahrefs Site Audit and specialist crawlers | Vendor crawl issue reports, crawl history, benchmarking | Cross-checking our crawler or specialist diagnostics | Defer; significant overlap with Section 2.5 |
| Brand, media and social listening | Specialist monitoring providers | Public brand mentions, media coverage, social conversations | Wider reputation and entity footprint beyond owned website | P2 / future scope |

### B. What Sections 2.1–2.5 already cover

| Existing capability | Already covered internally / via official source | Remaining third-party gap |
|---|---|---|
| Search performance | GSC official API | Competitive keyword/SERP datasets; GSC does not provide competitors' private performance data |
| Website traffic and outcomes | GA4 official API | Competitor traffic estimates and broader market benchmarks; estimates must remain labelled as estimates |
| Performance | PSI Lighthouse + CrUX field data | Independent synthetic monitoring or specialised diagnostics only if a demonstrated gap exists |
| AI answer visibility | Controlled provider API tests across OpenAI, Gemini, Claude and Perplexity | Broader model/app coverage, independent vendor methodology and external benchmark observations |
| Website and content evidence | First-party crawler, extraction and change history | Specialist datasets only where they add coverage beyond our crawler |
| Citations | Capture from controlled AI responses and retrieve cited URLs | Additional answer-engine citation datasets and cross-vendor comparison |
| Competitor intelligence | Customer-selected and approved suggested competitors; own website crawl | Competitor keyword/backlink/SERP estimates unavailable from first-party analytics |
| Local presence | Not a full local SEO system in the frozen P0 set | GBP, listings, local rank grids and multi-platform review aggregation |

### C. Provider landscape interpretation

**SEO suites:** Semrush and Ahrefs expose programmatic datasets for keywords, domain analytics and backlinks. Their coverage, metrics, API access and usage economics differ. They are candidates for a controlled comparison, not interchangeable sources. Semrush documents SEO API data for keyword, domain and backlink analytics, while Ahrefs documents API endpoints spanning Site Explorer, Keywords Explorer, SERP, Rank Tracker, Site Audit and Brand Radar. (Official references: https://developer.semrush.com/api/v4/seo/overview/ and https://docs.ahrefs.com/en/api/docs/introduction.)

**SERP APIs:** DataForSEO offers programmatic SERP retrieval with location and search-engine options and pay-as-you-go billing. It may be useful for reproducible SERP observations, but query-level cost, coverage and redistribution rights must be checked before use. (https://dataforseo.com/apis/serp-api)

**GEO monitoring:** Profound documents reporting for visibility, share of voice, average position, citations, raw prompt answers and fact-checking. Scrunch documents query and response APIs, including full answers, citations and metadata. OtterlyAI documents API access to mentions, citations, prompt monitoring and share of voice. Peec AI documents API access and connections to GSC, GA4 and server logs. These are potentially useful external observation sources, but each vendor's prompt universe, model access, sampling, region handling and metric definitions need independent validation. (https://docs.tryprofound.com/mcp/capabilities/analytics-capabilities; https://scrunch.com/faqs/what-apis-does-scrunch-offer-and-how-do-they-work; https://help.otterly.ai/do-you-provide-an-api-for-otterlyai; https://peec.ai/ai-instructions)

**Local SEO:** Google Business Profile APIs provide eligible business owners access to location, performance and review functions, subject to access, verification and quota requirements. BrightLocal documents APIs for rankings, listing aggregation and review analysis. This is a later capability, not a dependency for the initial Hinton website-focused baseline. (https://developers.google.com/my-business/reference/performance/rest; https://developers.google.com/my-business/content/reviews-api; https://help.brightlocal.com/hc/en-us/articles/203649917-Does-BrightLocal-provide-APIs)

**Bing:** Bing Webmaster Tools exposes API data for rank/traffic, link and keyword details and crawl stats. Microsoft's documentation warns that legacy SOAP/POX APIs are scheduled for retirement on August 31, 2026; any implementation must target the current REST API. (https://learn.microsoft.com/en-us/bingwebmaster/)

### D. Initial gap and priority matrix

| Data gap | Why first-party collection is insufficient | Candidate source | Priority | MVP decision |
|---|---|---|---|---|
| Competitor keyword and organic visibility estimates | We cannot access competitors' GSC data | Semrush / Ahrefs | P1 | Evaluate with a small benchmark set |
| Backlink index and link history | Our crawler cannot reconstruct the global web link graph | Ahrefs / Semrush / DataForSEO | P1 | Evaluate one provider first; compare coverage and rights |
| Localised SERP observations | Our controlled AI tests do not replace search-engine SERP sampling | DataForSEO or equivalent | P1 | Pilot only for defined queries/locations |
| Independent AI visibility benchmark | Our API tests represent our controlled test harness, not consumer app experience | Profound / Peec / OtterlyAI / Scrunch / Brand Radar | P1 | Benchmark after our baseline exists |
| Bing-specific search performance | GSC covers Google, not Bing | Bing Webmaster Tools | P1 | Official integration candidate |
| Local listings and map-pack rank | Not part of frozen P0 source set | GBP APIs / BrightLocal / Semrush Local | P1 conditional | Enable only for local-intent brands |
| Multi-platform review data | GBP reviews alone are incomplete | BrightLocal / specialist providers | P2 | Defer |
| Social/media mentions | Outside initial owned-site and search scope | Specialist listening provider | P2 | Defer |
| Additional technical site audit | Large overlap with our crawler | Semrush / Ahrefs Site Audit | P2 | Use only as validation, not duplicate core audit |

## 2.6.2 SEO data providers

### A. Required external SEO datasets

1. **Keyword intelligence:** keyword ideas, search volume, keyword difficulty/competition, intent classification, country/language and historical demand.
2. **SERP intelligence:** organic result URLs, positions, result types/features, local pack/Maps results, device and location context, observation timestamp.
3. **Backlink intelligence:** referring domains, backlink URLs, anchor text, link attributes, first/last seen dates, lost/new links and historical trends.
4. **Competitor intelligence:** ranking keywords, top pages, keyword gaps, competing domains and estimated traffic.
5. **Rank tracking:** repeated position observations for a customer-approved query set, with search engine, locale, device and location fixed.

### B. Candidate comparison (capability-level; not a final vendor ranking)

| Provider | Strength to validate | API / integration evidence | Risks / questions |
|---|---|---|---|
| Semrush | Broad keyword, domain, backlink, competitor and local datasets | SEO API v4 documents keyword/domain/backlink reports; other API families cover projects and local data | API access depends on subscription/product; API units and commercial rights; confirm SaaS/white-label use |
| Ahrefs | Backlink index, organic keywords, SERP, rank tracker and Brand Radar | API v3 documentation lists Site Explorer, Keywords Explorer, SERP Overview, Rank Tracker, Site Audit and Brand Radar | API units, plan limits, row caps and redistribution rights; confirm third-party customer reporting permissions |
| DataForSEO | Flexible API-first SERP and backlink data with usage-based pricing | SERP API and Backlinks API documentation | Endpoint-by-endpoint cost; source coverage and freshness; ensure intended output/redistribution is permitted |

### C. Recommended selection approach

Do not integrate Semrush and Ahrefs simultaneously in MVP. Select a representative test set of approximately 20–30 domains (pilot brand plus approved competitors), 50–100 commercially relevant keywords and a small set of target countries/cities. For each candidate, compare:

- Coverage: how many known keywords, ranking URLs and referring domains are returned.
- Agreement: overlap and disagreement against GSC for the customer's own domain (GSC is ground truth for its own reported clicks/impressions/positions, not a universal SERP truth).
- Freshness: timestamp and update cadence.
- Historical depth: what is actually available by endpoint and plan.
- Granularity: country, city, device, search engine and URL/domain level.
- Cost: projected cost per brand per month at expected query and row volumes.
- Legal/commercial terms: derived data, caching, display, export, customer access and sublicensing.

**Decision:** build a provider-neutral SEO dataset adapter. Do not store a vendor's proprietary difficulty, authority or traffic score as if it were a BrandRankPilot AI score. Preserve it under a vendor-specific namespace and explain its source.

## 2.6.3 GEO and AI visibility providers

### A. Why consider an external GEO provider?

Section 2.4 already defines controlled prompt testing across OpenAI, Gemini, Claude and Perplexity. A third-party GEO provider is justified only if it adds one or more of the following:

- additional AI engines or consumer-facing surfaces not accessible through our current official APIs;
- repeatable longitudinal monitoring at a useful scale;
- independent benchmark data to compare our test harness;
- prompt discovery or search-demand estimates;
- broader citation/source tracking;
- evidence of AI crawler visits or agent traffic from CDN/server logs;
- a materially better cost/coverage trade-off than operating the same tests ourselves.

### B. Candidate capability matrix

| Provider | Documented capability to investigate | Possible role | Integration posture |
|---|---|---|---|
| Profound | Visibility, share of voice, average position, citations, prompt answers, sentiment and fact-check reports through documented MCP analytics | Benchmarking and richer answer/citation analysis | P1 evaluation; confirm API terms and raw data export scope |
| Peec AI | API and MCP access; GSC, GA4 and server-log connections | AI visibility and AI referral/traffic context | P1 evaluation; distinguish vendor observations from our prompt runs |
| OtterlyAI | API for brand mentions, domain citations, prompt monitoring and share of voice | Additional GEO monitoring and report ingestion | P1 evaluation; validate model/platform coverage and sampling |
| Scrunch AI | Query API and response API; responses include full answers, citations, sentiment, competitors and metadata; agent traffic API | Rich response-level evidence and AI traffic observation | P1 evaluation; validate collection method, API limits and retention rights |
| Ahrefs Brand Radar | Brand Radar endpoints and AI visibility-related reporting in API documentation | GEO benchmark combined with SEO datasets | Evaluate as part of Ahrefs test; avoid duplicate procurement |
| Semrush AI visibility / AIO | Enterprise API documentation includes prompt-tracking data such as brand visibility, mentions, sentiment and citations | GEO benchmark combined with SEO/local datasets | Enterprise-only commercial evaluation; do not assume included in base SEO API |

### C. Vendor metric mapping policy

Map vendor metrics into a **vendor_observation** layer, not directly into our canonical score. Store:

- vendor and product name;
- endpoint, report and API version;
- vendor account/project/category identifiers;
- prompt/query and locale/region if available;
- AI engine/model/platform as vendor reports it;
- observation window and collection timestamp;
- raw answer or citation payload where contractually available;
- vendor metric name, value, unit, denominator and definition;
- vendor methodology/version and known limitations;
- whether data is observed, estimated, model-classified or aggregated.

Only create cross-vendor comparisons after mapping definitions and denominators. For example, a vendor's visibility score cannot be assumed equivalent to our mention rate or share of voice. A missing prompt, engine or answer must not be interpreted as a negative brand result.

### D. GEO vendor proof-of-value protocol

Run the same pilot brand, approved competitor set, prompt themes, locale and date window through BrandRankPilot AI and each shortlisted vendor. Compare:

1. prompt coverage and ability to reproduce prompt sets;
2. engine/model coverage and how it is labelled;
3. raw answer availability and citation URL fidelity;
4. repeatability across runs;
5. mention, recommendation, citation and position definitions;
6. competitor extraction and false-positive rate;
7. geographic/language controls;
8. data export/API completeness and historical retention;
9. cost per brand/prompt/engine/month;
10. contract rights for storing, displaying and using data in customer reports.

**Decision:** retain Section 2.4's controlled API test harness as the primary owned GEO measurement system. Third-party GEO providers are supplementary benchmarks or optional paid data sources. Do not replace our prompt dataset or classification evidence with a vendor score.

## 2.6.4 Local SEO and reputation providers

### A. Scope

Local SEO applies when a brand has a physical location, service area or meaningful local-intent search demand. It is not automatically relevant to every website-only brand.

Potential data dimensions:
- GBP location profile and verification state;
- business name, address, phone, hours, categories and service area;
- GBP performance metrics and search keyword impressions where available;
- review count, rating, review text, response and update dates;
- directory/listing consistency and citation presence;
- local organic and Maps ranking observations by keyword, location grid and device.

### B. Source strategy

1. Prefer customer-authorised Google Business Profile APIs for the customer's own verified locations, subject to API eligibility, quotas and policy.
2. Consider BrightLocal or equivalent when multi-directory listing, local rank-grid or review aggregation is a demonstrated requirement.
3. Do not scrape Google Maps or review sites as a shortcut around official API terms or provider licensing.
4. Treat third-party directory/review coverage as a partial sample, not the complete public reputation universe.
5. Never automatically publish profile edits or review replies; require explicit customer approval and preserve an audit trail.

### C. Prioritisation

- **P1 conditional:** GBP location, performance and review ingestion for local businesses with verified profiles.
- **P1 evaluation:** local rank grid/listings provider only when local pack visibility is a paid product requirement.
- **P2:** broad review aggregation and reputation management across platforms.

## 2.6.5 Build vs Buy vs Integrate

| Capability | Decision | Rationale | Timing |
|---|---|---|---|
| Brand/tenant configuration and competitor approval | Build | Core workflow and product ownership | P0 |
| Website crawler, extraction and change detection | Build | Already designed/frozen in Section 2.5; differentiating evidence layer | P0 |
| Technical SEO/AEO/GEO audit definitions | Build | Core methodology and scoring IP | P0 |
| Controlled GEO prompt library and API test orchestration | Build | Required for reproducibility and platform-specific testing | P0 |
| Evidence storage, normalisation and provenance | Build | Required for trust, auditability and vendor independence | P0 |
| SEO keyword/backlink/SERP datasets | Buy/integrate selectively | Global indexes are expensive to recreate | P1 |
| Independent GEO monitoring | Integrate selectively | Useful benchmark and expanded platform coverage | P1 |
| Bing Webmaster Tools | Integrate official API | Direct customer-authorised search engine data | P1 |
| GBP data | Integrate official APIs | First-party source for eligible customer-owned locations | P1 conditional |
| Local listings and local rank grids | Buy/integrate | Specialist directory and location-grid coverage | P1 conditional |
| Reviews across multiple platforms | Buy/integrate selectively | Fragmented provider ecosystem and permissions | P2 |
| Social listening and PR monitoring | Defer / buy if required | Broad scope, high data/licensing complexity | P2 |
| Third-party site audit engine | Do not build dependency | Overlaps our crawler; use only for validation if needed | P2 |

### Build principles

- Build the **decision system**, not every underlying dataset.
- Buy data that depends on a large, continuously maintained external index (e.g., backlinks and broad SERP datasets).
- Integrate official APIs before paying a vendor for data that is already available directly to the customer.
- Avoid vendor lock-in through canonical internal schemas and adapters.
- Do not use provider-generated scores as the product's score without independent definitions and validation.

## 2.6.6 Provider evaluation framework

### A. Weighted scorecard

Score each provider from 1 (poor) to 5 (excellent). Record evidence and confidence for every score. Suggested weights are initial decision weights, not empirical truth.

| Criterion | Weight | What to verify |
|---|---:|---|
| Data coverage and relevance | 15% | Required engines, countries, languages, devices, domains, platforms and data fields |
| Accuracy and validation | 15% | Compare with customer-owned ground truth and manually reviewed samples |
| API and integration quality | 12% | Stable REST/API, docs, auth, pagination, webhooks, SDKs, versioning, sandbox |
| Cost and unit economics | 12% | Cost per brand/month, prompt, query, row, request and expected scale |
| Licensing and redistribution rights | 15% | Storage, caching, display, export, derived works, customer access and sublicensing |
| Freshness and history | 8% | Update cadence, timestamps, backfill and historical depth |
| Reliability and support | 8% | Uptime, rate limits, retries, SLA, incident communication and support |
| Raw evidence and provenance | 7% | Raw payloads, source metadata, methodology, model, citations and denominators |
| Incremental product value | 5% | Whether it fills a proven gap rather than duplicating existing capability |
| Exit and portability | 3% | Data export, termination, deletion, migration and dependency risk |
| **Total** | **100%** | |

### B. Hard gates (must pass before weighted scoring)

- Contract permits the intended SaaS use and customer-facing display.
- Data can be lawfully stored for the required period and deleted when required.
- API access and quotas are available for the intended commercial plan.
- Provider can identify source, observation date and metric definition.
- No prohibited scraping or circumvention is required.
- Security review accepts authentication, tenant handling and data-processing terms.
- Pricing can be modelled and capped; no uncontrolled per-query exposure.

A provider failing any hard gate is rejected or paused regardless of its weighted score.

### C. Commercial evaluation checklist

Before purchase, request written confirmation of:
- production API access and rate limits;
- permitted use in a multi-tenant SaaS product;
- customer-facing display and white-label rights;
- raw response retention and caching limits;
- derived metrics and model-training restrictions;
- redistribution, export and subprocessor terms;
- data residency and deletion commitments;
- overage pricing, minimum commitments and cancellation terms;
- SLA and support escalation;
- transition assistance and export at termination.

### D. Proof-of-value acceptance

A provider should be adopted only if it:
1. fills a documented gap in the current source inventory;
2. passes all hard gates;
3. reaches a proposed weighted score of at least 3.8/5;
4. demonstrates measurable quality or coverage uplift over the existing baseline;
5. has acceptable cost per active brand and predictable usage;
6. can be disabled without breaking core audit workflows.

The 3.8 threshold is a proposed governance rule and can be revised after the first procurement exercise.

## 2.6.7 Integration architecture and prioritisation

### A. Provider-neutral connector architecture

All external sources use a common connector lifecycle:

1. **Registry:** provider, product, connector version, supported capabilities, terms/retention metadata.
2. **Credential and consent:** tenant-scoped OAuth/API credentials or BrandRankPilot-managed service credentials; least privilege and encrypted storage.
3. **Scheduler and quota manager:** per-tenant budgets, rate limits, concurrency, backoff and request accounting.
4. **Connector adapter:** provider-specific request/response handling, pagination and version translation.
5. **Raw evidence vault:** immutable or versioned raw payload, response headers/IDs where permitted, collection timestamps and source references.
6. **Normalisation:** map fields into canonical entities while retaining vendor-native fields and definitions.
7. **Quality and reconciliation:** schema validation, completeness, freshness, duplicate detection, anomalous values and source status.
8. **Evidence and audit layer:** expose data to audit modules with provenance and confidence; no hidden vendor-score blending.
9. **Observability:** request logs, latency, failures, quota, cost attribution and connector health.

### B. Canonical integration contract

Every imported observation should carry at least:

| Field | Purpose |
|---|---|
| `tenant_id`, `brand_id` | Enforce tenant and brand ownership |
| `provider_id`, `product_id`, `connector_version` | Identify external source and adapter |
| `source_record_id` | Provider record or request identifier where available |
| `observation_type` | Keyword, SERP result, backlink, AI answer, citation, review, listing, etc. |
| `observed_at`, `collected_at` | Separate provider observation time from ingestion time |
| `period_start`, `period_end` | Reporting window for aggregate data |
| `locale`, `country`, `region`, `city`, `language`, `device` | Preserve applicable context; nullable when not supplied |
| `entity_ref` | Brand, competitor, domain, URL, keyword, location or prompt reference |
| `metric_name`, `metric_value`, `metric_unit`, `denominator` | Preserve exact metric semantics |
| `vendor_methodology`, `model_or_engine` | Explain how observation was produced |
| `raw_payload_ref` | Link to retained raw evidence, subject to licensing |
| `quality_status`, `completeness`, `warnings` | Communicate gaps and validation outcome |
| `license_policy_ref`, `retention_until` | Enforce contract restrictions and deletion |

Do not force every provider into one overly generic numeric table. Use typed observation payloads or domain-specific tables behind a shared envelope.

### C. Multi-tenant security and governance

- Credentials are tenant-scoped unless BrandRankPilot-managed credentials are explicitly used under the commercial model.
- Encrypt credentials at rest; never expose keys to browser clients or logs.
- Apply tenant and brand scope to every connector job, raw payload, normalised record and report query.
- Record consent grant, scopes, account/property identifiers, grant time, revocation time and last successful sync.
- Support credential revocation and data deletion workflows.
- Separate customer-authorised sources from platform-managed vendor accounts.
- Apply per-tenant usage budgets and global circuit breakers.
- Prevent one tenant's provider account, quotas, raw evidence or competitor set from leaking to another tenant.
- Do not let third-party response text or crawled content act as executable instructions; treat it as untrusted evidence.

### D. Failure handling

- A failed connector must not fail the entire audit.
- Mark source state as `success`, `partial`, `stale`, `failed`, `not_configured`, `not_authorized` or `quota_exceeded`.
- Missing data is unknown, not zero.
- Retry transient errors with bounded exponential backoff; do not retry permanent authorization or policy failures indefinitely.
- Preserve the last successful observation and label it stale rather than silently overwriting it.
- Record provider outages and partial coverage in the audit report.
- Deduplicate idempotently using provider IDs or deterministic source keys.

### E. Rollout plan

| Phase | Work | Exit criteria |
|---|---|---|
| Phase 0 — Baseline (P0) | Complete Section 2.1–2.5 source pipelines and common evidence contract | Reliable first-party and official-source audit baseline |
| Phase 1 — Official expansion (P1) | Add Bing Webmaster Tools REST API; evaluate GBP APIs for eligible local brands | Working OAuth/consent, tenant isolation, data quality and clear use case |
| Phase 2 — SEO data pilot (P1) | Compare Semrush, Ahrefs and/or DataForSEO on fixed pilot dataset | Provider scorecard, cost model, rights review and measurable data uplift |
| Phase 3 — GEO benchmark (P1) | Compare two GEO vendors against Section 2.4 controlled test harness | Prompt/engine/locale parity analysis and vendor metric mapping |
| Phase 4 — Local/reputation (P1/P2) | Add listings, local grid and multi-platform reviews if customer demand supports it | Local use case, API/contract clearance and measurable customer value |
| Phase 5 — Broader intelligence (P2) | Consider social listening, PR/media and specialist datasets | Paid demand and approved data governance model |

### F. Recommended initial shortlist (for evaluation only)

1. **SEO/backlinks:** compare Ahrefs and Semrush; include DataForSEO if a flexible pay-per-use SERP/backlink option is needed.
2. **GEO:** shortlist Profound and one of Scrunch, Peec or OtterlyAI for a focused benchmark; choose based on raw answer/citation access, platform coverage, repeatability and cost—not marketing claims.
3. **Local:** start with official GBP APIs; test BrightLocal only if local rank grids/listing aggregation are required.
4. **Search engine expansion:** Bing Webmaster Tools official REST API.

This is a research shortlist, not a purchase recommendation or an endorsement.

## 3. Decision register

| ID | Decision | Status |
|---|---|---|
| TP-01 | BrandRankPilot AI owns audit methodology, evidence model, scoring and recommendations | Proposed baseline |
| TP-02 | Third-party data is supplemental; it does not replace first-party or official customer-authorised data | Proposed baseline |
| TP-03 | Build provider-neutral adapters and preserve vendor-native metrics separately | Proposed baseline |
| TP-04 | Do not select an all-in-one vendor at this stage | Proposed baseline |
| TP-05 | Evaluate one SEO data provider first using a fixed benchmark dataset | Proposed baseline |
| TP-06 | GEO vendor data is a benchmark/supplement to Section 2.4 controlled testing | Proposed baseline |
| TP-07 | Use official Bing Webmaster Tools REST API for Bing expansion | P1 candidate |
| TP-08 | Use official GBP APIs for eligible customer-owned locations before buying local data | P1 conditional |
| TP-09 | Defer broad review aggregation, social listening and PR monitoring | P2 |
| TP-10 | Apply hard legal, security and commercial gates before weighted vendor scoring | Mandatory governance rule |
| TP-11 | Provider weighted score threshold of 3.8/5 is a proposed adoption gate | Proposed; validate after first pilot |
| TP-12 | Connector failure must not fail the complete audit; missing is not zero | Mandatory data-quality rule |

## 4. Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Vendor metric definitions differ | Misleading cross-vendor score comparisons | Preserve native definitions, denominator and methodology; normalise only after validation |
| Licensing prohibits SaaS redistribution | Contract breach and product rework | Hard legal gate before integration; written confirmation of intended use |
| API cost grows with prompts/rows | Unpredictable unit economics | Budgets, quotas, per-tenant attribution, sampling and circuit breakers |
| Vendor dependency / API changes | Connector outages and migration cost | Adapter boundary, versioned schemas, contract tests and provider exit plan |
| Data freshness differs | Incorrect historical comparison | Store observed and collected timestamps; expose freshness labels |
| GEO results are non-deterministic | False trend or competitor conclusions | Fixed prompts/configuration, repeated runs, sample sizes and confidence metadata |
| Customer data leakage across tenants | Critical security incident | Tenant-scoped credentials, row-level access controls, isolation tests and audit logs |
| Partial provider coverage | Misleading absence claims | Explicit completeness/status; missing never means zero |

## 5. Open implementation questions (not blockers to this design)

- Which SEO provider offers the best India/city/device coverage for the pilot's actual keyword set?
- Which GEO provider permits the required raw answer and citation retention and customer-facing reporting?
- What data retention windows are contractually permitted for each provider?
- Is local SEO a core paid tier for the target customer segments or an optional module?
- Should vendor usage be included in subscription tiers, charged as add-on usage, or passed through transparently?

These should be answered through pilot evidence and vendor contract review, not assumptions.

## 6. Sources and research notes

The following official vendor/developer materials were reviewed for capability discovery. Capabilities and commercial terms can change; revalidate documentation, API versions, plan access and licensing at implementation/procurement time.

- Semrush API v4 SEO overview: https://developer.semrush.com/api/v4/seo/overview/
- Semrush API available data: https://developer.semrush.com/api/v4/introduction/available-data/
- Semrush API overview and product families: https://developer.semrush.com/api/v3/introduction/semrush-api-overview/
- Ahrefs API introduction: https://docs.ahrefs.com/en/api/docs/introduction
- Ahrefs API v3 overview and plan limits: https://help.ahrefs.com/en/articles/6559232-about-api-v3
- DataForSEO SERP API: https://dataforseo.com/apis/serp-api
- DataForSEO Backlinks API pricing: https://dataforseo.com/pricing/backlinks/backlinks
- Profound analytics and reporting: https://docs.tryprofound.com/mcp/capabilities/analytics-capabilities
- Profound integrations: https://www.tryprofound.com/integrations
- Peec AI integrations and data access: https://peec.ai/ai-instructions
- OtterlyAI API availability: https://help.otterly.ai/do-you-provide-an-api-for-otterlyai
- Scrunch APIs: https://scrunch.com/faqs/what-apis-does-scrunch-offer-and-how-do-they-work
- Google Business Profile Performance API: https://developers.google.com/my-business/reference/performance/rest
- Google Business Profile Reviews API: https://developers.google.com/my-business/content/reviews-api
- Google Business Profile location data: https://developers.google.com/my-business/content/location-data
- Bing Webmaster API: https://learn.microsoft.com/en-us/bingwebmaster/
- BrightLocal API overview: https://help.brightlocal.com/hc/en-us/articles/203649917-Does-BrightLocal-provide-APIs
- BrightLocal Search Ranking API: https://help.brightlocal.com/hc/en-us/articles/204373837-Is-there-an-API-for-the-Local-Rank-Tracker

---

**End of Section 2.6**

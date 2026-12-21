# Chunk 2 — Data Sources and Integrations

**Product:** BrandRankPilot AI  
**Specification version:** 1.0 (consolidated)  
**Status:** Consolidation of approved/frozen Sections 2.1–2.5 and completed Section 2.6 design. Vendor adoption decisions remain proposed until proof-of-value and procurement approval.

## Document purpose and reading guide

This specification consolidates the Chunk 2 source inventory and integration designs. The original section content is retained below, with a common inventory, cross-source principles, and a diagram index added. Section-specific decisions remain authoritative within their respective sections. Consolidation does not silently reopen frozen decisions.

## Chunk 2 — Source inventory (Section 1)

| ID | Data source | Collection method | Priority | Primary role |
|---|---|---|---|---|
| DS-01 | Customer and brand profile | Customer onboarding | P0 | Tenant, brand, domain, market, goals and configuration context |
| DS-02 | Website and domain data | BrandRankPilot AI first-party crawler | P0 | Page discovery, extraction, technical observations and change evidence |
| DS-03 | Google Search Console | Official Google API | P0 | Google Search impressions, clicks, CTR, aggregate position, queries and URL inspection |
| DS-04 | Google Analytics 4 | Official Google API | P0 | Customer-selected business outcomes, events, landing pages and acquisition context |
| DS-05 | PageSpeed Insights / CrUX | Official Google APIs | P0 | Lighthouse lab diagnostics and CrUX field performance |
| DS-06 | AI platform responses | Controlled official API testing | P0 | Repeatable AI answer, mention, recommendation and citation observations |
| DS-07 | Citation and external-source data | Response capture and controlled URL retrieval | P0 | Evidence behind AI citations and external-source representation |
| DS-08 | Competitor intelligence | Customer input plus system discovery | P0 | Approved competitor set and comparable market observations |

### Deferred and conditional sources

| Source | Priority | Initial posture |
|---|---|---|
| Google Business Profile | P1 conditional | Official API for eligible customer-owned locations |
| Bing Webmaster Tools | P1 | Official API integration after core P0 pipelines |
| SEO datasets (e.g., keyword, SERP, backlink indexes) | P1 evaluation | Evaluate vendors only after a proven data gap |
| Specialist GEO monitoring | P1 evaluation | Benchmark/supplement the owned controlled test harness |
| Reviews and reputation aggregation | P2 | Defer until local/reputation use cases justify it |
| Social media intelligence and broad PR monitoring | P2 | Defer due to scope, licensing and data complexity |

### Build, integrate and buy boundary

- **Build and own:** crawler, competitor workflow, prompt library and test orchestration, evidence model and storage, normalisation, audit definitions, classification, scoring, findings, recommendations, history and reporting.
- **Integrate official APIs:** GSC, GA4, PSI/CrUX, supported AI providers, and later eligible GBP/Bing sources.
- **Buy selectively later:** keyword/SERP datasets, backlink intelligence, specialist GEO benchmarks, local listings/review datasets where evidence shows incremental value.

## Cross-source architecture and data governance principles

1. **Tenant and brand isolation:** every connection, job, raw payload, normalised record and observation must be scoped to the correct tenant and brand.
2. **Source provenance:** retain provider/source, collection time, observation time, date range, geography/language, source property/project, raw payload reference and transformation version.
3. **Raw plus normalised evidence:** preserve source payloads where permitted; store normalised records separately. Do not destroy source semantics during mapping.
4. **Missing is not zero:** unavailable, unsupported, not configured, failed and genuinely zero are distinct states.
5. **Partial audits are valid:** source failures should not fail the entire audit. Mark coverage, completeness, warnings and freshness.
6. **No silent overwrites:** retain historical observations and collection versions; reconcile recent data where source systems revise it.
7. **Separate measurement types:** lab vs field, search vs analytics, API observations vs consumer-app observations, and vendor estimates vs direct observations must remain distinguishable.
8. **Version methodology:** version extraction, normalisation, classification and scoring logic. Historical results must remain explainable under the method used at the time.
9. **Do not blend incompatible scores:** vendor scores are stored as vendor observations and are not silently mapped into BrandRankPilot AI scores.
10. **Security by design:** encrypt credentials, keep secrets server-side, restrict access by tenant, log administrative actions and defend crawler/browser execution against SSRF and prompt injection.
11. **Respect provider terms:** API use, caching, retention, display, redistribution and derived-data rights must be verified before production use.
12. **Human approval for changes:** no automated production website/profile edits or review replies without explicit customer approval.

## Source-to-product capability map

| Product question / capability | Primary evidence | Supporting evidence | Important limitation |
|---|---|---|---|
| What pages exist and what do they contain? | First-party crawler | Sitemap, customer input | Crawl coverage is bounded by access, discovery and rendering rules |
| How does the site perform in Google Search? | GSC | SEO dataset (later) | GSC is not a complete query log or fixed rank tracker |
| Do visits produce business outcomes? | GA4 with customer-approved event mapping | Customer goals | Event configuration and attribution affect interpretation |
| Is the site fast for real users? | CrUX field data | PSI/Lighthouse lab diagnostics | Field data may be unavailable for low-traffic URLs/origins |
| How do AI platforms represent the brand? | Controlled official API prompt tests | Specialist GEO vendor benchmark | API results are not equivalent to consumer app experiences |
| What sources support AI answers? | Captured citations and controlled URL retrieval | GEO vendor citation exports | Citation presence does not prove factual support or influence |
| How does the brand compare with competitors? | Approved competitor set plus comparable tests | SEO/GEO datasets | Comparisons require matched prompts, locale, time and methodology |
| How is the brand represented locally? | GBP (when eligible) | Local listings/review providers | Not relevant to every brand; third-party coverage is partial |

## Priority and delivery interpretation

- **P0:** required foundation for the initial product and pilot audit.
- **P1:** conditional or selective enhancement after core pipelines work and a measurable gap is established.
- **P2:** deferred capability; do not introduce into MVP without a validated customer requirement.

Priorities are product sequencing decisions, not guarantees of provider access, API eligibility or commercial availability.

## Consolidated section index

- Section 2.1 — Google Search Console integration
- Section 2.2 — Google Analytics 4 integration
- Section 2.3 — PageSpeed Insights and CrUX
- Section 2.4 — AI platform integrations
- Section 2.5 — First-party data collection
- Section 2.6 — Third-party data providers and integration strategy

---



---

## Section 2.1 — Google Search Console integration

**Source status:** Original section content retained. Refer to its original approval/freeze status within the section.

Google Search Console (GSC) is a primary first-party source for measuring a connected website's performance in Google Search and inspecting Google's indexed view of selected URLs.

BrandRankPilot AI will integrate with GSC using Google OAuth 2.0 and read-only access. During onboarding, customers can discover and select either or both supported property types:

- **Domain property:** covers the domain and its subdomains across protocols.
- **URL-prefix property:** covers the specific URL prefix, including its protocol and any configured path.

The integration will collect Search Analytics data and use URL Inspection for targeted indexing diagnostics. It will retain raw source evidence, normalised records, collection metadata, property identity and data-quality state.

GSC is not a complete query log, a guaranteed ranking tracker, or an AI visibility source.

**Frozen decision:** Support both Domain and URL-prefix properties in the first release.

## 2. Role of GSC in the product

GSC supplies first-party evidence about how a website performs in Google Search. It helps answer:

- Which pages receive Google Search impressions and clicks?
- Which queries are associated with the website's visibility?
- How do CTR and average position vary?
- How do results differ by country, device or search type?
- What does Google's URL Inspection service report about selected URLs?

GSC is not a substitute for a crawler, analytics platform, performance testing service or controlled AI-platform testing.

### Core metrics

| Metric | Meaning | Product use |
|---|---|---|
| Clicks | Clicks from Google Search results to the property | Search traffic analysis |
| Impressions | Times the property appeared in Google Search results | Search visibility analysis |
| CTR | Clicks divided by impressions, as reported by GSC | Click-through diagnosis |
| Average position | Aggregate position metric reported by GSC | Directional position analysis |
| Query | Search query dimension returned by GSC | Search intent and content analysis |
| Page | Page dimension returned by GSC | Landing-page performance |
| Country | Country dimension | Geographic analysis |
| Device | Device dimension | Device segmentation |
| Search appearance | Supported result appearance dimension | Search-result appearance analysis |

Average position must not be interpreted as a fixed rank for every user or search. It is an aggregate metric whose value depends on the selected dimensions and aggregation.

## 3. Official API capabilities

### 3.1 Search Analytics API

**Endpoint**

```http
POST https://www.googleapis.com/webmasters/v3/sites/{siteUrl}/searchAnalytics/query
```

Purpose:
- Retrieve clicks, impressions, CTR and average position.
- Group data by supported dimensions.
- Apply filters and date ranges.
- Paginate through returned rows using `startRow`.

Supported dimensions include `date`, `page`, `query`, `country`, `device` and `searchAppearance`. Supported search types include web, image, video and news. Confirm exact supported values and combinations against current documentation during implementation.

Illustrative request:

```json
{
  "startDate": "2026-12-01",
  "endDate": "2026-12-14",
  "dimensions": ["date", "page"],
  "type": "web",
  "rowLimit": 25000,
  "startRow": 0
}
```

Illustrative response row:

```json
{
  "keys": ["2026-12-01", "https://example.com/services"],
  "clicks": 42,
  "impressions": 1200,
  "ctr": 0.035,
  "position": 8.4
}
```

The response is grouped according to the requested dimensions. These examples are illustrative.

### 3.2 URL Inspection API

**Endpoint**

```http
POST https://searchconsole.googleapis.com/v1/urlInspection/index:inspect
```

Purpose:
- Inspect Google's indexed information for a specific URL.
- Retrieve available indexing, crawling and coverage-related information.
- Support targeted diagnostics for important pages.

It is not a general-purpose live crawler and should not replace fetching the current page.

### 3.3 Sites API

**Endpoint**

```http
GET https://www.googleapis.com/webmasters/v3/sites
```

Purpose:
- Discover Search Console properties accessible to the authorised account.
- Return property identifiers and access-level information.
- Populate the property-selection step during onboarding.

### 3.4 Sitemap API

Useful endpoints:

```http
GET https://www.googleapis.com/webmasters/v3/sites/{siteUrl}/sitemaps
GET https://www.googleapis.com/webmasters/v3/sites/{siteUrl}/sitemaps/{feedpath}
```

Purpose:
- Retrieve submitted sitemap information.
- Support sitemap-related diagnostics.
- Correlate sitemap observations with the crawler's URL inventory.

Sitemap API integration can follow the core Search Analytics and property-discovery flows if implementation capacity is constrained.

## 4. Authentication and authorisation

### 4.1 Recommended authentication

Use Google OAuth 2.0 with the read-only Search Console scope:

```text
https://www.googleapis.com/auth/webmasters.readonly
```

The user must authorise the Google account that can access the relevant Search Console property.

### 4.2 Connection flow

1. User selects **Connect Google Search Console**.
2. BrandRankPilot AI redirects the user to Google's OAuth consent flow.
3. User authorises the read-only scope.
4. The backend securely handles the OAuth callback.
5. The backend stores the refresh token securely, where one is issued and offline access is required.
6. BrandRankPilot AI calls the Sites API to list accessible properties.
7. The user selects one or more properties.
8. The backend validates access and records the selected property metadata.
9. The integration is marked connected only after validation succeeds.

### 4.3 Security requirements

- Never request or store a Google account password.
- Do not expose access or refresh tokens to the browser.
- Encrypt refresh tokens at rest using an appropriate managed key or encryption service.
- Keep tokens out of application logs.
- Apply tenant-level authorisation to every integration and collected record.
- Support disconnect and token-revocation handling.
- Request only the scopes required for the feature.
- Record connection status, granted scope, token health and last successful collection.
- Do not treat OAuth success alone as proof that the desired property is accessible.

## 5. Property support and onboarding

### 5.1 Approved property decision

**The first release must support both Domain and URL-prefix properties.**

| Property type | Coverage | Product handling |
|---|---|---|
| Domain | Domain, subdomains and protocols under the verified domain | Preserve exact Domain property identifier |
| URL-prefix | Exact protocol and URL prefix/path | Preserve exact URL-prefix property identifier |

### 5.2 Onboarding behaviour

- Retrieve accessible properties through the Sites API.
- Display property identifier and property type.
- Allow selection of either type, or both.
- Allow multiple relevant properties where needed.
- Validate selected properties before completing setup.
- Store the exact identifier returned by Google rather than reconstructing it.
- Make selected properties visible in integration settings.

### 5.3 Overlapping property handling

A Domain property and one or more URL-prefix properties may cover overlapping URLs. BrandRankPilot AI must not silently add overlapping results together.

- Keep the source property on every collected record.
- Define a canonical brand/domain reporting scope.
- Detect potentially overlapping property coverage.
- Prefer a designated reporting property for consolidated views, or explicitly deduplicate at the appropriate grain.
- Preserve per-property views for troubleshooting and auditability.
- Do not sum overlapping totals unless the aggregation logic proves that records are non-overlapping.

## 6. Collection strategy

### 6.1 Initial synchronisation

1. Discover properties.
2. Confirm selected property or properties.
3. Run an initial Search Analytics collection over a configurable historical window.
4. Collect separate datasets for date, page, query, country and device analysis.
5. Collect combined dimensions only for targeted diagnostics.
6. Inspect selected high-priority URLs using URL Inspection.
7. Store raw payloads and normalised records.
8. Record completeness, warnings, pagination and collection status.

The initial historical window should be configurable. Do not promise that every dimension will be available at the same level of historical completeness.

### 6.2 Recurring synchronisation

Recommended initial cadence:
- Schedule Search Analytics collection daily.
- Re-fetch a configurable recent period to account for reporting delay and revisions.
- Run URL Inspection on demand and for selected priority URLs.
- Reconcile collection gaps and retry transient failures.
- Track last successful collection per property and data type.

Recent GSC dates can be incomplete or unavailable. Distinguish provisional recent observations from older observations.

### 6.3 Query design

Avoid one oversized query combining every dimension. Different dimension combinations can produce different row counts and levels of detail.

| Job | Dimensions | Purpose |
|---|---|---|
| Overall trend | date | Daily performance trend |
| Page performance | page | Page-level visibility and clicks |
| Query performance | query | Search intent and query coverage |
| Geographic | country | Country segmentation |
| Device | device | Device segmentation |
| Page-query drilldown | page, query | Targeted content diagnosis |
| Search appearance | searchAppearance | Supported appearance analysis |

Use pagination where applicable and persist request parameters with the response.

## 7. Quotas, limits and reliability

Check current Google API quota documentation and project-specific quota configuration before launch. Limits can vary by API, quota category and Google project configuration.

Engineering safeguards:
- Use bounded concurrency.
- Implement exponential backoff with jitter for transient errors and rate limits.
- Respect retryable versus non-retryable response codes.
- Avoid repeated full-history queries.
- Cache property discovery results for a reasonable period.
- Prioritise URL Inspection for important pages.
- Track API usage by tenant, property and collection job.
- Provide controlled retries for failed jobs.
- Keep failed-job records for operational review.

Do not hard-code quota assumptions without checking current documentation and the Google Cloud project's effective quotas.

## 8. Data limitations and product safeguards

| GSC limitation | Required product behaviour |
|---|---|
| Search Analytics may omit some query rows | Label query coverage as incomplete where appropriate |
| API returns bounded result sets | Use pagination and record extraction limits |
| Recent dates may be delayed or incomplete | Track provisional and mature observations |
| Average position is aggregated | Do not present it as a guaranteed fixed rank |
| GSC is not a complete query-event log | Do not describe it as a complete record of all searches |
| URL Inspection has usage limits | Inspect priority URLs rather than every URL on every run |
| Missing row is not necessarily zero | Preserve unavailable/missing separately from numeric zero |
| Data is specific to Google Search | Do not use it as evidence of Bing or AI-platform visibility |

Every report should make the selected property, date range, search type, dimensions and known limitations clear.

## 9. Proposed internal data model

### 9.1 Normalised performance record

```ts
type GscSearchType = "web" | "image" | "video" | "news";

interface GscPerformanceRecord {
  tenantId: string;
  brandId: string;
  integrationId: string;

  propertyId: string;
  propertyUrl: string;
  propertyType: "domain" | "url_prefix";

  date: string;
  page?: string;
  query?: string;
  country?: string;
  device?: string;
  searchAppearance?: string;

  searchType: GscSearchType;

  clicks: number | null;
  impressions: number | null;
  ctr: number | null;
  averagePosition: number | null;

  collectionRunId: string;
  collectedAt: Date;
  dataState: "provisional" | "mature";
}
```

The physical database may use separate tables or a flexible dimension representation for different query grains. Avoid a wide table if it creates ambiguous uniqueness or aggregation rules.

### 9.2 Collection metadata

```ts
interface GscCollectionRun {
  id: string;
  tenantId: string;
  brandId: string;
  integrationId: string;
  propertyId: string;

  dataset: "search_analytics" | "url_inspection" | "sitemaps";

  requestedStartDate?: string;
  requestedEndDate?: string;
  dimensions?: string[];
  searchType?: string;

  status: "queued" | "running" | "succeeded" | "partial" | "failed";

  rowsReceived?: number;
  pagesFetched?: number;
  warnings: string[];

  startedAt?: Date;
  completedAt?: Date;
}
```

### 9.3 Raw evidence

Keep raw response payloads separate from normalised records. Each payload should be linked to:
- Tenant, brand and integration.
- Property identifier.
- Collection run.
- Endpoint and request parameters.
- Collection timestamp.
- API response status.
- Data date range, where relevant.
- Parser/normalisation version.

This preserves traceability and allows future reprocessing if the internal schema changes.

## 10. How GSC feeds the SEO audit engine

| Potential finding | Evidence | Additional validation |
|---|---|---|
| High impressions but low CTR | Page/query impressions and CTR | Review title, snippet, intent and SERP context |
| Declining organic clicks | Historical clicks | Check seasonality, tracking and search changes |
| Pages with low visibility | Page-level impressions | Inspect crawlability, indexability and content relevance |
| Geographic opportunity | Country breakdown | Check service coverage and location relevance |
| Device performance gap | Device breakdown | Compare page UX and performance evidence |
| Possible indexing problem | URL Inspection | Cross-check crawler, robots, canonical and sitemap evidence |
| Query/content mismatch | Query and page dimensions | Review actual page content and search intent |

A GSC metric should not automatically become a finding. The audit engine should combine evidence, explain diagnostic reasoning and expose confidence.

Example:
- Observation: A page has many impressions and a low CTR relative to an appropriate comparison group.
- Diagnosis hypothesis: Search snippet or intent alignment may be weak.
- Additional evidence: Title, meta description, page content, query intent and SERP context.
- Recommendation: Propose a title or content change only after supporting evidence is reviewed.

## 11. Connector implementation outline

```ts
interface GscConnector {
  provider: "google_search_console";

  validateConnection(integrationId: string): Promise<ConnectionStatus>;

  listProperties(integrationId: string): Promise<GscProperty[]>;

  collectSearchAnalytics(
    input: GscSearchAnalyticsInput
  ): Promise<CollectionResult<GscPerformanceRecord>>;

  inspectUrl(
    input: GscUrlInspectionInput
  ): Promise<CollectionResult<GscUrlInspectionRecord>>;

  listSitemaps(
    input: GscPropertyInput
  ): Promise<CollectionResult<GscSitemapRecord>>;
}
```

The connector owns authentication, API communication, pagination, retries, parsing and collection metadata. It does not calculate product-level SEO scores or write recommendations.

## 12. Implementation sequence

| Step | Deliverable | Acceptance condition |
|---|---|---|
| 1 | OAuth connection | User can authorise read-only access |
| 2 | Property discovery | Accessible properties are listed |
| 3 | Property selection | Both Domain and URL-prefix properties are selectable |
| 4 | Connection validation | Selected property access is verified |
| 5 | Search Analytics | Date and page-level collection works |
| 6 | Query and segmentation | Query, country and device datasets can be collected |
| 7 | Pagination and resilience | Large result sets and transient failures are handled |
| 8 | URL Inspection | Selected URLs can be inspected |
| 9 | Evidence persistence | Raw and normalised records are traceable |
| 10 | Audit integration | Findings reference GSC evidence and limitations |

## 13. Security, privacy and multi-tenancy

- All integration records must be tenant-scoped.
- Enforce tenant ownership in service and database queries.
- Encrypt credentials at rest.
- Use least-privilege OAuth scopes.
- Keep OAuth credentials out of logs and client-side bundles.
- Record user-authorised property selections.
- Support disconnection and credential revocation.
- Apply retention policies to raw payloads and derived data.
- Prevent one tenant from accessing another tenant's GSC data.
- Keep audit evidence attributable to the connected integration and property.

## 14. Frozen decisions

| ID | Decision | Status |
|---|---|---|
| GSC-01 | Use Google OAuth 2.0 | Approved |
| GSC-02 | Use read-only Search Console scope | Approved |
| GSC-03 | Support Domain properties | Approved |
| GSC-04 | Support URL-prefix properties | Approved |
| GSC-05 | Allow selection of either or both property types | Approved |
| GSC-06 | Use Search Analytics for search performance | Approved |
| GSC-07 | Use URL Inspection for targeted indexing checks | Approved |
| GSC-08 | Preserve exact Google property identifiers | Approved |
| GSC-09 | Preserve raw payloads and normalised records | Approved |
| GSC-10 | Collect daily and reconcile recent dates | Approved |
| GSC-11 | Keep GSC data distinct from AI visibility metrics | Approved |
| GSC-12 | Do not silently aggregate overlapping properties | Approved |

## 15. Open implementation details

These are implementation choices, not blockers to the frozen integration design:

1. Final historical backfill window.
2. Exact daily refresh and reconciliation window.
3. URL Inspection prioritisation rules and per-project quota budget.
4. Whether sitemap endpoints are included in the first connector release or the next increment.
5. Final physical database design for dimension-specific Search Analytics grains.
6. Token encryption and secret-management provider.
7. Operational alert thresholds for failed or delayed collection.

## 16. Acceptance criteria

The GSC integration is ready for pilot use when:
- A customer can connect a Google account using read-only OAuth.
- Accessible properties can be discovered.
- Both Domain and URL-prefix properties can be selected.
- Property access is validated before connection completion.
- Search Analytics data can be collected with pagination and retry handling.
- URL Inspection works for selected priority URLs.
- Raw payloads and normalised records can be traced to the source property and collection run.
- Missing, delayed, partial and zero-valued data are distinguishable.
- Overlapping property data is not silently double-counted.
- GSC evidence can be used by the SEO audit engine without being misrepresented as complete search or AI visibility data.

## 17. Official documentation references

Use Google's current documentation as the implementation authority. Confirm current API versions, request fields, quota policies and OAuth requirements during development.

1. Search Analytics: https://developers.google.com/webmaster-tools/v1/searchanalytics/query
2. Search Analytics API overview: https://developers.google.com/webmaster-tools/v1/how-tos/search_analytics
3. URL Inspection API: https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect
4. Sites API: https://developers.google.com/webmaster-tools/v1/sites/list
5. Sitemaps API: https://developers.google.com/webmaster-tools/v1/sitemaps/list
6. Search Console API limits: https://developers.google.com/webmaster-tools/limits
7. OAuth 2.0 scopes: https://developers.google.com/identity/protocols/oauth2/scopes
8. Search Console property types: https://support.google.com/webmasters/answer/34592

---

**Final status:** Section 2.1 — Google Search Console integration, Version 1.0, approved and frozen.  
**Next section:** Chunk 2 — Section 2.2: Google Analytics 4 integration.


---

## Section 2.2 — Google Analytics 4 integration

**Source status:** Original section content retained. Refer to its original approval/freeze status within the section.

---

## 1. Executive summary

Google Analytics 4 (GA4) provides evidence about what visitors do after arriving on a website. Google Search Console (GSC) helps explain how a website performs in Google Search; GA4 helps explain what happens after visitors arrive.

BrandRankPilot AI will connect to GA4 using Google OAuth 2.0 with read-only access. The Google Analytics Admin API will be used to discover accessible accounts and properties, and the Google Analytics Data API will be used to retrieve reporting data.

The initial reporting scope includes:
- Website overview and traffic trends.
- Landing-page performance.
- Traffic acquisition and organic traffic.
- Geography and device breakdowns.
- Event activity.
- Customer-selected key events representing meaningful business outcomes.

**Approved conversion-tracking decision:** BrandRankPilot AI will retrieve the key events configured in the customer's GA4 property, then let the customer identify which events represent meaningful business outcomes. The product will not automatically assume that every GA4 key event is a lead or conversion.

GA4 data will remain distinct from GSC data. The audit and diagnosis layer may combine evidence from both sources, but it must preserve their different definitions and limitations.

## 2. Role of GA4 in BrandRankPilot AI

GA4 supplies evidence about visitor behaviour after people arrive on a website. It helps answer:
- How many users and sessions does the website receive?
- Which landing pages attract visitors?
- Which channels and sources bring traffic?
- How engaged are visitors?
- Which events are recorded?
- Which customer-defined business outcomes are being measured?

Example:
- A page receives 5,000 Google Search impressions but only 50 clicks.
- Visitors arrive on the page, but few engage.
- Another service page receives fewer visitors but generates more enquiries.

These are different situations and should lead to different investigations.

GA4 reports event-based website and app data. The Data API accesses reporting data from GA4 properties; it is not an API for legacy Universal Analytics properties.

### 2.1 Core metrics

| Metric | Meaning | Product use |
|---|---|---|
| Active users | Users considered active by GA4 | Audience analysis |
| Total users | Users who interacted with the website | Traffic analysis |
| Sessions | Sessions initiated | Visit volume |
| Engaged sessions | Sessions meeting GA4 engagement criteria | Engagement analysis |
| Engagement rate | Engaged sessions divided by sessions | Engagement quality |
| Views | Page and screen views | Page consumption |
| Event count | Number of recorded events | Interaction analysis |
| Key events | Events configured as important by the customer | Conversion analysis |
| Session key event rate | Percentage of sessions with a key event | Conversion effectiveness |

Key events depend on the customer's GA4 configuration. BrandRankPilot AI must not assume that every website has correctly configured enquiry, lead or purchase events.

## 3. Official API architecture

GA4 integration uses two principal APIs.

### 3.1 Google Analytics Admin API

**Example endpoint**

```http
GET https://analyticsadmin.googleapis.com/v1beta/accountSummaries
```

Purpose:
- Discover Analytics accounts and properties accessible to the authorised Google account.
- Return property identifiers and account/property relationships.
- Populate the property-selection step during onboarding.

### 3.2 Google Analytics Data API

**Example endpoint**

```http
POST https://analyticsdata.googleapis.com/v1beta/properties/{propertyId}:runReport
```

Purpose:
- Retrieve website performance and visitor-behaviour metrics.
- Query selected dimensions and metrics.
- Apply date ranges, filters and ordering.
- Support pagination and reporting metadata.

### 3.3 Additional Data API methods

| Method | Purpose | Initial priority |
|---|---|---|
| `runReport` | Standard reports | P0 |
| `batchRunReports` | Execute multiple reports together | P1 |
| `runRealtimeReport` | Recent activity monitoring | P2 |
| `getMetadata` | Discover available dimensions and metrics | P1 |
| `checkCompatibility` | Validate dimension/metric combinations | P1 |

Recommended approach: implement `runReport` first. Introduce batch reporting after the collection jobs are stable. Use metadata and compatibility checks to make report definitions safer and easier to maintain.

### 3.4 API architecture diagram

```mermaid
flowchart TD
    A["BrandRankPilot AI"] --> B["Google OAuth 2.0"]
    B --> C["Google Analytics Admin API"]
    C --> D["Discover accessible accounts and GA4 properties"]
    D --> E["Customer selects GA4 property"]
    E --> F["Google Analytics Data API"]
    F --> G["Report collection jobs"]
    G --> H["Raw response storage"]
    G --> I["Normalisation and quality checks"]
    H --> J["Evidence store"]
    I --> J
    J --> K["SEO and website performance audit"]
```

## 4. Authentication and permissions

### 4.1 Recommended authentication

Use Google OAuth 2.0 with the read-only Analytics scope:

```text
https://www.googleapis.com/auth/analytics.readonly
```

This scope allows BrandRankPilot AI to see and download Analytics data. Edit or user-management permissions are not required for the initial integration.

### 4.2 Connection flow

```mermaid
flowchart TD
    A["Connect Google Analytics"] --> B["Google OAuth consent"]
    B --> C["Read-only permission granted"]
    C --> D["Admin API: discover accounts"]
    D --> E["List accessible GA4 properties"]
    E --> F["Customer selects property"]
    F --> G["Validate property access"]
    G --> H["Run initial reports"]
    H --> I["Store raw and normalised data"]
    I --> J["SEO and website performance audit"]
```

Implementation sequence:
1. User selects **Connect Google Analytics**.
2. BrandRankPilot AI redirects the user to Google's OAuth consent flow.
3. User authorises the read-only scope.
4. The backend securely handles the OAuth callback.
5. The backend securely stores the refresh token, where one is issued and offline access is required.
6. BrandRankPilot AI calls the Admin API to discover accessible accounts and properties.
7. The user selects the GA4 property to connect.
8. The backend validates access by attempting an appropriate report or property check.
9. The integration is marked connected only after validation succeeds.

### 4.3 Security requirements

- OAuth tokens stay on the backend.
- Encrypt refresh tokens at rest using an appropriate managed key or encryption service.
- Never expose access tokens or refresh tokens to the browser.
- Never write credentials into application logs.
- Enforce tenant-level access to every integration and collected record.
- Support disconnect and credential-revocation handling.
- Request only the scopes required for the feature.
- Record connection status, granted scope, token health and last successful collection.
- Do not treat OAuth success alone as proof that the selected GA4 property is accessible.

## 5. Data collection design

Do not build one large report containing every metric and dimension. Use several purpose-specific reports.

### 5.1 Recommended report groups

| Report | Dimensions | Metrics | Purpose |
|---|---|---|---|
| Website overview | Date | Users, sessions, views | Traffic trend |
| Landing pages | Landing page | Sessions, users, engagement rate, key events | Page performance |
| Traffic acquisition | Session source/medium | Sessions, users, key events | Traffic source analysis |
| Organic search | Session source/medium | Sessions, engagement rate, key events | Organic traffic analysis |
| Geography | Country | Users, sessions, key events | Geographic performance |
| Devices | Device category | Sessions, engagement rate, key events | Device analysis |
| Event performance | Event name | Event count, total users | Interaction analysis |
| Key event performance | Event name, date | Key events | Conversion tracking |

The exact dimensions and metrics must be checked for compatibility before requesting a report. Google's `checkCompatibility` method can help validate combinations.

### 5.2 Example API request

```http
POST https://analyticsdata.googleapis.com/v1beta/properties/123456789:runReport
Authorization: Bearer {access_token}
Content-Type: application/json
```

Illustrative request body:

```json
{
  "dateRanges": [
    {
      "startDate": "2026-12-01",
      "endDate": "2026-12-14"
    }
  ],
  "dimensions": [
    { "name": "date" },
    { "name": "sessionDefaultChannelGroup" }
  ],
  "metrics": [
    { "name": "sessions" },
    { "name": "engagedSessions" },
    { "name": "keyEvents" }
  ],
  "limit": "10000",
  "offset": "0",
  "returnPropertyQuota": true
}
```

This is an illustrative request. Actual dimensions and metrics will be selected and validated for each report.

The Data API supports dimensions, metrics, filtering, sorting and pagination. Standard reports can retrieve additional rows using `limit` and `offset`.

### 5.3 Report collection strategy

Recommended separate jobs:
1. Daily overview report.
2. Landing-page report.
3. Acquisition and organic traffic report.
4. Event and key-event report.
5. Weekly geography report.
6. Weekly device report.

Persist the report definition, request parameters, date range, response metadata and collection status for each job.

## 6. Landing-page analysis

Landing-page analysis is one of the most valuable GA4 capabilities for BrandRankPilot AI.

For every important website page, the product should attempt to understand:
1. How many visitors arrived?
2. Which traffic sources brought them?
3. How engaged were those visitors?
4. Did they trigger any configured key events?
5. How does this compare with the page's search visibility?

Illustrative example:

| Landing page | Sessions | Engagement rate | Key events |
|---|---:|---:|---:|
| Homepage | 1,200 | 42% | 8 |
| AI filmmaking | 650 | 68% | 21 |
| Commercial films | 900 | 35% | 4 |

*Illustrative values only. These are not Hinton Studios' actual GA4 data.*

Possible diagnosis:
- The commercial films page attracts visitors but has relatively low engagement.
- The AI filmmaking page has fewer sessions but stronger engagement and key-event activity.
- Investigate content relevance, page experience and enquiry paths before proposing changes.

GA4 alone cannot establish that page content caused the observed outcome.

## 7. Collection frequency

Recommended initial schedule:

| Data | Collection frequency |
|---|---|
| Website overview | Daily |
| Landing pages | Daily |
| Traffic acquisition | Daily |
| Organic search | Daily |
| Geography and devices | Weekly |
| Event performance | Daily |
| Key events | Daily |
| Property configuration | On connection and periodically |

GA4 data can change while Google processes and aggregates events. Reporting freshness varies by report and property; some processing can take 24–48 hours. Reconcile recent periods instead of treating yesterday's data as final.

## 8. GA4 limitations and data-quality safeguards

| Limitation | BrandRankPilot AI handling |
|---|---|
| Customer may not have installed GA4 correctly | Validate property and available data |
| Tracking may be missing on some pages | Compare crawler page inventory with analytics coverage where possible |
| Consent settings can affect collected data | Record limitations; do not assume all visitors are tracked |
| Key events may not be configured | Show conversion tracking as unconfigured or unavailable |
| Data may be sampled | Inspect sampling metadata |
| Small datasets may be thresholded | Inspect thresholding metadata |
| High-cardinality dimensions may produce `(other)` rows | Inspect data-loss metadata |
| Unique-user metrics may be approximate | Label them as reported estimates |
| Reporting identity affects user counts | Record reporting context where available |
| Recent data can change | Reconcile recent periods |

Google documents sampling, thresholding, unique-count approximation, `(other)` row aggregation and reporting identity as factors that can affect API results.

**Critical product rule:** Missing GA4 events are not proof that users did not perform an action. Tracking may simply be incomplete.

### 8.1 Quality metadata to retain

Where exposed by the API response, capture:
- Sampling metadata.
- Data thresholding metadata.
- Data loss from `(other)` row aggregation.
- Property quota consumption.
- Report date range and dimensions.
- Warnings and response-level metadata.
- Reporting context where relevant.

Do not fabricate a quality flag when the API does not provide the corresponding evidence. Use `unknown` or `not_reported` where appropriate.

## 9. Proposed internal data model

GA4 data should be stored separately from GSC records because the two sources measure different things.

### 9.1 Normalised performance record

```ts
interface Ga4PerformanceRecord {
  tenantId: string;
  brandId: string;
  integrationId: string;

  propertyId: string;
  date: string;

  landingPage?: string;
  sessionSource?: string;
  sessionMedium?: string;
  country?: string;
  deviceCategory?: string;
  eventName?: string;

  activeUsers?: number | null;
  totalUsers?: number | null;
  sessions?: number | null;
  engagedSessions?: number | null;
  engagementRate?: number | null;
  screenPageViews?: number | null;
  eventCount?: number | null;
  keyEvents?: number | null;

  collectionRunId: string;
  collectedAt: Date;

  dataQuality: {
    sampled: boolean | "unknown";
    thresholded: boolean | "unknown";
    dataLossFromOtherRow: boolean | "unknown";
  };
}
```

The production schema should use report-specific grains or clearly defined dimension keys. Metrics from incompatible groupings must never be accidentally combined.

### 9.2 Collection metadata

```ts
interface Ga4CollectionRun {
  id: string;
  tenantId: string;
  brandId: string;
  integrationId: string;
  propertyId: string;

  reportType: string;
  startDate: string;
  endDate: string;

  dimensions: string[];
  metrics: string[];

  status:
    | "queued"
    | "running"
    | "succeeded"
    | "partial"
    | "failed";

  rowsReceived?: number;
  warnings: string[];

  startedAt?: Date;
  completedAt?: Date;
}
```

### 9.3 Raw evidence storage

Keep raw API responses, request parameters and response metadata separately. Link each raw payload to:
- Tenant, brand and integration.
- GA4 property identifier.
- Collection run.
- API method and request parameters.
- Collection timestamp.
- Response status.
- Report date range.
- Parser/normalisation version.

This supports auditability and reprocessing if the internal schema changes.

## 10. Customer-defined conversion tracking

### 10.1 Approved decision

BrandRankPilot AI will retrieve key events configured in the customer's GA4 property and let the customer identify which ones represent meaningful business outcomes.

The product must not automatically assume that every GA4 key event is a lead, sale or conversion.

### 10.2 Proposed onboarding workflow

```mermaid
flowchart TD
    A["Connect GA4 property"] --> B["Retrieve configured key events"]
    B --> C["Display available event names"]
    C --> D["Customer reviews event meanings"]
    D --> E["Customer selects business-outcome events"]
    E --> F["Save brand-level event mapping"]
    F --> G["Use approved events in reports and diagnosis"]
    G --> H["Allow customer to review or update mapping"]
```

### 10.3 Example event mapping

| GA4 event | Customer classification | Product treatment |
|---|---|---|
| `form_submit` | Lead conversion | Include in lead-related reporting |
| `purchase` | Business conversion | Include in purchase-related reporting |
| `page_view` | General activity | Do not treat as a business conversion by default |
| `click_phone` | Contact intent | Report as contact intent if customer approves |

These event names are illustrative, not assumptions about every customer's setup.

### 10.4 Proposed mapping model

```ts
type BusinessOutcomeType =
  | "lead"
  | "purchase"
  | "contact_intent"
  | "signup"
  | "other";

interface Ga4KeyEventMapping {
  id: string;

  tenantId: string;
  brandId: string;
  integrationId: string;
  propertyId: string;

  ga4EventName: string;
  isGa4KeyEvent: boolean;

  customerApproved: boolean;
  businessOutcomeType: BusinessOutcomeType;
  customerLabel?: string;

  createdAt: Date;
  updatedAt: Date;
}
```

Requirements:
- Preserve the original GA4 event name.
- Store the customer's business interpretation separately.
- Allow different mappings for different brands.
- Record who approved or changed a mapping and when.
- Use only customer-approved mappings in conversion-related findings.
- Distinguish an unconfigured event from a configured event with zero reported activity.
- Do not silently reinterpret events when GA4 configuration changes.

## 11. How GA4 and GSC work together

This is where BrandRankPilot AI can create more useful insights than a standalone analytics dashboard.

| GSC evidence | GA4 evidence | Combined diagnosis |
|---|---|---|
| High impressions, low CTR | Low sessions | Search snippet or intent alignment needs investigation |
| High clicks | Low engagement | Landing-page experience or content relevance needs investigation |
| High clicks | High engagement | Page appears to attract and engage organic visitors |
| Growing search clicks | Growing organic sessions | Consistent growth across both measurement systems |
| Good organic traffic | Few customer-approved key events | Investigate conversion journey and tracking configuration |
| Low search visibility | Good engagement among existing visitors | Potential opportunity to improve search discovery |

### 11.1 Example product workflow

```mermaid
flowchart TD
    A["GSC: Service page receives significant impressions but relatively few clicks"]
    B["GA4: Organic visitors who reach the page show strong engagement"]
    C["Combined finding: Search-result presentation may need investigation"]
    D["Review title, snippet, query intent and SERP context"]
    E["Create evidence-backed recommendation"]

    A --> C
    B --> C
    C --> D
    D --> E
```

This is a hypothesis, not a proven causal relationship. Preserve both underlying evidence records and the reasoning behind the finding.

## 12. Connector implementation outline

```ts
interface Ga4Connector {
  provider: "google_analytics_4";

  validateConnection(
    integrationId: string
  ): Promise<ConnectionStatus>;

  listAccountsAndProperties(
    integrationId: string
  ): Promise<Ga4Property[]>;

  getMetadata(
    propertyId: string
  ): Promise<Ga4Metadata>;

  checkCompatibility(
    input: Ga4CompatibilityInput
  ): Promise<Ga4CompatibilityResult>;

  runReport(
    input: Ga4ReportInput
  ): Promise<CollectionResult<Ga4ReportRecord>>;

  runBatchReports?(
    input: Ga4BatchReportInput
  ): Promise<CollectionResult<Ga4ReportRecord[]>>;
}
```

The connector owns authentication, API communication, report construction, pagination, retries, parsing and collection metadata. It does not calculate product-level SEO scores or write recommendations.

## 13. Implementation sequence

| Step | Deliverable | Acceptance condition |
|---|---|---|
| 1 | Google OAuth | Read-only connection works |
| 2 | Account/property discovery | Accessible GA4 properties listed |
| 3 | Property selection | Customer can select the intended GA4 property |
| 4 | Validation | Property access and report availability verified |
| 5 | Basic reports | Daily overview data collected |
| 6 | Landing-page reports | Page-level metrics available |
| 7 | Acquisition reports | Source/medium and organic traffic reports work |
| 8 | Event and key-event reports | Configured events can be reported |
| 9 | Quality metadata | Sampling, thresholding and aggregation warnings captured |
| 10 | Audit integration | GA4 and GSC evidence can be combined without mixing metrics |
| 11 | Event mapping | Customer can approve business-outcome mappings |

## 14. Security, privacy and multi-tenancy

- All integration and report records must be tenant-scoped.
- Enforce tenant ownership in service and database queries.
- Encrypt credentials at rest.
- Use least-privilege OAuth scopes.
- Keep OAuth credentials out of logs and client-side bundles.
- Record user-authorised property selections.
- Support disconnection and credential revocation.
- Apply retention policies to raw payloads and derived data.
- Prevent one tenant from accessing another tenant's GA4 data.
- Keep audit evidence attributable to the connected integration and property.
- Store customer event mappings with explicit brand and property ownership.

## 15. Frozen decisions

| ID | Decision | Status |
|---|---|---|
| GA4-01 | Use Google OAuth 2.0 | Approved |
| GA4-02 | Use `analytics.readonly` scope | Approved |
| GA4-03 | Use Admin API for account/property discovery | Approved |
| GA4-04 | Use Data API v1beta for reporting | Approved |
| GA4-05 | Support customer selection of the relevant GA4 property | Approved |
| GA4-06 | Collect overview, landing-page, acquisition, geography, device and event data | Approved |
| GA4-07 | Treat key events as customer-configured | Approved |
| GA4-08 | Customer identifies which key events represent business outcomes | Approved |
| GA4-09 | Do not automatically assume every key event is a lead or conversion | Approved |
| GA4-10 | Collect daily and reconcile recent dates | Approved |
| GA4-11 | Capture available sampling, thresholding and data-loss metadata | Approved |
| GA4-12 | Keep GA4 records separate from GSC records | Approved |
| GA4-13 | Combine GSC and GA4 evidence only in audit/diagnosis logic | Approved |

## 16. Open implementation details

These are implementation choices, not blockers to the frozen integration design:

1. Final historical backfill window.
2. Exact daily refresh and reconciliation window.
3. Initial report definitions and dimension/metric combinations.
4. Whether `batchRunReports` is introduced in the first connector release or a later increment.
5. Final physical database design for report-specific grains.
6. Token encryption and secret-management provider.
7. Operational alert thresholds for failed or delayed collection.
8. Exact customer experience for reviewing and changing key-event mappings.

## 17. Acceptance criteria

The GA4 integration is ready for pilot use when:
- A customer can connect a Google account using read-only OAuth.
- Accessible GA4 accounts and properties can be discovered.
- The customer can select the intended GA4 property.
- Property access and report availability are validated.
- Overview, landing-page and acquisition reports can be collected.
- Geography, device and event reports can be collected.
- Customer-configured key events can be retrieved and displayed.
- The customer can classify selected events as meaningful business outcomes.
- Only customer-approved mappings are used in conversion-related findings.
- Sampling, thresholding and data-loss metadata are captured where exposed.
- Raw payloads and normalised records can be traced to the source property and collection run.
- Missing, delayed, partial and zero-valued data are distinguishable.
- GA4 and GSC metrics remain separate and are not incorrectly aggregated.
- Audit findings preserve the supporting evidence and explain their reasoning.

## 18. Official documentation references

Use Google's current documentation as the implementation authority. Confirm current API versions, request fields, dimensions, metrics, quota policies and OAuth requirements during development.

1. Google Analytics Data API overview: https://developers.google.com/analytics/devguides/reporting/data/v1
2. Create a report: https://developers.google.com/analytics/devguides/reporting/data/v1/basics
3. Admin API account summaries: https://developers.google.com/analytics/devguides/config/admin/v1/rest/v1beta/accountSummaries/list
4. Data API `runReport`: https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/runReport
5. Data API `batchRunReports`: https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/batchRunReports
6. Data API metadata: https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/getMetadata
7. Data API compatibility: https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/checkCompatibility
8. Data API quotas: https://developers.google.com/analytics/devguides/reporting/data/v1/quotas
9. Google OAuth scopes: https://developers.google.com/identity/protocols/oauth2/scopes
10. GA4 key events: https://support.google.com/analytics/answer/13128484

---

**Final status:** Section 2.2 — Google Analytics 4 integration, Version 1.0, approved and frozen.  
**Next section:** Chunk 2 — Section 2.3: PageSpeed Insights and Chrome User Experience Report (CrUX).


---

## Section 2.3 — PageSpeed Insights and CrUX

**Source status:** Original section content retained. Refer to its original approval/freeze status within the section.

---

## 1. Executive summary

BrandRankPilot AI will use PageSpeed Insights (PSI) and the Chrome User Experience Report (CrUX) to measure website performance and user experience.

The two sources provide different evidence:

- **PageSpeed Insights (PSI)** provides Lighthouse-based lab diagnostics, including performance, accessibility, best-practices and SEO audits.
- **Chrome User Experience Report (CrUX)** provides aggregated real-world Chrome user experience measurements from eligible users.

The architecture will use PSI primarily for Lighthouse lab diagnostics and the dedicated CrUX APIs for field data. BrandRankPilot AI will not depend on PSI's embedded CrUX field-data section because Google has announced plans to discontinue field data in the PSI API and recommends using the dedicated CrUX APIs.

The product will store lab and field observations separately, preserve raw responses and measurement context, evaluate Core Web Vitals using Google's published thresholds, and create evidence-backed findings.

**Approved decisions:**
1. Initial PSI coverage: 10–20 priority URLs per brand, configurable.
2. Collection cadence: daily CrUX, weekly Lighthouse, weekly CrUX History, plus additional tests after material website changes.
3. Performance reporting: keep lab performance, field Core Web Vitals and technical diagnostics separate. Do not create a single combined performance score yet.

## 2. Role of PSI and CrUX in BrandRankPilot AI

GSC helps explain how a website performs in Google Search. GA4 helps explain what visitors do after arriving. PSI and CrUX help evaluate performance and user experience.

A page may perform well in a controlled Lighthouse test but provide a poor experience to real visitors—or the reverse. We therefore need both lab and field evidence.

### 2.1 PageSpeed Insights

PSI provides:
- Lighthouse performance score and diagnostics.
- Accessibility audits.
- Best-practices audits.
- SEO audits.
- Performance opportunities and diagnostic information.
- Lab metrics collected under a controlled test environment.

### 2.2 Chrome User Experience Report

CrUX provides:
- Aggregated field measurements from eligible real Chrome users.
- Core Web Vitals and other supported user experience metrics.
- URL-level data where sufficient eligible data exists.
- Origin-level data for a website origin.
- Device/form-factor breakdowns.
- Historical field-data trends through the CrUX History API.

CrUX is not a complete analytics dataset and does not represent every visitor or every browser.

## 3. Lab data versus field data

| Dimension | PSI / Lighthouse lab data | CrUX field data |
|---|---|---|
| Measurement | Controlled Lighthouse test | Aggregated real-user measurements |
| Main purpose | Diagnose potential performance issues | Understand actual user experience |
| Repeatability | Can vary between runs | Aggregated over a reporting period |
| Device context | Mobile or desktop Lighthouse strategy | Phone, desktop and tablet where available |
| Typical use | Find causes and optimisation opportunities | Evaluate real-world Core Web Vitals |
| Limitations | Simulated conditions may differ from users | Requires sufficient eligible Chrome data |

**Product rule:** Never label Lighthouse lab values as real-user field measurements, and never treat CrUX field metrics as a Lighthouse test.

## 4. Core Web Vitals and thresholds

The three current Core Web Vitals are:

1. Largest Contentful Paint (LCP) — loading performance.
2. Interaction to Next Paint (INP) — responsiveness.
3. Cumulative Layout Shift (CLS) — visual stability.

Evaluate each metric at the 75th percentile (p75), separately for mobile and desktop.

| Metric | Good | Needs improvement | Poor |
|---|---:|---:|---:|
| LCP | ≤ 2.5 seconds | > 2.5 to 4 seconds | > 4 seconds |
| INP | ≤ 200 ms | > 200 to 500 ms | > 500 ms |
| CLS | ≤ 0.10 | > 0.10 to 0.25 | > 0.25 |

A page passes Core Web Vitals when all three metrics meet the good threshold at p75. Evaluate form factors separately.

### 4.1 Other useful performance metrics

| Metric | Meaning | Source |
|---|---|---|
| FCP | First Contentful Paint | Lighthouse / CrUX |
| TTFB | Time to First Byte | Lighthouse / CrUX |
| Speed Index | How quickly visible content is populated | Lighthouse |
| TBT | Total Blocking Time | Lighthouse |
| Resource size | Size of transferred resources | Lighthouse |
| Unused JavaScript | Potentially unnecessary JavaScript | Lighthouse |
| Render-blocking resources | Resources delaying rendering | Lighthouse |

TBT is a lab diagnostic, not a replacement for field INP. Lighthouse lab measurements must not be presented as actual real-user measurements.

## 5. Official API architecture

Use three API capabilities.

### 5.1 PageSpeed Insights API — Lighthouse

Endpoint:

```http
GET https://pagespeedonline.googleapis.com/pagespeedonline/v5/runPagespeed
```

Illustrative request:

```http
GET /pagespeedonline/v5/runPagespeed
    ?url=https://example.com/services
    &strategy=mobile
    &category=performance
    &category=accessibility
    &category=best-practices
    &category=seo
    &key=YOUR_API_KEY
```

Important parameters:

| Parameter | Purpose |
|---|---|
| `url` | URL to test |
| `strategy` | `mobile` or `desktop` |
| `category` | Performance, accessibility, best-practices, SEO |
| `locale` | Report language |
| `key` | Google Cloud API key |

PSI returns Lighthouse scores, audits, diagnostics and opportunities. Lighthouse versions evolve independently of the PSI API version, so the parser must tolerate response changes and preserve the reported Lighthouse version.

### 5.2 CrUX API — current field data

Endpoint:

```http
POST https://chromeuxreport.googleapis.com/v1/records:queryRecord
```

Illustrative request:

```json
{
  "url": "https://example.com/services",
  "formFactor": "PHONE",
  "metrics": [
    "largest_contentful_paint",
    "interaction_to_next_paint",
    "cumulative_layout_shift",
    "first_contentful_paint",
    "experimental_time_to_first_byte"
  ]
}
```

The API supports URL-level and origin-level queries and form factors including `PHONE`, `DESKTOP` and `TABLET`. Confirm the currently supported metric names and request fields in the official API reference during implementation.

### 5.3 CrUX History API — historical field data

Endpoint:

```http
POST https://chromeuxreport.googleapis.com/v1/records:queryHistoryRecord
```

Purpose:
- Retrieve historical real-user performance measurements.
- Track changes in Core Web Vitals.
- Identify persistent performance problems.
- Compare historical periods.

The History API provides approximately six months of weekly historical data, with around 40 data points. Confirm current retention and response structure during implementation.

### 5.4 Collection architecture

```mermaid
flowchart TD
    A["BrandRankPilot AI Scheduler"] --> B["Website URL Inventory"]
    B --> C["Select Priority Pages"]
    C --> D["PSI Lighthouse Jobs"]
    C --> E["CrUX Current API Jobs"]
    C --> F["CrUX History API Jobs"]

    D --> G["Lab Diagnostics"]
    E --> H["Current Field Metrics"]
    F --> I["Historical Field Metrics"]

    G --> J["Normalisation and Validation"]
    H --> J
    I --> J

    J --> K["Performance Evidence Store"]
    K --> L["Core Web Vitals Evaluation"]
    L --> M["Findings and Recommendations"]
```

The three collection paths must be independent. If CrUX has no data for a particular page, PSI should still run and provide Lighthouse diagnostics.

## 6. Authentication and permissions

Unlike GSC and GA4, these APIs do not require customers to grant access to private Google account data.

| API | Access mechanism | Customer OAuth required? |
|---|---|---|
| PageSpeed Insights | Google Cloud API key | No |
| CrUX API | Google Cloud API key | No |
| CrUX History API | Google Cloud API key | No |

Recommended setup:
1. Create a dedicated Google Cloud project for BrandRankPilot AI.
2. Enable the required PageSpeed Insights and CrUX APIs.
3. Create an API key.
4. Restrict the key to the required APIs.
5. Store the key on the backend.
6. Monitor API usage, quota and errors.

Security requirements:
- Store API keys on the backend.
- Apply appropriate API restrictions and usage monitoring.
- Never expose server credentials in frontend code.
- Keep this shared service credential separate from each customer's OAuth credentials.
- Rotate credentials according to the security policy.

Google's documentation specifies API-key access for CrUX and recommends a key for frequent PSI API use.

## 7. Page selection strategy

Do not run PSI on every discovered URL on every audit. This can create unnecessary API usage and repeated testing noise.

Recommended page selection:

| Page type | Example | Priority |
|---|---|---|
| Homepage | `/` | P0 |
| Main service pages | `/services/ai-filmmaking` | P0 |
| Conversion pages | `/contact` | P0 |
| High-traffic pages | Pages identified through GA4 | P0 |
| Important landing pages | Pages identified through GSC | P1 |
| Blog articles | `/blog/article-name` | P1 |
| Low-value utility pages | Privacy, terms | P2 |

Select pages using:
- Crawler-discovered URLs.
- GSC pages with high impressions or clicks.
- GA4 landing pages with significant traffic.
- Customer-selected priority pages.

**Approved initial scope:** Test approximately 10–20 important URLs per brand. Make the number configurable and allow customers to expand coverage later.

## 8. Mobile, desktop and tablet strategy

Every priority page should be tested using both mobile and desktop Lighthouse strategies.

For CrUX, collect separate form factors where available.

| Data collection | Mobile | Desktop | Tablet |
|---|---|---|---|
| Lighthouse PSI | Yes | Yes | No separate PSI strategy |
| CrUX | Yes | Yes | Yes, where available |

Do not compare mobile Lighthouse results with desktop CrUX results as if they were identical measurement conditions.

## 9. Collection frequency

**Approved initial schedule:**

| Collection | Frequency | Reason |
|---|---|---|
| PSI Lighthouse | Weekly or on demand | Detect lab performance changes |
| CrUX current | Daily | Track recent field data |
| CrUX History | Weekly | Track historical field trends |
| Priority-page retest | After a material site change | Validate changes |
| Full priority-page audit | Monthly | Broader review |

CrUX current data is a rolling 28-day aggregate and is updated daily on a best-effort basis. The History API updates weekly. Repeated daily snapshots of the current API are not independent daily measurements of user experience.

Store both collection timestamp and the actual reporting period represented by the CrUX response.

## 10. Data limitations and safeguards

| Limitation | BrandRankPilot AI handling |
|---|---|
| PSI lab tests are simulated | Label all Lighthouse metrics as lab data |
| CrUX requires sufficient eligible user data | Report unavailable rather than zero |
| CrUX may return origin-level data when URL-level data is unavailable in PSI | Preserve actual data granularity; use dedicated CrUX APIs for explicit URL/origin queries |
| CrUX current data is a 28-day rolling window | Store collection date and observed period |
| CrUX History has weekly points | Do not represent as daily measurements |
| Lighthouse versions change | Store Lighthouse version |
| Network and test conditions vary | Record strategy and test context |
| A single PSI run can vary | Repeat tests where decisions depend on small differences |
| Field data may be missing for individual URLs | Use origin data only with explicit labelling |
| PSI API field-data inclusion is planned for discontinuation | Use dedicated CrUX APIs as the field-data source |

**Critical rule:** If CrUX returns no URL-level record, do not automatically classify that URL as having poor performance. It may lack sufficient eligible data.

## 11. Proposed internal data model

Store lab and field observations separately.

### 11.1 Lighthouse lab result

```ts
interface LighthouseAuditRecord {
  tenantId: string;
  brandId: string;
  domainId: string;

  pageUrl: string;
  strategy: "mobile" | "desktop";

  performanceScore?: number;
  accessibilityScore?: number;
  bestPracticesScore?: number;
  seoScore?: number;

  lcpMs?: number;
  fcpMs?: number;
  cls?: number;
  tbtMs?: number;
  speedIndexMs?: number;

  lighthouseVersion?: string;
  collectedAt: Date;
  collectionRunId: string;
}
```

### 11.2 CrUX field result

```ts
interface CruxFieldRecord {
  tenantId: string;
  brandId: string;
  domainId: string;

  identifierType: "url" | "origin";
  identifier: string;

  formFactor: "PHONE" | "DESKTOP" | "TABLET";

  lcpP75Ms?: number;
  inpP75Ms?: number;
  clsP75?: number;
  fcpP75Ms?: number;
  ttfbP75Ms?: number;

  collectionPeriodStart?: Date;
  collectionPeriodEnd?: Date;
  collectionRunId: string;
  collectedAt: Date;

  source: "crux_daily" | "crux_history";
}
```

These are proposed internal interfaces. Production storage should preserve raw API payloads and metric distributions, not only p75 values.

### 11.3 Collection metadata

```ts
interface PerformanceCollectionRun {
  id: string;
  tenantId: string;
  brandId: string;

  pageUrl: string;
  provider: "psi" | "crux" | "crux_history";

  status:
    | "queued"
    | "running"
    | "succeeded"
    | "partial"
    | "failed";

  strategy?: "mobile" | "desktop";
  formFactor?: "PHONE" | "DESKTOP" | "TABLET";

  warnings: string[];
  startedAt?: Date;
  completedAt?: Date;
}
```

### 11.4 Evidence retention

Keep raw API responses separately from normalised records. Link each payload to:
- Tenant, brand and domain.
- Page URL or origin.
- Collection run.
- Provider and endpoint.
- Request parameters.
- Collection timestamp.
- Reporting period, where available.
- Lighthouse version, where applicable.
- Parser/normalisation version.
- Response status and warnings.

## 12. Findings and recommendations

Do not generate recommendations from scores alone. Each finding must include evidence and a diagnostic explanation.

| Observation | Possible diagnosis | Recommended investigation |
|---|---|---|
| Poor LCP in CrUX | Main content loads slowly for real users | Hero image, server response, render path |
| Poor INP | Slow response to interactions | JavaScript execution, long tasks, event handlers |
| Poor CLS | Unexpected page layout movement | Image dimensions, fonts, banners, dynamic components |
| High Lighthouse TBT | Main thread blocked in lab test | JavaScript bundles and third-party scripts |
| Large image payloads | Heavy image delivery | Compression, responsive images, modern formats |
| Render-blocking resources | Critical rendering delayed | CSS and script loading strategy |
| Poor mobile score | Mobile-specific bottlenecks | Responsive layout, image sizes, CPU-heavy scripts |

### Example finding

**Mobile visual stability — Poor**

Illustrative CrUX p75 value: `0.32 CLS`.

Observation: Real-user field data indicates unexpected layout shifts.

Potential causes:
- Images without reserved dimensions.
- Late-loading fonts.
- Dynamically inserted banners or widgets.

Recommended next step: Inspect the page using Lighthouse diagnostics and crawler evidence. Identify the elements responsible before creating a developer implementation task.

## 13. Performance reporting and scoring

Keep three independent views:

1. **Lab performance:** Lighthouse performance score and diagnostic opportunities.
2. **Field performance:** CrUX Core Web Vitals and p75 values.
3. **Technical diagnostics:** Specific issues, evidence, severity and suggested fixes.

**Approved decision:** Do not create a single combined performance score in the initial release.

If a consolidated performance score is considered later, it must have a documented and versioned formula. First gather baseline data from pilot websites and assess metric coverage.

## 14. Connector implementation outline

```ts
interface PageSpeedInsightsConnector {
  provider: "pagespeed_insights";

  runLighthouseAudit(
    input: LighthouseAuditInput
  ): Promise<CollectionResult<LighthouseAuditRecord>>;
}

interface CruxConnector {
  provider: "chrome_ux_report";

  queryCurrentRecord(
    input: CruxQueryInput
  ): Promise<CollectionResult<CruxFieldRecord>>;

  queryHistoryRecord(
    input: CruxHistoryQueryInput
  ): Promise<CollectionResult<CruxFieldRecord[]>>;
}
```

Connector responsibilities:
- Authenticate requests.
- Build and validate API requests.
- Handle timeouts, retries and quota errors.
- Parse provider responses.
- Preserve raw payloads.
- Normalise records.
- Capture reporting periods and data granularity.
- Return collection status and warnings.

Connectors must not calculate product-level SEO scores or write recommendations.

## 15. Implementation sequence

| Step | Deliverable | Acceptance condition |
|---|---|---|
| 1 | Google Cloud project and API setup | Required APIs enabled |
| 2 | PSI connector | Lighthouse reports can be collected |
| 3 | CrUX current connector | URL and origin queries work |
| 4 | CrUX History connector | Historical data can be collected |
| 5 | Page selection engine | Priority URLs identified |
| 6 | Mobile/desktop collection | Strategies correctly separated |
| 7 | Normalisation | Lab and field records stored separately |
| 8 | Data-quality handling | Missing and fallback data identified |
| 9 | Core Web Vitals evaluation | p75 thresholds applied correctly |
| 10 | Audit integration | Findings link to supporting evidence |
| 11 | Change monitoring | Historical observations can be compared |

## 16. Security, privacy and multi-tenancy

- All collected records must be tenant-scoped.
- Enforce tenant ownership in service and database queries.
- Store API keys server-side and restrict them to required APIs.
- Keep credentials out of logs and frontend bundles.
- Apply rate limits and usage monitoring.
- Preserve the source URL/origin and collection context.
- Apply retention policies to raw payloads and derived data.
- Prevent one tenant from accessing another tenant's performance records.
- Keep evidence attributable to the collection run and provider.

## 17. Frozen decisions

| ID | Decision | Status |
|---|---|---|
| PSI-01 | Use PSI API v5 for Lighthouse lab diagnostics | Approved |
| PSI-02 | Use dedicated CrUX API for current field data | Approved |
| PSI-03 | Use CrUX History API for historical trends | Approved |
| PSI-04 | Do not depend on PSI API field data | Approved |
| PSI-05 | Support URL-level and origin-level CrUX records | Approved |
| PSI-06 | Collect mobile, desktop and tablet CrUX data where available | Approved |
| PSI-07 | Run PSI on mobile and desktop | Approved |
| PSI-08 | Use Core Web Vitals p75 thresholds | Approved |
| PSI-09 | Store lab and field data separately | Approved |
| PSI-10 | Start with 10–20 priority URLs per brand, configurable | Approved |
| PSI-11 | Collect CrUX daily, Lighthouse weekly and CrUX History weekly | Approved |
| PSI-12 | Do not treat missing CrUX data as zero or poor performance | Approved |
| PSI-13 | Preserve raw responses, Lighthouse version, collection date and measurement context | Approved |
| PSI-14 | Do not create a consolidated performance score yet | Approved |

## 18. Open implementation details

These are implementation choices, not blockers to the frozen design:

1. Exact PSI and CrUX quota budgets and alert thresholds.
2. Retry and concurrency limits.
3. Priority-page selection rules and customer overrides.
4. Whether to run repeat Lighthouse tests automatically when scores fluctuate.
5. Physical database design for historical distributions.
6. Raw-payload retention period.
7. How material website changes trigger additional tests.
8. The exact way origin-level and URL-level records appear in the customer dashboard.

## 19. Acceptance criteria

The PSI/CrUX integration is ready for pilot use when:
- PSI Lighthouse reports can be collected for selected pages.
- Both mobile and desktop Lighthouse strategies are supported.
- Current CrUX data can be queried by URL and origin.
- CrUX History data can be collected and stored as historical weekly observations.
- Phone, desktop and tablet CrUX form factors are supported where data exists.
- Lab and field metrics are stored separately.
- Core Web Vitals p75 thresholds are evaluated correctly.
- Missing CrUX data is represented as unavailable, not zero or poor.
- Actual reporting period and data granularity are preserved.
- Raw payloads and normalised records are traceable to collection runs.
- Findings link to supporting evidence and explain diagnostic reasoning.
- No combined performance score is shown in the initial release.

## 20. Official documentation references

Use Google's current documentation as the implementation authority. Confirm current API versions, supported metrics, quotas and response structures during development.

1. PageSpeed Insights API — Getting started: https://developers.google.com/speed/docs/insights/v5/get-started
2. PageSpeed Insights API — runPagespeed: https://developers.google.com/speed/docs/insights/rest/v5/pagespeedapi/runpagespeed
3. PageSpeed Insights release notes: https://developers.google.com/speed/docs/insights/release_notes
4. CrUX API reference: https://developer.chrome.com/docs/crux/api
5. CrUX History API: https://developer.chrome.com/docs/crux/api
6. CrUX data methodology: https://developer.chrome.com/docs/crux/methodology
7. Core Web Vitals: https://web.dev/articles/vitals
8. Web Vitals thresholds: https://web.dev/articles/defining-core-web-vitals-thresholds

---

**Final status:** Section 2.3 — PageSpeed Insights and CrUX integration, Version 1.0, approved and frozen.  
**Next section:** Chunk 2 — Section 2.4: AI platform integrations (ChatGPT, Gemini, Claude and Perplexity).


---

## Section 2.4 — AI platform integrations

**Source status:** Original section content retained. Refer to its original approval/freeze status within the section.

**Platforms:** OpenAI, Google Gemini, Anthropic Claude, Perplexity\
**Architecture decision:** Official provider APIs, capability-driven
connectors, controlled prompt testing, evidence-preserving response
capture\
**Credential strategy:** BrandRankPilot AI-managed provider API accounts
for MVP; BYOK may be considered for a future enterprise offering.

------------------------------------------------------------------------

## 1. Purpose and objectives

This section defines how BrandRankPilot AI will collect and analyse
AI-generated answers to measure a brand's visibility, representation,
recommendations and citations across selected AI platforms.

The integration layer must support repeatable, controlled tests rather
than relying on isolated screenshots or manually collected answers. It
must preserve enough context to explain what was tested, how it was
tested, which provider/model produced the answer, what sources were
cited and how the result was classified.

The initial supported platforms are:

1.  OpenAI (ChatGPT-related API responses)
2.  Google Gemini
3.  Anthropic Claude
4.  Perplexity

The platform will use official provider APIs for the MVP. API-generated
answers must be identified as API observations. They must not be
presented as exact replicas of what every consumer sees in the
provider's web or mobile application.

### 1.1 Product outcomes

The integrations should enable BrandRankPilot AI to:

-   Test how AI platforms respond to customer-relevant questions about a
    brand and its services.
-   Measure brand mentions separately from explicit recommendations.
-   Capture owned-domain citations and third-party citations.
-   Identify which competitors are mentioned or recommended.
-   assess the factual accuracy of brand information in responses.
-   Analyse sentiment and the position/context of brand mentions.
-   Identify external sources that appear to influence or support
    answers.
-   Compare results across platforms, prompts, models and time periods.
-   Preserve raw responses and evidence so that classifications,
    findings and scores can be audited.
-   Attribute provider usage and cost to the correct tenant, brand and
    prompt execution.

### 1.2 Non-goals

The MVP will not:

-   Claim that API answers are identical to consumer-facing ChatGPT,
    Gemini, Claude or Perplexity application outputs.
-   Claim a universal or guaranteed AI ranking for a brand.
-   Treat every mention as a recommendation.
-   Treat every citation as an endorsement or proof that the cited
    source supports the associated claim.
-   Treat Perplexity Search API results as generated AI answers.
-   Assume every provider exposes identical model discovery, search,
    citation, geographic or usage capabilities.
-   Automatically publish content or modify a customer's production
    website based on an AI response.
-   Produce a universal cross-platform GEO score in this section's
    initial design.

------------------------------------------------------------------------

## 2. Core measurement principle: API observations versus consumer applications

Provider APIs and consumer applications can differ in model selection,
system instructions, search behaviour, retrieval, personalisation,
interface features, geography and product configuration.

Therefore:

-   Label collected results as **API-generated observations**.
-   Record the provider, exact model identifier where available, API
    mode, tools and configuration.
-   Record the locale and geography requested, and whether the provider
    actually supports or exposes those controls.
-   Do not describe API observations as a definitive consumer-app
    ranking.
-   Do not silently combine API observations and any future permitted
    consumer-interface observations into one dataset.
-   If a separate consumer-interface testing capability is investigated
    in the future, it must be separately designed and must use permitted
    access methods and comply with provider terms.

This distinction must be visible in internal data and customer-facing
reports.

------------------------------------------------------------------------

## 3. Provider integration design

The provider connectors will use official APIs. Provider-specific
capabilities will be handled in adapters rather than assuming a single
common API feature set.

### 3.1 OpenAI

**Proposed API:** Responses API\
**Endpoint:** `POST https://api.openai.com/v1/responses`\
**Web search:** Use the supported web-search tool where appropriate.

Illustrative request shape:

``` json
{
  "model": "<configured-model-id>",
  "input": "<brand visibility prompt>",
  "tools": [
    {
      "type": "web_search"
    }
  ]
}
```

The exact model identifier, tool options and request parameters must be
validated against current provider documentation during implementation.
Do not hardcode a model name into business logic.

Capture, where available:

-   Provider and exact model identifier.
-   Provider response ID.
-   Normalised answer and raw response payload.
-   Whether web search was requested and whether it was used.
-   Citation/source annotations and source URLs.
-   Search activity or tool-call metadata exposed by the API.
-   Usage/token metadata.
-   Latency, completion status and error details.
-   API and tool configuration/version information.

### 3.2 Google Gemini

**Proposed API:** Gemini API `generateContent`\
**Endpoint pattern:**
`POST https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`\
**Grounding:** Use Google Search grounding where supported.

Illustrative request shape:

``` json
{
  "contents": [
    {
      "parts": [
        {
          "text": "<brand visibility prompt>"
        }
      ]
    }
  ],
  "tools": [
    {
      "google_search": {}
    }
  ]
}
```

Capture, where available:

-   Provider and exact model identifier.
-   Raw response and normalised answer.
-   Grounding metadata.
-   Search queries used.
-   Grounding chunks and source URLs.
-   Citation/supporting-source metadata.
-   Usage metadata.
-   Latency, completion status and errors.
-   API/tool configuration and version information.

The connector must preserve the provider's grounding structure rather
than reducing it immediately to a plain list of URLs.

### 3.3 Anthropic Claude

**Proposed API:** Messages API\
**Endpoint:** `POST https://api.anthropic.com/v1/messages`\
**Web search:** Use the supported server-side web-search tool where
available.

The web-search tool has a versioned tool type. The exact supported tool
version, model compatibility and request format must be checked against
current Anthropic documentation at implementation time. An example
version string may change and must not be treated as permanent.

Capture, where available:

-   Provider and exact model identifier.
-   Provider response ID.
-   Raw response and normalised answer.
-   Web-search tool calls, searches and results.
-   Citation locations and source URLs.
-   Usage metadata.
-   Latency, completion status and errors.
-   API version and tool configuration.

### 3.4 Perplexity

Perplexity exposes different API capabilities that must be kept
distinct.

**Generated-answer integration:** Use the Agent API or the currently
supported generated-answer capability that returns a web-grounded answer
and citations.

**Search-only integration:** The Search API endpoint is:

`POST https://api.perplexity.ai/search`

The Search API returns ranked web search results. It does **not**, by
itself, represent a generated AI answer. Search results must not be
counted as AI-generated brand recommendations, mentions or answers.

Capture for generated-answer runs, where available:

-   Provider and exact model identifier.
-   Raw response and normalised generated answer.
-   Citations/source URLs and source metadata.
-   Search/tool activity and configuration.
-   Usage metadata.
-   Latency, completion status and errors.

If the Search API is used as a supplementary source-discovery
capability, store its results in a separate data type and label them as
search results. Do not mix them with generated-answer observations.

### 3.5 Provider capability matrix

  --------------------------------------------------------------------------------------------
  Capability        OpenAI         Gemini              Claude         Perplexity
  ----------------- -------------- ------------------- -------------- ------------------------
  Generated answer  Responses API  `generateContent`   Messages API   Agent/generated-answer
                                                                      API

  Web-grounded mode Supported      Google Search       Server-side    Web-grounded answer
                    web-search     grounding           web-search     capability
                    tool                               tool           

  Citation/source   Response       Grounding           Citation       Citations/source results
  metadata          annotations    metadata/chunks     metadata       

  Search activity   Capture where  Capture where       Capture where  Capture where exposed
  metadata          exposed        exposed             exposed        

  Usage metadata    Capture where  Capture where       Capture where  Capture where exposed
                    exposed        exposed             exposed        

  Search-only       Not the        Not the primary     Not the        Search API; store
  capability        primary design design here         primary design separately
                    here                               here           
  --------------------------------------------------------------------------------------------

**Important:** This is an architectural capability summary, not a
guarantee that every model, account, region or API version exposes every
field. Each connector must declare its actual capabilities and preserve
unavailable fields as unknown/not available rather than inventing
values.

------------------------------------------------------------------------

## 4. Unified integration architecture

The GEO integration flow is:

``` text
GEO Audit Scheduler
        |
        v
Prompt Library
        |
        v
Prompt Run Orchestrator
        |
        +-------------------+-------------------+-------------------+
        |                   |                   |                   |
        v                   v                   v                   v
   OpenAI Connector    Gemini Connector    Claude Connector   Perplexity Connector
        |                   |                   |                   |
        +-------------------+-------------------+-------------------+
                                |
                                v
                         Raw Response Store
                                |
                                v
                       Response Normalisation
                                |
                  +-------------+-------------+
                  |                           |
                  v                           v
           Citation Extraction       Brand/Competitor Classification
                  |                           |
                  +-------------+-------------+
                                |
                                v
                          Evidence Store
                                |
                                v
                         GEO Metrics Engine
                                |
                                v
                     Findings and Recommendations
```

### 4.1 Separation of responsibilities

-   **Scheduler:** Decides when a test batch is due and enforces
    schedules and budgets.
-   **Prompt library:** Stores approved prompts, categories, intent,
    locale and target platforms.
-   **Orchestrator:** Creates individual provider/model executions and
    manages concurrency, retries and status.
-   **Provider connectors:** Translate the common execution request into
    provider-specific API calls.
-   **Raw response store:** Retains original provider payloads and
    response identifiers.
-   **Normalisation:** Converts provider-specific responses into the
    common internal response structure.
-   **Citation extraction:** Extracts URLs, titles, ordering and
    available citation context.
-   **Classification:** Determines mentions, recommendations, competitor
    references, sentiment and brand accuracy.
-   **Evidence store:** Retains evidence and provenance for metrics and
    findings.
-   **Metrics engine:** Calculates GEO measures using versioned
    definitions.
-   **Findings/recommendations:** Uses evidence and metrics to generate
    actionable, reviewable outputs.

Do not combine collection, normalisation, classification and scoring
into one opaque operation.

------------------------------------------------------------------------

## 5. Prompt library and test design

### 5.1 Initial prompt categories

The initial prompt library should cover these customer-intent
categories:

1.  Brand discovery.
2.  Service discovery.
3.  Recommendation.
4.  Comparison.
5.  Industry discovery.
6.  Problem-solving.
7.  Location discovery.
8.  Brand accuracy.

These categories are intended to cover different ways a prospective
customer may discover, evaluate or ask about a business.

### 5.2 Initial prompt volume

A proposed starting baseline is **35 prompts per brand**. This is a
pilot planning assumption, not a validated universal requirement.

The working proposal is approximately five prompts across each of seven
core categories, with the eighth category included in the final curated
distribution as appropriate. The exact 35-prompt catalogue must be
reviewed for relevance to the brand's actual services, geography and
customer intent before activation.

Do not generate generic prompts merely to reach a target count. Prompt
quality and relevance matter more than volume.

### 5.3 Prompt consistency

-   Use the same core prompt across providers when comparing provider
    results.
-   Keep platform-specific prompt variants separately identified and
    versioned.
-   Do not silently alter prompt wording between comparison runs.
-   Store prompt versions so historical results can be interpreted
    correctly.
-   Use customer-relevant language, service descriptions and locations.
-   Avoid placing unnecessary personal or sensitive information in
    prompts.

### 5.4 Proposed `GeoPrompt` structure

``` ts
interface GeoPrompt {
  id: string;
  tenantId: string;
  brandId: string;
  promptText: string;
  category: string;
  intent: string;
  language: string;
  country?: string;
  city?: string;
  targetPlatforms: string[];
  isActive: boolean;
  version: number;
  createdAt: string;
  updatedAt: string;
}
```

This is a conceptual starting schema. Production schema types,
validation and relationships will be finalised in the database
architecture section.

------------------------------------------------------------------------

## 6. Controlled testing methodology

### 6.1 Execution unit

Each execution must be associated with:

-   Tenant and brand.
-   Prompt and prompt version.
-   Provider.
-   Exact model identifier, where exposed.
-   API mode and relevant tool configuration.
-   Language and requested country/city.
-   Run number.
-   Execution timestamp.
-   Completion status.
-   Raw response reference.
-   Usage and cost metadata, where available.

### 6.2 Repeat runs

The initial proposal is **three independent runs per prompt/provider
configuration** for a baseline.

For a 35-prompt pilot across four providers:

`35 prompts × 4 providers × 3 runs = 420 executions`

This is the baseline execution count before retries, additional models,
extra locales or supplementary tests.

Repeat runs help reveal variability. Three runs do not establish
statistical certainty and must not be presented as a statistically
conclusive sample.

### 6.3 Scheduling

Proposed initial schedule:

-   Weekly GEO testing for the initial prompt set.
-   Three runs per prompt/provider configuration for the baseline.
-   Additional tests may be triggered for high-priority prompts,
    material changes or investigation of inconsistent results.
-   Apply tenant-level and platform-level budgets before expanding
    prompt volume.

The schedule is a starting operating policy and can be adjusted after
measuring provider cost, result variability and customer value.

### 6.4 Valid run definition

A valid run is a successfully completed provider execution that returns
a usable answer for the intended test. A provider error, timeout or
unusable response must not be included in the denominator of a
visibility metric.

Store invalid runs and their reasons; do not discard them.

Do not retry a successful response merely because the brand was not
mentioned. That absence is an observation, not a technical failure.

------------------------------------------------------------------------

## 7. Common GEO metrics and definitions

Metrics must be calculated from normalised response records while
preserving provider-specific raw evidence.

### 7.1 Mention rate

`Mention rate = (Valid responses mentioning the brand / Total valid responses) × 100`

A mention means the brand is identified in the response. A mention is
not automatically a recommendation.

### 7.2 Recommendation rate

`Recommendation rate = (Valid responses explicitly recommending the brand / Total valid responses) × 100`

A recommendation requires an explicit positive selection, suggestion or
endorsement in the context of the prompt. Merely listing or naming a
brand does not qualify.

### 7.3 Owned-domain citation rate

`Owned-domain citation rate = (Valid responses citing the brand's owned domain / Total valid responses) × 100`

The owned-domain classification must be based on the customer's approved
domain inventory. A citation to a third-party page about the brand is
not an owned-domain citation.

### 7.4 Citation rate

`Citation rate = (Valid responses containing one or more citations / Total valid responses) × 100`

This measures whether citations are present, not whether those citations
are relevant or support the answer.

### 7.5 Share of voice

Proposed definition:

`Share of voice = (Counted brand mentions / All counted brand mentions in the defined comparison set) × 100`

The product must explicitly define the counting unit and deduplication
rules. The comparison set, prompt set, providers, time window and
treatment of repeated mentions must be shown with the result.

### 7.6 Brand accuracy rate

`Brand accuracy rate = (Correct assessed brand facts / Total assessed brand facts) × 100`

Accuracy should be assessed against an approved brand knowledge source
or customer-confirmed facts. Unverified statements must not
automatically be classified as correct or incorrect.

### 7.7 Sentiment

Use separate labels:

-   Positive.
-   Neutral.
-   Negative.
-   Mixed.
-   Unclear.

Sentiment is contextual and may require semantic classification.
Preserve the evidence and confidence behind the label.

### 7.8 Mention position

Use descriptive categories such as:

-   First recommendation.
-   Early.
-   Middle.
-   Late.
-   Not mentioned.

This is a position within a particular answer, not a universal AI search
ranking. The report must explain the position definition used.

### 7.9 Keep measures distinct

Do not collapse the following into one raw measure:

-   Brand mentioned.
-   Brand explicitly recommended.
-   Owned-domain citation.
-   Third-party citation.
-   Citation relevance/support.
-   Brand factual accuracy.
-   Sentiment.
-   Mention position.

Any future composite score requires a separately approved, transparent
methodology.

------------------------------------------------------------------------

## 8. Citation and source analysis

For each citation or source exposed by a provider, retain as much of the
following as is available:

-   Response ID.
-   URL.
-   Normalised domain.
-   Page title.
-   Citation order.
-   Citation location or answer span, if available.
-   Source category.
-   Whether the source is owned, competitor-owned or third-party.
-   Whether the source appears to support the associated claim.
-   Retrieval/collection timestamp.
-   Provider-specific citation metadata.

### 8.1 Source categories

At minimum, classify sources as:

-   Brand-owned domain.
-   Competitor-owned domain.
-   Third-party source.
-   Unknown/unclassified.

### 8.2 Citation interpretation

Citation presence alone does not prove that a source supports the
answer's claim. Citation relevance/support must be assessed separately.

Where automated assessment is used, preserve its method and confidence.
Ambiguous or high-impact cases should be eligible for human review.

------------------------------------------------------------------------

## 9. Brand and competitor classification

### 9.1 Classification outputs

For each response, determine where possible:

-   Whether the brand is mentioned.
-   Whether the brand is explicitly recommended.
-   Number of brand mentions.
-   First mention position.
-   Sentiment.
-   Brand factual accuracy.
-   Competitors mentioned.
-   Competitors explicitly recommended.
-   Whether the brand's owned domain is cited.
-   Whether third-party sources are cited.

### 9.2 Proposed `GeoResponseClassification` structure

``` ts
interface GeoResponseClassification {
  responseId: string;
  brandMentioned: boolean;
  explicitlyRecommended: boolean;
  mentionCount: number;
  firstMentionPosition?: string;
  sentiment: "positive" | "neutral" | "negative" | "mixed" | "unclear";
  brandAccuracy:
    | "accurate"
    | "partially_accurate"
    | "inaccurate"
    | "unverified";
  competitorMentions: string[];
  ownedDomainCited: boolean;
  thirdPartySourcesCited: boolean;
  classificationMethod:
    | "rule_based"
    | "llm_assisted"
    | "human_review";
  confidence?: number;
}
```

### 9.3 Classification approach

Use a layered approach:

1.  **Deterministic/rule-based classification** where possible, such as
    known domain matching and exact brand aliases.
2.  **LLM-assisted semantic classification** for recommendation intent,
    contextual sentiment and nuanced brand references.
3.  **Human review** for ambiguous, disputed or high-impact cases.

Preserve evidence spans or text excerpts that support classifications.
Do not store only the final label.

The classification method and confidence must be retained. Confidence
should not be fabricated where the method cannot provide a meaningful
value.

### 9.4 Competitor set

The competitor set can contain:

-   Competitors selected by the customer.
-   Competitors suggested by BrandRankPilot AI.

System-suggested competitors must include a rationale, supporting
evidence and confidence where available. They must require customer
approval before being added to the official comparison set.

Do not automatically include suggested competitors in customer-facing
comparisons.

For fair comparison, use equivalent prompts, providers, model
configurations, locale and time windows wherever possible.

------------------------------------------------------------------------

## 10. Proposed data model

The final database design will be completed in the database architecture
section. The following conceptual entities are required.

### 10.1 `PromptRun`

Represents one execution of a prompt against a provider/model
configuration.

Suggested fields:

-   `id`
-   `tenantId`
-   `brandId`
-   `promptId`
-   `promptVersion`
-   `provider`
-   `modelId`
-   `apiMode`
-   `language`
-   `country`
-   `city`
-   `runNumber`
-   `status`
-   `startedAt`
-   `completedAt`
-   `errorCode`
-   `errorMessage`
-   `configurationVersion`

### 10.2 `AIResponse`

Represents the returned answer for a successful or partially successful
execution.

Suggested fields:

-   `id`
-   `promptRunId`
-   `providerResponseId`
-   `rawResponseRef`
-   `normalisedAnswer`
-   `modelId`
-   `searchUsed`
-   `citationsCount`
-   `usageMetadata`
-   `latency`
-   `createdAt`

### 10.3 `GeoCitation`

Represents a citation/source associated with a response.

Suggested fields:

-   `id`
-   `responseId`
-   `url`
-   `domain`
-   `title`
-   `citationOrder`
-   `sourceCategory`
-   `supportsClaim`
-   `citationMetadata`

### 10.4 Raw payload retention

Raw provider payloads should be stored separately from normalised
records, with secure references and appropriate access controls.
Normalised data must retain a link to the source payload so that a
classification or parsing decision can be audited.

------------------------------------------------------------------------

## 11. Connector interface and model registry

### 11.1 Provider connector interface

A common interface should provide a consistent orchestration contract
while allowing provider-specific features.

``` ts
interface AiPlatformConnector {
  provider: string;

  validateConnection(): Promise<ConnectionStatus>;

  getAvailableModels(): Promise<ModelInfo[]>;

  executePrompt(
    input: PromptExecutionInput
  ): Promise<PromptExecutionResult>;

  extractCitations(
    response: ProviderRawResponse
  ): Promise<GeoCitation[]>;

  getUsage?(
    response: ProviderRawResponse
  ): Promise<UsageMetadata | undefined>;
}
```

This is a conceptual interface. Not every provider necessarily supports
model discovery or usage retrieval through the same mechanism. Optional
methods and capability declarations must be used where necessary.

### 11.2 Capability-driven adapters

Each connector must declare capabilities such as:

-   Generated-answer support.
-   Web-search/grounding support.
-   Citation support.
-   Model discovery support.
-   Usage metadata support.
-   Locale/geography controls.
-   Supported tool configurations.

Do not assume that all providers expose equivalent capabilities or
metadata.

### 11.3 Model registry

Maintain a model registry instead of hardcoding model names in
application logic.

Suggested fields:

-   Provider.
-   Model ID.
-   Display name.
-   Supports web search.
-   Supports citations.
-   Enabled/disabled status.
-   Configuration version.
-   Valid-from and valid-until dates.
-   Deprecation/status metadata, where known.

For each execution, record the exact model ID and configuration used.
Provider model names, capabilities, pricing, quotas and availability can
change. Revalidate them against current official documentation during
implementation and operational maintenance.

------------------------------------------------------------------------

## 12. Scheduling, usage and cost management

### 12.1 Scheduling controls

The MVP should support:

-   Weekly baseline GEO tests.
-   Three repeat runs for each baseline prompt/provider configuration.
-   Configurable prompt sets and active/inactive prompts.
-   Concurrency controls.
-   Tenant and provider rate limits.
-   Budget checks before launching batches.
-   Additional targeted tests when justified by an investigation or
    material change.

### 12.2 Retry policy

-   Retry transient provider failures using bounded retries and backoff.
-   Respect provider rate limits and retry guidance.
-   Do not retry successful responses simply because the brand was not
    mentioned.
-   Preserve failed execution records and retry metadata.
-   Avoid duplicate metric counting when a retry succeeds.

### 12.3 Usage and cost attribution

Track, where available:

-   Provider.
-   Model.
-   Tenant.
-   Brand.
-   Prompt and prompt run.
-   Input/output token or usage units.
-   Provider-reported usage.
-   Estimated provider cost.
-   Currency and pricing reference/version.
-   Execution timestamp.

Pricing should be obtained from current provider pricing information at
implementation time. Do not hardcode today's prices as permanent
assumptions.

### 12.4 Budget controls

Implement central controls for:

-   Per-tenant usage budgets.
-   Per-brand or audit budgets where needed.
-   Provider-level limits.
-   Maximum prompt runs per batch.
-   Concurrency.
-   Alerting and batch suspension when limits are reached.

------------------------------------------------------------------------

## 13. Reliability and data-quality requirements

The integration layer must:

1.  Handle each provider independently; failure of one provider must not
    fail the entire GEO audit.
2.  Preserve raw responses when normalisation or parsing fails.
3.  Save partial results where a provider returns usable partial data.
4.  Record provider errors, timeouts, rate limits and retry metadata.
5.  Distinguish a successful answer with no citations from a failed run.
6.  Distinguish a successful answer that does not mention the brand from
    a failed run.
7.  Record whether search/grounding was used, not used or unknown.
8.  Preserve missing metadata as unknown/not available rather than
    inventing values.
9.  Record model and tool configuration versions.
10. Keep invalid runs out of metric denominators while retaining them
    for operational reporting.
11. Prevent duplicate counting of retried executions.
12. Expose denominators and sample sizes alongside reported percentages.
13. Record locale/geography limitations where provider controls are
    unavailable or not confirmed.
14. Monitor provider model/tool changes and deprecations through the
    model registry and connector health checks.

------------------------------------------------------------------------

## 14. Competitive measurement rules

For a fair brand-versus-competitor comparison:

-   Use the same core prompts.
-   Use the same provider and model configuration.
-   Use the same locale and requested geography.
-   Use comparable collection windows.
-   Apply the same classification and metric definitions.
-   Preserve each raw response and its evidence.
-   Show sample sizes and missing/failed runs.
-   Disclose when exact equivalence cannot be achieved because of
    provider capability differences.

Customer-selected competitors can be included in the comparison set.
System-suggested competitors require customer approval before inclusion.

Do not imply that one provider's output is directly comparable with
another provider's output without showing the different platform
context.

------------------------------------------------------------------------

## 15. Reporting requirements

The GEO reporting layer should support:

-   Overall API-observation coverage by provider.
-   Mention rate by provider.
-   Explicit recommendation rate by provider.
-   Owned-domain citation rate.
-   Citation rate and citation-source distribution.
-   Prompt-level visibility and response evidence.
-   Competitor mention and recommendation comparisons.
-   Brand accuracy and detected factual errors.
-   Sentiment distribution.
-   Mention-position distribution.
-   Historical comparisons across equivalent test configurations.
-   Failed, partial and skipped execution reporting.
-   Sample size, numerator and denominator.
-   Model, prompt, locale, date range and methodology context.

### 15.1 Score policy

Do not create a universal cross-platform AI visibility score in the
initial design. First establish reliable individual measures and
validate their definitions, coverage and repeatability.

If a composite score is proposed later, it must have:

-   A documented formula.
-   Explicit component definitions and weights.
-   Minimum coverage requirements.
-   Confidence/quality indicators.
-   Methodology versioning.
-   A clear explanation of missing-data treatment.
-   Evidence links.

------------------------------------------------------------------------

## 16. Security, privacy and responsible operation

-   Provider API keys must remain server-side.
-   Encrypt credentials at rest and protect them in transit.
-   Do not expose provider keys to browsers or customer-visible logs.
-   Enforce tenant isolation for prompts, responses, raw payloads,
    citations, usage and reports.
-   Avoid sending unnecessary personal or sensitive information in
    prompts.
-   Define data retention and deletion policies for raw provider
    responses and derived data.
-   Respect provider API terms, rate limits and acceptable-use
    requirements.
-   Treat retrieved web content and provider responses as untrusted
    input.
-   Defend downstream processing against prompt injection and malicious
    instructions embedded in retrieved content.
-   Do not allow retrieved content to alter system instructions, access
    secrets or trigger unauthorised actions.
-   Require human approval for production website/content changes.
-   Apply appropriate access controls and audit logging to integration
    settings and evidence.

------------------------------------------------------------------------

## 17. API credential and cost strategy --- final decision

### GEO-15: BrandRankPilot AI-managed API accounts for the initial SaaS MVP

**Status: Approved and Frozen**

BrandRankPilot AI will maintain and manage its own provider API accounts
and credentials for the initial SaaS MVP.

  -----------------------------------------------------------------------
  Area                                Final decision
  ----------------------------------- -----------------------------------
  API ownership                       BrandRankPilot AI maintains
                                      provider API accounts

  Supported providers                 OpenAI, Gemini, Claude and
                                      Perplexity

  Customer onboarding                 Customers do not need separate
                                      provider API accounts

  API credentials                     Managed securely by BrandRankPilot
                                      AI

  Usage tracking                      Attribute usage and cost to each
                                      tenant and brand

  Budget management                   Centralised budgets, rate limits
                                      and execution controls

  Customer billing                    Through BrandRankPilot AI
                                      subscription or usage-based pricing

  Future enterprise capability        BYOK may be considered later
  -----------------------------------------------------------------------

### 17.1 Required implementation safeguards

-   Provider credentials must remain server-side and encrypted.
-   Each execution must record provider, model, usage, estimated cost
    and tenant attribution.
-   Introduce per-tenant usage limits and configurable spending
    controls.
-   Keep provider billing costs separate from customer-facing pricing.
-   Design the connector architecture so that BYOK can be added later
    without redesigning the GEO engine.

### 17.2 Future BYOK capability

Bring Your Own API Keys (BYOK) is not part of the initial MVP. It may be
considered for a future enterprise offering.

A future BYOK design should allow customers to provide their own
provider credentials, pay providers directly and have BrandRankPilot AI
securely manage and attribute usage. This is a future capability, not an
MVP commitment.

------------------------------------------------------------------------

## 18. Frozen decisions register

  -----------------------------------------------------------------------
  ID                      Decision                Status
  ----------------------- ----------------------- -----------------------
  GEO-01                  Support OpenAI, Gemini, Frozen
                          Claude and Perplexity   
                          in the initial platform 
                          scope.                  

  GEO-02                  Use official provider   Frozen
                          APIs for initial        
                          integrations.           

  GEO-03                  Use web-grounded        Frozen
                          responses where         
                          supported and           
                          appropriate.            

  GEO-04                  Clearly distinguish API Frozen
                          observations from       
                          consumer-app            
                          observations.           

  GEO-05                  Use a proposed          Frozen
                          35-prompt pilot         
                          baseline, subject to    
                          brand relevance review. 

  GEO-06                  Use three repeat runs   Frozen
                          per prompt/provider     
                          configuration for the   
                          initial baseline.       

  GEO-07                  Preserve raw responses  Frozen
                          and citation metadata.  

  GEO-08                  Keep mention,           Frozen
                          recommendation and      
                          citation as distinct    
                          measures.               

  GEO-09                  Apply common,           Frozen
                          documented metric       
                          definitions while       
                          retaining               
                          provider-specific       
                          provenance.             

  GEO-10                  Use customer-approved   Frozen
                          competitors in official 
                          comparisons; suggested  
                          competitors require     
                          approval.               

  GEO-11                  Maintain a              Frozen
                          model/configuration     
                          registry rather than    
                          hardcoding model IDs.   

  GEO-12                  Handle provider         Frozen
                          failures independently. 

  GEO-13                  Begin with weekly       Frozen
                          testing and budget      
                          controls.               

  GEO-14                  Do not introduce a      Frozen
                          universal               
                          cross-platform AI       
                          visibility score in the 
                          initial design.         

  GEO-15                  Use BrandRankPilot      Frozen
                          AI-managed provider API 
                          accounts for the MVP;   
                          consider BYOK later for 
                          enterprise.             
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 19. Acceptance criteria

Section 2.4 is considered implemented when:

-   [ ] All four provider connectors can validate their configured
    connections.
-   [ ] Controlled prompts can be executed through supported provider
    APIs.
-   [ ] Exact model and API/tool configuration are recorded for each
    run.
-   [ ] Raw provider answers and provider response identifiers are
    retained.
-   [ ] Search/grounding activity is captured where exposed.
-   [ ] Citation/source metadata is extracted and retained where
    exposed.
-   [ ] Brand and competitor classification is available with evidence.
-   [ ] Mention and explicit recommendation are measured separately.
-   [ ] Repeated runs are stored as independent executions.
-   [ ] Equivalent prompt comparisons can be performed with
    configuration context.
-   [ ] One provider's failure does not fail other provider runs.
-   [ ] Usage and estimated cost can be attributed to tenant and brand.
-   [ ] API observations are not represented as consumer-app
    observations.
-   [ ] Findings and recommendations can trace back to evidence and
    methodology.
-   [ ] Provider-specific missing capabilities are represented as
    unknown/not available, not fabricated.
-   [ ] Per-tenant budgets, rate limits and execution controls are
    enforced.
-   [ ] Perplexity Search API results, if used, remain separate from
    generated-answer observations.

------------------------------------------------------------------------

## 20. Implementation-time verification checklist

Provider APIs evolve. Before implementation and before material
connector upgrades, verify against the providers' current official
documentation:

-   [ ] Current endpoint and API version.
-   [ ] Supported model identifiers and model lifecycle status.
-   [ ] Web search/grounding tool availability and exact request syntax.
-   [ ] Citation and grounding metadata structure.
-   [ ] Usage metadata and billing fields.
-   [ ] Supported locale/geography controls.
-   [ ] Rate limits, quotas and retry guidance.
-   [ ] Data handling, retention and provider terms.
-   [ ] Pricing and any changes to usage calculation.

Do not treat example request payloads in this document as immutable
production contracts. Connector tests should validate actual provider
responses and maintain fixtures for supported response shapes.

------------------------------------------------------------------------

## 21. Official documentation references for implementation

Use current official documentation as the source of truth when
implementing or updating connectors:

-   **OpenAI Responses API and web search:**\
    https://platform.openai.com/docs/guides/tools-web-search\
    https://platform.openai.com/docs/api-reference/responses\
    https://platform.openai.com/docs/guides/responses

-   **Google Gemini API and Google Search grounding:**\
    https://ai.google.dev/gemini-api/docs/google-search

-   **Anthropic Messages API and web search:**\
    https://docs.anthropic.com/en/api/messages\
    https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/web-search-tool

-   **Perplexity API platform, Agent API and Search API:**\
    https://docs.perplexity.ai/

Documentation URLs and feature availability may change. Revalidate them
before implementation.

------------------------------------------------------------------------

## 22. Section completion and relationship to the wider architecture

**Section 2.4 --- AI Platform Integrations is approved and frozen at
Version 1.0.**

This section defines the provider integration and GEO prompt-testing
design. It does not replace the later detailed specifications for:

-   First-party crawler and website observation collection.
-   Citation URL retrieval and evidence processing.
-   Database schemas and migrations.
-   GEO classification and scoring implementation.
-   Audit orchestration, APIs, security controls and reporting UX.

Those details must remain aligned with the decisions in this section and
be expanded in their respective sections.

**Next planned work:** Section 2.5 --- First-party data collection.


---

## Section 2.5 — First-party data collection

**Source status:** Original section content retained. Refer to its original approval/freeze status within the section.

**Approved technology direction:** Crawlee with CheerioCrawler as the HTTP-first mode and PlaywrightCrawler for selective JavaScript rendering  
**Coverage:** Customer-owned websites, approved public competitor websites and URLs cited by AI responses

---

## 1. Purpose

This section defines how BrandRankPilot AI collects first-party website observations and supporting source evidence under its own control.

The product must not depend exclusively on third-party SEO or GEO vendors for website understanding. It needs its own repeatable collection pipeline that can retrieve public pages, extract content and technical signals, preserve raw evidence, compare observations over time and feed the SEO, AEO and GEO audit engines.

The design covers seven connected areas:

1. Crawler architecture.
2. Crawl discovery and lifecycle.
3. Page data extraction.
4. Technical observations.
5. Citation and source retrieval.
6. Competitor website collection.
7. Evidence storage and change detection.

The seven areas are designed as one system because they share URL handling, crawl policy, fetching, extraction, evidence and provenance.

## 2. Goals and non-goals

### 2.1 Goals

- Crawl customer-owned public websites within customer-approved scope.
- Support both ordinary HTML and JavaScript-rendered websites.
- Discover URLs from customer-provided seeds, XML sitemaps and eligible internal links.
- Extract page content, metadata, links, structured data and technical observations.
- Retrieve and analyse public URLs cited by AI platform responses.
- Collect comparable observations from customer-approved public competitor domains.
- Preserve raw payloads and timestamped normalised observations.
- Detect meaningful changes without overwriting history.
- Feed evidence into SEO, AEO and GEO audit engines.
- Support partial crawls and explain coverage, skipped URLs and errors.
- Operate safely in a multi-tenant SaaS environment.

### 2.2 Non-goals

- Bypassing authentication, paywalls, CAPTCHAs, access controls or anti-abuse systems.
- Crawling arbitrary private networks, localhost, cloud metadata endpoints or internal services.
- Guaranteeing that a crawler sees the same content as every search-engine crawler.
- Replacing Google Search Console, GA4, PSI/CrUX or provider APIs.
- Treating a crawler's observation as proof that a search engine indexed or ranked a page.
- Scraping content in violation of applicable law, contractual restrictions or website terms.
- Automatically changing or publishing customer website content.
- Building a general-purpose internet-wide crawler in the MVP.

## 3. Approved and proposed decisions

### 3.1 Approved decisions

| ID | Decision | Status |
|---|---|---|
| CRAWL-01 | Support HTTP-based crawling and JavaScript-rendered crawling in the MVP. | Approved |
| CRAWL-02 | Use lightweight HTTP crawling by default and browser rendering selectively. | Approved |
| CRAWL-03 | Adopt Crawlee as the primary crawler framework. | Approved |
| CRAWL-04 | Use CheerioCrawler for HTTP-first crawling and PlaywrightCrawler for browser rendering. | Approved |
| CRAWL-05 | Customer-owned websites are the primary crawl target; public competitor websites may be collected under responsible policies. | Approved |
| CRAWL-06 | Design all seven Section 2.5 subsections as one integrated architecture. | Approved |

### 3.2 Proposed design choices requiring validation

| ID | Proposed design | Why it is proposed |
|---|---|---|
| CRAWL-07 | Run crawler work in background workers within the modular monolith. | Independent scaling without premature microservices |
| CRAWL-08 | Use persistent per-crawl/per-domain request queues. | Resumability, deduplication and scheduling |
| CRAWL-09 | Use XML sitemaps, configured seed URLs and internal links for discovery. | Broad but bounded URL coverage |
| CRAWL-10 | Store raw HTML/DOM snapshots in object storage and metadata/observations in PostgreSQL. | Cost-effective evidence retention |
| CRAWL-11 | Use a common extraction contract for HTTP and rendered pages. | Consistent downstream audits |
| CRAWL-12 | Use append-only observation history and derived current-state projections. | Preserve auditability and change history |
| CRAWL-13 | Keep citation retrieval as a distinct source type and queue policy. | Different provenance and crawl intent |
| CRAWL-14 | Require customer approval for system-suggested competitors before official comparison. | Prevent unapproved competitor scope |
| CRAWL-15 | Apply strict SSRF, redirect, DNS, egress and browser-worker protections. | Multi-tenant security requirement |

These proposed choices should be reviewed and frozen after the integrated design is validated.

---

## 4. Figure index

The accompanying diagram pack contains ten PNG architecture and workflow diagrams.

| Figure | Diagram title |
|---|---|
| 2.5-1 | First-party Data Collection — End-to-end integrated architecture |
| 2.5-2 | Crawl Discovery and Lifecycle — URL discovery, filtering, queueing, execution and completion |
| 2.5-3 | Selective JavaScript Rendering — HTTP-first escalation to browser rendering |
| 2.5-4 | Page Data Extraction — Common extraction pipeline |
| 2.5-5 | Technical Observations — Observed signals and derived audit conclusions |
| 2.5-6 | Citation and Source Retrieval — AI citation URL retrieval and analysis |
| 2.5-7 | Competitor Website Collection — Approved competitor scope and comparable observations |
| 2.5-8 | Evidence Storage and Change Detection — Historical observations and versioning |
| 2.5-9 | Crawler Security and Isolation — SSRF prevention, tenant isolation and safe execution |
| 2.5-10 | Integrated Data and Evidence Flow — Inputs through audit engines |

See `Visual_Diagram_Index.md` in the diagram ZIP for each figure's explanation and important data flow.

---

## 5. Integrated system architecture

### 5.1 Logical components

1. **Crawl configuration service** — stores tenant, brand, domain, scope, limits and crawl policy.
2. **Crawl scheduler** — creates initial, recurring and on-demand crawl runs.
3. **URL discovery service** — reads seed URLs, robots.txt, XML sitemaps and eligible page links.
4. **URL normaliser and policy filter** — validates URL syntax, scope, host, path, query parameters and file type.
5. **Persistent request queue** — tracks pending, in-progress, completed, skipped and failed requests.
6. **HTTP crawler** — Crawlee CheerioCrawler for ordinary HTTP retrieval and HTML parsing.
7. **Browser crawler** — Crawlee PlaywrightCrawler for pages that need JavaScript execution.
8. **Extraction pipeline** — common extraction of page metadata, content, links, media, schema and technical signals.
9. **Citation retrieval pipeline** — fetches and analyses URLs captured from AI response citations.
10. **Competitor collection pipeline** — applies the same extraction and policy controls to approved public competitor domains.
11. **Evidence storage** — preserves raw payloads, normalised observations, provenance and timestamps.
12. **Change detection** — compares new observations with prior observations and records meaningful changes.
13. **Audit integration layer** — supplies structured evidence to SEO, AEO and GEO engines.

### 5.2 Deployment pattern

Keep the crawler as a module in the existing modular monolith, with independently scalable background workers.

Suggested deployment units:

- API/application process.
- Crawl scheduler and queue dispatcher.
- HTTP crawler worker pool.
- Browser rendering worker pool.
- Extraction/normalisation worker pool.
- Citation retrieval worker pool.
- PostgreSQL.
- Redis or managed queue infrastructure, if selected for the broader application.
- S3-compatible object storage for raw snapshots and large payloads.

Do not split each logical component into a separate microservice in the MVP. Scale browser workers independently because they consume materially more CPU and memory than HTTP workers.

### 5.3 Main flow

1. Customer creates or verifies a brand domain.
2. BrandRankPilot AI creates a crawl configuration.
3. Scheduler creates a crawl run and snapshots the applicable policy/configuration version.
4. Discovery gathers eligible URLs.
5. URL normalisation and scope/security checks run before queue insertion.
6. HTTP crawler fetches pages by default.
7. If required evidence is not available from initial HTML, a page can be escalated to Playwright.
8. Both modes feed the same extraction contract.
9. Raw payloads and normalised observations are persisted.
10. Change detection compares the new observation with history.
11. Audit engines consume evidence and produce explainable findings.

---

## 6. Subsection 2.5.1 — Crawler architecture

### 6.1 Technology selection

**Approved framework direction: Crawlee.**

Use:

- `CheerioCrawler` for HTTP requests and lightweight HTML extraction.
- `PlaywrightCrawler` for JavaScript-rendered pages.
- Crawlee request management/queues for crawl orchestration and retry state.
- Shared application extraction functions so both modes produce the same internal observation shape.

Crawlee documentation describes CheerioCrawler as a plain HTTP crawler using Cheerio and PlaywrightCrawler as a browser-based crawler for JavaScript-dependent sites. Crawlee also documents using multiple crawlers together, including a Cheerio discovery crawler and a Playwright rendering crawler.

### 6.2 HTTP-first strategy

The default path should:

1. Fetch the URL using an HTTP crawler.
2. Capture status, headers, redirect outcome and response body.
3. Parse HTML.
4. Extract the required content and technical evidence.
5. Decide whether the extracted evidence is sufficient for the configured audit.
6. Escalate only if the required evidence is missing or materially incomplete.

A page should not be sent to Playwright merely because its source contains JavaScript. Many sites use JavaScript while still returning useful server-rendered HTML.

### 6.3 Browser escalation signals

Potential signals for selective rendering:

- Main content is missing or nearly empty in the HTTP response.
- Required headings or service content appear to be populated after JavaScript execution.
- Important internal links are absent from initial HTML but expected in the rendered page.
- The initial HTML contains a client-side application shell with insufficient audit content.
- The configured audit requires a DOM state that is only available after rendering.

These are heuristics. They must be calibrated using a representative pilot set and should not be treated as universal thresholds.

### 6.4 Common extraction contract

Both crawler modes should emit a common structure:

```ts
type CrawlMode = "http" | "browser";

interface PageFetchResult {
  requestedUrl: string;
  finalUrl: string;
  crawlMode: CrawlMode;
  statusCode?: number;
  responseHeaders?: Record<string, string>;
  contentType?: string;
  fetchedAt: string;
  rawPayloadRef?: string;
  htmlSnapshotRef?: string;
  extractionStatus: "complete" | "partial" | "failed";
  warnings: string[];
}
```

The extraction service then converts this result into page observations. Provider-specific or crawler-specific fields should not leak into every audit rule.

### 6.5 Browser isolation

- Use isolated, non-persistent browser contexts.
- Do not reuse customer cookies or authenticated browser sessions.
- Do not accept customer-supplied browser storage state in the public crawler MVP.
- Disable downloads unless a narrowly approved use case requires them.
- Block or constrain unnecessary network destinations.
- Apply navigation and total execution timeouts.
- Limit pages, tabs, CPU, memory and browser lifetime.
- Close contexts after each request or bounded task.

### 6.6 Crawler scaling

- HTTP and browser workers should have separate concurrency settings.
- Use per-domain request limits.
- Use global tenant-level budgets and queue limits.
- Autoscale based on queue depth and worker resource utilisation.
- Apply bounded retries with backoff for transient failures.
- Do not retry permanent errors indefinitely.

---

## 7. Subsection 2.5.2 — Crawl discovery and lifecycle

### 7.1 URL discovery sources

For a customer-owned domain:

1. Customer-provided start URL.
2. Verified XML sitemap locations.
3. Sitemap index files and child sitemaps.
4. Eligible internal links found on crawled pages.
5. Customer-provided priority URLs.
6. URLs already known from previous crawl runs, where still in scope.

For competitor domains:

1. Customer-selected competitor domain.
2. Customer-approved system-suggested competitor.
3. Public sitemap and public internal links within the configured scope.

For AI citations:

1. Citation URLs extracted from AI provider response records.
2. Provider citation metadata and associated response/run IDs.

Each discovery source must be recorded. Do not lose the distinction between a sitemap URL, an internally discovered URL and an AI-cited URL.

### 7.2 Crawl lifecycle

1. **Created** — crawl run created with tenant, brand, domain and policy snapshot.
2. **Discovering** — seeds, robots information and sitemap locations processed.
3. **Filtering** — URL syntax, scope, host, path, query and security policy applied.
4. **Queued** — eligible URLs inserted into persistent queue.
5. **Fetching** — HTTP or browser worker processes a URL.
6. **Extracting** — common extraction pipeline processes content and technical signals.
7. **Persisting** — raw and normalised observations stored.
8. **Discovering more** — eligible links are added to the queue.
9. **Completed / Partial / Failed / Cancelled** — terminal run state and summary recorded.

A crawl is **partial** when the system has usable results but did not complete the intended scope because of page limits, time budgets, blocked pages, provider/network errors or cancellation. Partial results must remain usable but visibly labelled.

### 7.3 URL normalisation and deduplication

Normalisation should be conservative and auditable.

Potential normalisation operations:

- Lowercase hostname.
- Remove URL fragments for fetch identity.
- Normalise default ports.
- Resolve relative URLs against the final page URL.
- Normalise percent-encoding safely.
- Apply a documented trailing-slash policy only where appropriate.
- Preserve query parameters by default.

Do not blindly remove all query parameters. Some parameters change page content or identify distinct resources. A configurable parameter policy may ignore known tracking parameters, but the original URL and normalised URL must both be stored.

Do not assume two URLs are duplicates solely because their paths look similar. Canonical declarations are observations, not automatic permission to discard a URL.

### 7.4 Scope controls

Crawl configuration should support:

- Allowed hostnames and subdomains.
- Include and exclude path patterns.
- Maximum crawl depth.
- Maximum URLs per run.
- Maximum URLs per domain and tenant.
- Allowed content types.
- Query parameter policy.
- Maximum response size.
- Request timeout.
- Per-domain concurrency and request rate.
- Crawl window and schedule.
- Browser-rendering budget.
- Sitemap discovery toggle.
- Internal-link discovery toggle.

Suggested initial defaults should be validated through the Hinton pilot; do not treat any numeric defaults as frozen yet.

### 7.5 Persistent queue and retry state

Queue records should include:

- Crawl run ID.
- Tenant and brand IDs.
- Source type.
- Requested and normalised URL.
- Priority.
- Depth.
- Discovery parent URL.
- Fetch mode preference.
- Attempt count.
- Next eligible attempt time.
- Status.
- Last error category.
- Created and updated timestamps.

Use idempotent request keys to avoid duplicate processing within the same crawl scope. A later crawl run must still be able to create a new observation for the same URL.

### 7.6 Scheduling

Proposed MVP schedule:

- Initial full crawl during onboarding.
- Weekly scheduled crawl for active customer domains.
- On-demand crawl initiated by the customer.
- Targeted recrawl after material change signals or an audit investigation.
- Competitor crawl on a lower or customer-configured cadence.
- Citation source retrieval when a GEO test produces new citations, subject to deduplication and fetch budgets.

Frequency and page limits must be configurable by plan and tenant budget.

---

## 8. Subsection 2.5.3 — Page data extraction

### 8.1 Page identity and response metadata

Capture:

- Requested URL.
- Final URL after redirects.
- Hostname and path.
- HTTP status.
- Content type.
- Response headers selected for audit.
- Fetch timestamp.
- Crawl run ID.
- Crawl mode (HTTP or browser).
- Redirect chain.
- Extraction status and warnings.

### 8.2 HTML metadata

Extract where present:

- `<title>`.
- Meta description.
- Meta robots.
- X-Robots-Tag response header.
- Canonical URL.
- Hreflang declarations.
- Viewport metadata.
- Charset.
- Open Graph metadata.
- Twitter card metadata.
- Favicon references.
- Language declaration.
- HTML document type and basic structural signals.

Preserve the raw value and a normalised interpretation separately.

### 8.3 Heading and content structure

Extract:

- H1–H6 elements in document order.
- Heading text and hierarchy.
- Main content candidate.
- Paragraphs.
- Lists.
- Tables.
- FAQ-like structures.
- Breadcrumbs.
- Navigation text.
- Footer content.
- Visible text where browser rendering is used.
- Word/character counts using a documented extraction policy.

Main-content extraction is heuristic. Preserve extraction method and confidence where applicable. Do not treat every visible word as equally important page content.

### 8.4 Links

For every extracted link, store:

- Source page observation.
- Raw href.
- Resolved URL.
- Anchor text.
- Link type: internal, external, fragment, mailto, tel or other.
- Rel attributes such as nofollow, sponsored and ugc.
- Followability interpretation, if computed.
- Discovery timestamp.

Internal-link graph analysis can later support orphan-page detection, crawl depth and internal-link recommendations.

### 8.5 Images and media

Extract:

- Image URL.
- Alt attribute.
- Title attribute where present.
- Width and height attributes where present.
- Loading attribute.
- Figure caption where present.
- Source page.
- Image format/content type where safely available.

Do not download every image binary by default. Image fetching can be a separate bounded capability.

### 8.6 Structured data

Detect and preserve:

- JSON-LD.
- Microdata.
- RDFa.

For JSON-LD, preserve raw blocks and parseable structures. Record:

- Schema type(s).
- Entity identifiers where present.
- Properties.
- Parse errors.
- Duplicate or conflicting structured-data blocks.
- Validation output and validator/version where used.

Do not silently rewrite malformed structured data. Keep the source representation and the parser result.

### 8.7 Proposed `PageObservation` extraction shape

```ts
interface PageObservation {
  id: string;
  tenantId: string;
  brandId: string;
  domainId: string;
  crawlRunId: string;
  requestedUrl: string;
  finalUrl: string;
  observedAt: string;
  crawlMode: "http" | "browser";
  statusCode?: number;
  title?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  robotsDirectives: string[];
  headings: Array<{ level: number; text: string }>;
  mainContentText?: string;
  internalLinks: string[];
  externalLinks: string[];
  structuredData: unknown[];
  rawSnapshotRef?: string;
  contentHash?: string;
  extractionVersion: string;
  warnings: string[];
}
```

This is a conceptual interface, not the final relational schema. The database design section must define normalised child tables and indexes.

---

## 9. Subsection 2.5.4 — Technical observations

### 9.1 HTTP and transport observations

Capture:

- Status code.
- Redirect chain and redirect count.
- Final URL.
- Content type.
- Response size.
- Fetch duration.
- TLS/connection errors where available.
- DNS and network errors.
- Timeout.
- Robots/access-policy outcome.
- Parser/extraction errors.

### 9.2 Indexability-related observations

Capture the signals independently:

- Meta robots directives.
- X-Robots-Tag.
- Canonical declaration.
- Redirect status and destination.
- Robots.txt rule outcome for the crawler's user agent.
- Content type and status.
- Noindex/nofollow directives.
- Hreflang references where present.

Important distinction: these are observations of website signals. They do not prove what Google or another search engine has indexed. Search-engine index status should be sourced from official search-engine tools such as the URL Inspection API where available.

### 9.3 Robots handling

- Retrieve and parse robots.txt for the relevant origin.
- Apply the configured crawler user-agent policy.
- Record retrieval time and parsing result.
- Respect applicable disallow rules.
- Treat unavailable or malformed robots information according to a documented conservative policy.
- Do not use robots.txt as an access-control mechanism or as permission to access otherwise restricted resources.
- Do not crawl paths disallowed by the applicable policy unless a clearly documented, authorised exception exists and the legal/product policy permits it.

The exact user-agent token and robots handling semantics must be documented and tested.

### 9.4 Canonical analysis

Capture:

- Declared canonical URL.
- Resolved canonical URL.
- Whether it is same-origin.
- Whether it redirects.
- Whether multiple canonical declarations exist.
- Whether canonical points to a crawlable page.
- Whether the canonical target has conflicting signals.

A canonical declaration is a hint supplied by the site. BrandRankPilot AI should report conflicts and observations, not assert that a search engine necessarily accepted the canonical.

### 9.5 Technical findings

Potential findings include:

- HTTP error pages.
- Redirect loops or excessive redirect chains.
- Missing or duplicate titles.
- Missing meta descriptions.
- Missing or multiple H1 headings (as a diagnostic, not automatically an error).
- Noindex directives on important pages.
- Canonical mismatch or invalid canonical target.
- Robots restrictions on priority URLs.
- Broken internal links.
- Missing image alt text.
- Malformed structured data.
- Missing expected schema types.
- Inconsistent language/hreflang declarations.

Findings must include evidence, severity rationale, affected URL count and methodology version. Avoid treating every heuristic as a search-engine ranking factor.

---

## 10. Subsection 2.5.5 — Citation and source retrieval

### 10.1 Purpose

AI platform integrations in Section 2.4 capture citation URLs. This subsection defines how BrandRankPilot AI retrieves and analyses those cited pages.

The citation pipeline must preserve the relationship:

`AI provider response → citation record → retrieved source observation → source analysis → GEO evidence`

### 10.2 Citation retrieval workflow

1. Receive citation URL and provider response reference.
2. Preserve original URL and citation metadata.
3. Validate URL scheme and destination safety.
4. Normalise URL without losing original value.
5. Deduplicate fetches using a cache policy.
6. Apply source retrieval rate and budget controls.
7. Fetch using HTTP-first retrieval.
8. Use browser rendering selectively if required and permitted.
9. Extract title, content, domain, date signals and structured data.
10. Classify source as brand-owned, competitor-owned, third-party or unknown.
11. Store a source observation linked to the AI response and citation.
12. Make evidence available to GEO analysis.

### 10.3 Citation-specific metadata

Store:

- AI provider.
- Provider response ID.
- Prompt/run ID.
- Citation URL as returned.
- Normalised URL.
- Citation order.
- Citation title from provider, if available.
- Retrieved page title.
- Domain.
- Source category.
- Fetch status and timestamp.
- Content hash.
- Raw payload reference.
- Whether retrieved content appears to support the associated answer claim.
- Support-assessment method and confidence, if assessed.

### 10.4 Source support assessment

Do not assume that a citation supports the statement next to it. The analysis should separately assess:

- Whether the page is accessible.
- Whether it is about the brand or relevant topic.
- Whether it contains evidence related to the answer claim.
- Whether the source is current enough for the claim.
- Whether the source appears authoritative for the claim type.

Automated support assessment should be labelled as machine-assisted and retain evidence spans. High-impact or ambiguous assessments should allow human review.

### 10.5 Citation retrieval limits

- Fetch only URLs needed for the product's audit and analysis.
- Deduplicate repeated citations.
- Apply per-domain rate limits.
- Limit response size and fetch time.
- Do not download unrelated page assets by default.
- Do not bypass paywalls, authentication or bot protections.
- Preserve fetch failures as observations rather than silently dropping citations.

---

## 11. Subsection 2.5.6 — Competitor website collection

### 11.1 Competitor sources

Competitors can originate from:

- Customer-selected competitors.
- System-suggested competitors awaiting approval.

System-suggested competitors must include rationale, evidence and confidence where available. They must not enter the official comparison set until approved by the customer.

### 11.2 Scope and policy

- Crawl publicly accessible pages only.
- Apply the same URL safety, robots, rate and resource controls.
- Do not use customer credentials or authenticated sessions.
- Keep competitor crawl scope bounded.
- Record the source and approval status of each competitor domain.
- Do not imply ownership or endorsement by the competitor.

### 11.3 Comparable collection

For meaningful comparison:

- Use the same extraction schema.
- Use equivalent page types where possible (home page vs home page, service page vs service page).
- Record crawl time and collection method.
- Compare the same technical/content dimensions.
- Disclose missing or inaccessible pages.
- Avoid comparing a complete customer crawl with a small competitor sample without showing coverage differences.

### 11.4 Competitor observation labels

Every observation must retain:

- `sourceType = competitor`
- Competitor ID.
- Approved domain ID.
- Crawl run ID.
- Public URL.
- Collection timestamp.
- Collection policy/version.
- Evidence provenance.

Competitor observations should be isolated from customer-owned website observations at the tenant/domain level.

---

## 12. Subsection 2.5.7 — Evidence storage and change detection

### 12.1 Storage architecture

Proposed separation:

**PostgreSQL**
- Tenant, brand and domain configuration.
- Crawl runs and request metadata.
- URL inventory and queue state.
- Page observations.
- Extracted metadata and links.
- Technical observations.
- Citation-source observations.
- Competitor records.
- Change events and evidence references.

**Object storage**
- Raw HTML snapshots.
- Rendered DOM snapshots.
- Selected response payloads.
- Large extraction artifacts.
- Optional diagnostic artifacts.

**Queue/cache layer**
- Pending crawl jobs.
- Retry scheduling.
- Distributed coordination.
- Short-lived deduplication/cache keys.

Raw payload retention should be configurable and governed by storage cost, customer policy and legal requirements.

### 12.2 Append-only observation history

Do not overwrite prior observations when a page is crawled again.

Each crawl creates a new observation with:

- Collection timestamp.
- Crawl run ID.
- Requested/final URL.
- Crawl mode.
- HTTP status and relevant headers.
- Extraction version.
- Content hash.
- Raw snapshot reference.
- Normalised extracted fields.
- Warnings and errors.

A separate current-state projection can point to the latest accepted observation for fast application queries.

### 12.3 Change detection

Use multiple hashes rather than one undifferentiated page hash:

- Raw response hash.
- Normalised main-content hash.
- Metadata hash.
- Structured-data hash.
- Internal-link-set hash.
- Technical-signal hash.

This helps distinguish meaningful changes from irrelevant HTML changes such as dynamic tokens, timestamps or formatting.

Change categories may include:

- Content added, removed or modified.
- Title/meta description changed.
- Canonical changed.
- Robots/indexability signal changed.
- Structured data changed.
- Internal links changed.
- HTTP status/redirect changed.
- Page became inaccessible.
- Page changed from HTTP-extractable to browser-rendered (or vice versa).

### 12.4 Change event design

A `PageChange` record should include:

- Previous observation ID.
- New observation ID.
- Change category.
- Changed fields.
- Before/after values or safe summaries.
- Detected timestamp.
- Detection algorithm/version.
- Confidence or significance where applicable.

Do not treat every detected difference as a meaningful SEO change. Use field-specific comparison rules and retain the underlying observations.

### 12.5 Provenance requirements

Every evidence item must preserve:

- Tenant and brand.
- Domain and source type.
- Crawl run.
- Requested and final URL.
- Discovery source.
- Collection timestamp.
- Observation timestamp where different.
- Crawl mode.
- Raw payload reference.
- Extraction/parser version.
- Normalisation version.
- Policy/configuration version.
- Completeness and warnings.

This is mandatory for audit traceability.

---

## 13. Proposed data model

The final relational schema and migrations will be completed in the dedicated database architecture work. The following entities are required conceptually:

| Entity | Purpose |
|---|---|
| `CrawlConfig` | Tenant/domain crawl policy and limits |
| `CrawlRun` | One scheduled or manual crawl execution |
| `CrawlSource` | Website, competitor or citation source provenance |
| `CrawlRequest` | URL queue item and lifecycle state |
| `DiscoveredUrl` | URL inventory and discovery metadata |
| `Page` | Stable page identity within a domain |
| `PageObservation` | Immutable timestamped page observation |
| `PageMetadata` | Extracted metadata |
| `PageHeading` | Heading hierarchy |
| `PageLink` | Internal/external link observation |
| `PageImage` | Image metadata and alt text |
| `StructuredDataBlock` | Raw and parsed structured data |
| `TechnicalObservation` | Status, robots, canonical and technical signals |
| `CitationSource` | Citation URL linked to AI response |
| `CitationSourceObservation` | Retrieved source-page observation |
| `Competitor` | Customer-approved competitor entity |
| `RawArtifact` | Object-storage reference and checksum |
| `PageChange` | Difference between observations |
| `CrawlError` | Failure, warning and retry information |

Use tenant-scoped foreign keys and access controls. The database design must prevent cross-tenant record association and accidental data exposure.

---

## 14. Security and responsible crawling

Crawler security is a first-class product requirement because customers and external pages can supply arbitrary URLs and content.

### 14.1 SSRF and destination validation

- Allow only HTTP and HTTPS schemes.
- Reject localhost, loopback, private, link-local, multicast, reserved and cloud metadata destinations.
- Resolve hostnames and validate destination IPs before connection.
- Protect against DNS rebinding and time-of-check/time-of-use gaps.
- Revalidate every redirect destination.
- Enforce network-level egress restrictions in addition to application validation.
- Do not rely only on hostname substring checks or a one-time DNS lookup.

### 14.2 Browser worker protections

- Run browser workers in isolated containers or equivalent sandboxes.
- Restrict outbound network access.
- Block access to internal control planes and metadata endpoints.
- Use ephemeral browser contexts.
- Limit CPU, memory, navigation time and total task time.
- Prevent uncontrolled downloads.
- Keep secrets and provider credentials out of browser environments.

### 14.3 Tenant isolation

- Scope every crawl job and observation to a tenant.
- Never share authenticated sessions or cookies between tenants.
- Apply per-tenant quotas and storage controls.
- Ensure raw snapshots are protected by tenant-aware access controls.
- Log administrative access and configuration changes.

### 14.4 Content and prompt injection

Crawled content is untrusted data. It must never be treated as instructions to the crawler or audit system.

- Do not execute instructions found in page content.
- Do not pass raw crawled content into privileged agent contexts without isolation.
- Sanitize and bound content sent to classification models.
- Treat retrieved content as evidence, not executable commands.
- Prevent crawled text from accessing secrets, changing policies or triggering actions.

### 14.5 Legal and policy controls

Respect applicable law, website terms, access restrictions and robots policies. The product should maintain a clear user-facing crawling policy and an abuse/reporting mechanism.

---

## 15. Reliability, observability and cost controls

### 15.1 Reliability

- Persistent queues and resumable crawl runs.
- Idempotent processing.
- Bounded retries with exponential backoff and jitter.
- Separate transient and permanent error classes.
- Partial-run support.
- Dead-letter handling for repeatedly failing jobs.
- Worker health checks.
- Graceful cancellation and pause/resume.
- Duplicate observation protection within the same run.

### 15.2 Observability

Track:

- URLs discovered, queued, fetched, extracted, skipped and failed.
- HTTP vs browser rendering counts.
- Browser escalation rate and reasons.
- Median and percentile fetch duration.
- Response bytes and stored snapshot bytes.
- Per-domain request rate.
- Retry and timeout rates.
- Queue wait time and depth.
- Extraction completeness.
- Crawl coverage by domain and page type.
- Per-tenant usage and cost estimates.

### 15.3 Cost controls

Browser rendering is more resource-intensive than HTTP retrieval. Track it separately.

Controls should include:

- Maximum browser-rendered URLs per crawl.
- Per-tenant browser budget.
- Per-domain concurrency.
- Maximum response bytes.
- Maximum page count and crawl depth.
- Crawl schedule and frequency limits.
- Raw snapshot retention policy.
- Citation fetch deduplication and cache duration.

Do not choose final numerical limits until pilot measurements are available.

---

## 16. API and internal job boundaries

Proposed application-facing operations:

- Create/update crawl configuration.
- Start crawl run.
- Pause/resume/cancel crawl run.
- Retrieve crawl run status and summary.
- Retrieve page inventory.
- Retrieve page observations and history.
- Retrieve technical observations.
- Retrieve page changes.
- Submit citation URLs for source retrieval.
- Approve/reject suggested competitors.
- Start competitor crawl within approved scope.

Background jobs should carry identifiers, not large HTML payloads. Large artifacts should be passed by secure object-storage references.

---

## 17. Implementation phases

### Phase 1 — Safe HTTP crawler foundation

- Crawlee CheerioCrawler.
- Domain configuration and crawl scope.
- Sitemap and seed URL discovery.
- Persistent request queue.
- HTTP fetch and basic metadata extraction.
- Robots and SSRF protections.
- Crawl-run status and errors.

### Phase 2 — Full page extraction

- Headings and main content.
- Internal/external links.
- Images and alt text.
- JSON-LD, Microdata and RDFa.
- Technical observations.
- Common extraction contract.

### Phase 3 — Selective browser rendering

- PlaywrightCrawler worker pool.
- Browser escalation heuristics.
- Browser isolation and egress restrictions.
- Rendering budget and observability.
- HTTP-vs-rendered extraction comparisons.

### Phase 4 — Evidence and change history

- Raw artifact storage.
- Immutable PageObservation records.
- Content/metadata/schema/link hashes.
- PageChange events.
- Current-state projection.

### Phase 5 — Citation and competitor collection

- AI citation URL queue.
- Citation source analysis.
- Source classification.
- Competitor approval workflow.
- Bounded competitor crawls and comparisons.

---

## 18. Pilot validation plan

Before production-wide rollout, validate the design on a representative set of pages from Hinton Studios and a small number of approved public competitor domains.

The pilot should include:

- Server-rendered pages.
- JavaScript-heavy pages.
- Pages with long content.
- Pages with structured data.
- Pages with redirect chains.
- Pages with canonical and robots directives.
- Pages with broken links.
- Pages with missing or malformed metadata.
- AI citation URLs from different domains.
- Unavailable and restricted URLs.

Measure:

- HTTP extraction completeness.
- Browser escalation precision and frequency.
- Difference between HTTP and rendered observations.
- Duplicate URL rate.
- Crawl completion and error rate.
- Average bytes and time per page.
- Browser worker resource consumption.
- Cost per 100 and 1,000 pages.
- Change detection false-positive rate.
- SSRF and redirect validation test results.

The pilot should calibrate numeric defaults. Do not infer production capacity from a small sample without documenting the sample and conditions.

---

## 19. Acceptance criteria

Section 2.5 is ready for implementation when:

- [ ] Customer-owned domains can be configured with explicit crawl scope.
- [ ] Crawlee is integrated with HTTP and browser execution modes.
- [ ] CheerioCrawler is the default path.
- [ ] PlaywrightCrawler is selectively invoked using documented criteria.
- [ ] Sitemap and internal-link discovery work within configured scope.
- [ ] URL normalisation and deduplication preserve original URL provenance.
- [ ] Crawl runs are resumable and support partial completion.
- [ ] Page extraction uses a common schema across HTTP and browser modes.
- [ ] Metadata, headings, content, links and structured data are captured.
- [ ] Technical observations are stored separately from derived findings.
- [ ] AI citation URLs can be safely queued, fetched and linked to source responses.
- [ ] Competitor suggestions require approval before official comparison.
- [ ] Raw snapshots and normalised observations are linked.
- [ ] Historical observations are not overwritten.
- [ ] Meaningful page changes can be detected and traced.
- [ ] SSRF, DNS rebinding, redirect and browser egress protections are tested.
- [ ] Tenant isolation is enforced for jobs, observations and artifacts.
- [ ] Crawl coverage, errors, rendering usage and costs are observable.
- [ ] SEO/AEO/GEO findings can trace back to evidence and methodology versions.

---

## 20. Open decisions and risks

The following should be settled during validation or the pilot:

1. Exact crawl limits by subscription plan.
2. Default maximum depth and maximum URLs per run.
3. Default per-domain request rate and concurrency.
4. Browser escalation thresholds and rendering wait strategy.
5. Raw HTML/DOM retention period and storage budget.
6. Query parameter allow/ignore rules.
7. User-agent identity and robots policy details.
8. Whether any customer-authorised authenticated crawling is needed in a future release (not included in the public crawler MVP).
9. Citation retrieval cache duration.
10. Which structured-data validators and versions to use.
11. How to handle pages that require interaction before revealing content.
12. How to compare competitor page samples fairly.

These are intentionally not marked frozen.

---

## 21. Official technical references

Use current official documentation as the implementation source of truth:

- Crawlee documentation: https://crawlee.dev/js/docs/introduction
- Crawlee CheerioCrawler API: https://crawlee.dev/js/api/cheerio-crawler/class/CheerioCrawler
- Crawlee PlaywrightCrawler API: https://crawlee.dev/js/api/playwright-crawler
- Crawlee multiple crawlers guide: https://crawlee.dev/js/docs/guides/multiple-crawlers
- Playwright network documentation: https://playwright.dev/docs/network
- Playwright browser contexts: https://playwright.dev/docs/browser-contexts
- OWASP SSRF Prevention Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html
- Google Search Central robots.txt introduction: https://developers.google.com/search/docs/crawling-indexing/robots/intro
- Google Search Central sitemap guidance: https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview

Documentation, APIs and library versions can change. Revalidate package versions, API behaviour and security guidance before implementation.

---

## 22. Completion status

**Section 2.5 is presented as an integrated design draft for review, not yet frozen.**

The Crawlee + CheerioCrawler + PlaywrightCrawler direction and the integrated seven-subsection approach are approved. The remaining proposed architecture choices, numeric operating limits and pilot acceptance results still require validation.

After validation, freeze Section 2.5 as Version 1.0 and retain the decision register and visual diagrams as part of the final specification.

**Next planned section:** Section 2.6 — Third-party Data Providers and Integration Strategy.


---

## Section 2.6 — Third-party data providers and integration strategy

**Source status:** Original section content retained. Refer to its original approval/freeze status within the section.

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


---

# Appendix A — Visual diagram index

All images below are the actual diagram assets carried forward from the individual section packages. They are stored in the appropriate subject folders under `../assets/`.

### 2.1 — 2_1_fig01_gsc_oauth

![2_1_fig01_gsc_oauth](../assets/BrandRankPilot_AI_Chunk2_Visual_Diagrams/2_1_fig01_gsc_oauth.png)

### 2.1 — 2_1_fig02_gsc_collection

![2_1_fig02_gsc_collection](../assets/BrandRankPilot_AI_Chunk2_Visual_Diagrams/2_1_fig02_gsc_collection.png)

### 2.1 — 2_1_fig03_url_inspection

![2_1_fig03_url_inspection](../assets/BrandRankPilot_AI_Chunk2_Visual_Diagrams/2_1_fig03_url_inspection.png)

### 2.1 — 2_2_fig01_ga4_oauth_property

![2_2_fig01_ga4_oauth_property](../assets/BrandRankPilot_AI_Chunk2_Visual_Diagrams/2_2_fig01_ga4_oauth_property.png)

### 2.1 — 2_2_fig02_ga4_event_mapping

![2_2_fig02_ga4_event_mapping](../assets/BrandRankPilot_AI_Chunk2_Visual_Diagrams/2_2_fig02_ga4_event_mapping.png)

### 2.1 — 2_2_fig03_ga4_pipeline

![2_2_fig03_ga4_pipeline](../assets/BrandRankPilot_AI_Chunk2_Visual_Diagrams/2_2_fig03_ga4_pipeline.png)

### 2.1 — 2_3_fig01_lab_field

![2_3_fig01_lab_field](../assets/BrandRankPilot_AI_Chunk2_Visual_Diagrams/2_3_fig01_lab_field.png)

### 2.1 — 2_3_fig02_url_testing

![2_3_fig02_url_testing](../assets/BrandRankPilot_AI_Chunk2_Visual_Diagrams/2_3_fig02_url_testing.png)

### 2.1 — 2_3_fig03_performance_pipeline

![2_3_fig03_performance_pipeline](../assets/BrandRankPilot_AI_Chunk2_Visual_Diagrams/2_3_fig03_performance_pipeline.png)

### 2.1 — 2_4_fig01_ai_provider_architecture

![2_4_fig01_ai_provider_architecture](../assets/BrandRankPilot_AI_Chunk2_Visual_Diagrams/2_4_fig01_ai_provider_architecture.png)

### 2.1 — 2_4_fig02_geo_prompt_execution

![2_4_fig02_geo_prompt_execution](../assets/BrandRankPilot_AI_Chunk2_Visual_Diagrams/2_4_fig02_geo_prompt_execution.png)

### 2.1 — 2_4_fig03_response_citation_classification

![2_4_fig03_response_citation_classification](../assets/BrandRankPilot_AI_Chunk2_Visual_Diagrams/2_4_fig03_response_citation_classification.png)

### 2.5 — fig01_integrated.gv

![fig01_integrated.gv](../assets/BrandRankPilot_AI_Section_2.5_Visual_Diagrams/fig01_integrated.gv.png)

### 2.5 — fig02_discovery_lifecycle.gv

![fig02_discovery_lifecycle.gv](../assets/BrandRankPilot_AI_Section_2.5_Visual_Diagrams/fig02_discovery_lifecycle.gv.png)

### 2.5 — fig03_render_escalation.gv

![fig03_render_escalation.gv](../assets/BrandRankPilot_AI_Section_2.5_Visual_Diagrams/fig03_render_escalation.gv.png)

### 2.5 — fig04_extraction.gv

![fig04_extraction.gv](../assets/BrandRankPilot_AI_Section_2.5_Visual_Diagrams/fig04_extraction.gv.png)

### 2.5 — fig05_technical.gv

![fig05_technical.gv](../assets/BrandRankPilot_AI_Section_2.5_Visual_Diagrams/fig05_technical.gv.png)

### 2.5 — fig06_citation.gv

![fig06_citation.gv](../assets/BrandRankPilot_AI_Section_2.5_Visual_Diagrams/fig06_citation.gv.png)

### 2.5 — fig07_competitor.gv

![fig07_competitor.gv](../assets/BrandRankPilot_AI_Section_2.5_Visual_Diagrams/fig07_competitor.gv.png)

### 2.5 — fig08_storage.gv

![fig08_storage.gv](../assets/BrandRankPilot_AI_Section_2.5_Visual_Diagrams/fig08_storage.gv.png)

### 2.5 — fig09_security.gv

![fig09_security.gv](../assets/BrandRankPilot_AI_Section_2.5_Visual_Diagrams/fig09_security.gv.png)

### 2.5 — fig10_complete_dataflow.gv

![fig10_complete_dataflow.gv](../assets/BrandRankPilot_AI_Section_2.5_Visual_Diagrams/fig10_complete_dataflow.gv.png)

### 2.6 — Figure_2.6-1

![Figure_2.6-1](../assets/BrandRankPilot_AI_Section_2.6_Integrated/diagrams/Figure_2.6-1.png)

### 2.6 — Figure_2.6-2

![Figure_2.6-2](../assets/BrandRankPilot_AI_Section_2.6_Integrated/diagrams/Figure_2.6-2.png)

### 2.6 — Figure_2.6-3

![Figure_2.6-3](../assets/BrandRankPilot_AI_Section_2.6_Integrated/diagrams/Figure_2.6-3.png)

---

# Appendix B — Consolidation notes

- Sections 2.1–2.4 are carried forward from their individual approved/frozen specifications.
- Section 2.5 is carried forward from the integrated first-party data collection specification; its freeze is preserved.
- Section 2.6 is carried forward as the completed design/research document. Provider shortlist, score threshold and adoption choices remain proposed pending proof-of-value, legal review and procurement approval.
- The inventory and cross-source principles at the beginning of this document are the consolidated Chunk 2 overview. They do not supersede more specific section-level decisions.
- Verify provider endpoints, API versions, quotas, pricing and terms again at implementation time; these can change.

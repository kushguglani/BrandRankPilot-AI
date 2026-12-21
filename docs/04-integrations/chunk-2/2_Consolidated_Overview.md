# BrandRankPilot AI — Chunk 2
## Data Sources and Integrations: Consolidated Overview

**Document type:** Executive / product-design consolidation  
**Purpose:** One concise reference for the important decisions, architecture principles, and next actions from Chunk 2.  
**Relationship to detailed sections:** This document does **not** replace Sections 1 and 2.1–2.6. Those remain the detailed design records. This is the short overview only.

---

## 1. What Chunk 2 establishes

Chunk 2 defines how BrandRankPilot AI obtains trustworthy evidence about a brand, its website, search performance, user outcomes, technical performance, and visibility in AI-generated answers.

The platform will combine:
- Customer-provided brand and competitor context.
- First-party website crawling and evidence collection.
- Official search, analytics, and performance APIs.
- Controlled AI-platform testing.
- Selected third-party datasets only when a clear data gap justifies them.

The goal is not to collect the largest possible volume of data. It is to collect **relevant, attributable, reproducible evidence** that can support audits and recommendations.

## 2. Approved source inventory

| Source | Primary collection method | Initial priority | Purpose |
|---|---|---:|---|
| Customer and brand profile | Onboarding | P0 | Brand facts, goals, target market and approved competitors |
| Website and domain | First-party crawler | P0 | Pages, metadata, structure, technical observations and content |
| Google Search Console | Official API | P0 | Search impressions, clicks, queries, pages and indexing inspection |
| Google Analytics 4 | Official API | P0 | Landing-page engagement, acquisition and configured key events |
| PageSpeed Insights / CrUX | Official APIs | P0 | Lighthouse diagnostics and real-user Core Web Vitals |
| AI platform responses | Controlled provider APIs | P0 | Brand mentions, recommendations, answers and citations |
| Citation / external-source evidence | Response capture and URL retrieval | P0 | Verify sources cited by AI platforms and assess source support |
| Competitor intelligence | Customer input + approved discovery | P0 | Consistent competitor comparisons |

**Deferred / later candidates:** Google Business Profile and Bing Webmaster Tools (P1, subject to eligibility and implementation); backlink/keyword/SERP datasets and specialist GEO monitoring (evaluate after gaps are measured); reviews, reputation and social intelligence (P2).

## 3. Key architecture decisions

1. **Build the core intelligence in-house.** BrandRankPilot AI owns the crawler, audit definitions, evidence model, normalisation, classification, scoring, diagnosis, recommendations and reporting.
2. **Prefer official APIs.** Use official integrations for GSC, GA4, PSI/CrUX and supported AI providers. Add GBP/Bing integrations where eligible and justified.
3. **Use a hybrid collection model.** Combine APIs, first-party crawling, controlled AI prompt testing and carefully selected external datasets.
4. **Keep source evidence separate from interpretation.** Store raw/source evidence and provenance; derive classifications, scores and recommendations in later processing stages.
5. **Preserve source identity and context.** Record tenant/brand, provider, collection time, observation period, locale, methodology/configuration, status and completeness.
6. **Treat missing data as unknown, not zero.** Failed or unavailable sources should produce partial results and clear warnings—not silently fail the entire audit.
7. **Keep measurements distinct.** Do not blend GSC clicks, GA4 sessions, Lighthouse lab scores, CrUX field metrics, vendor estimates and AI-platform observations into one undifferentiated metric.
8. **Version methodologies.** Historical audits must remain interpretable when collection logic or scoring rules change.
9. **Protect tenant and credential boundaries.** Enforce tenant isolation, secure credentials, safe crawling and provider usage/licensing restrictions.
10. **Do not promise rankings.** Audits measure evidence and visibility; they cannot guarantee search positions or AI recommendations.

## 4. AI visibility measurement — important decisions

- Initial providers: **OpenAI, Gemini, Claude and Perplexity**, using supported official APIs.
- API-generated observations must be labelled as API observations; they must not be represented as consumer-app results.
- Initial test design: a relevance-reviewed prompt set, repeated runs and controlled provider/model/locale settings.
- Record prompt, provider, model/configuration, timestamp, raw response, citations/search activity, usage, latency and errors where available.
- Distinguish **brand mention**, **explicit recommendation**, **owned-domain citation**, **citation support**, **accuracy**, **sentiment** and **position**.
- Compare competitors using the same prompt set and compatible run conditions.
- Classification may combine rules, LLM assistance and human review; preserve evidence spans and confidence.
- BrandRankPilot AI-managed provider credentials are the MVP direction. BYOK can be considered later for enterprise customers.
- No universal cross-platform GEO score is approved at this stage.

## 5. First-party collection — important decisions

- Use **Crawlee** as the primary crawling framework.
- Use **CheerioCrawler** for HTTP-first pages and **PlaywrightCrawler** selectively when JavaScript rendering is needed.
- Keep customer-site crawling, competitor-site collection and citation-source retrieval as distinct collection contexts.
- Preserve page-level evidence, crawl metadata, collection history and change observations.
- Apply SSRF protections, redirect validation, tenant isolation and browser-execution safeguards.
- Numeric crawl limits, rendering thresholds and retention settings remain pilot implementation parameters; they are not reopened architectural decisions.

## 6. Third-party provider strategy

Third-party products are optional data suppliers—not the owners of BrandRankPilot AI's methodology.

Potential categories:
- Keyword, SERP and rank datasets.
- Backlink indexes.
- Specialist GEO / AI visibility monitoring.
- Local SEO, listings and review intelligence.
- Public brand, media and social mention data.

**Current direction:** do not commit to paid vendors yet. First establish the gaps left by first-party collection and official APIs. Evaluate providers against coverage, freshness, accuracy, API quality, cost, historical access, reliability, licensing/redistribution rights, security and incremental product value.

A vendor's proprietary score must remain labelled as that vendor's score. It must not silently become a BrandRankPilot AI score. Multi-tenant SaaS rights, data storage and customer-facing reporting rights are mandatory checks.

## 7. Immediate action items

| Priority | Action | Expected outcome |
|---|---|---|
| P0 | Finalise the canonical evidence/data contract across all collectors | Consistent source, tenant, time, provenance, status and completeness fields |
| P0 | Define onboarding and connection flows for GSC and GA4 | Customer can connect the correct properties and approve event mappings |
| P0 | Implement crawler MVP and safe crawl lifecycle | Repeatable first-party website evidence |
| P0 | Implement AI provider adapters and prompt-run orchestration | Reproducible multi-provider GEO observations |
| P0 | Implement raw evidence storage and normalisation pipeline | Auditable, reusable evidence independent of scoring |
| P0 | Define partial-audit and source-failure behaviour | Reliable audits when one source is unavailable |
| P1 | Add CrUX/Lighthouse scheduling and URL sampling policy | Practical performance coverage within budget |
| P1 | Assess Bing Webmaster Tools and Google Business Profile eligibility | Decision on later official integrations |
| P1 | Run a data-gap assessment before vendor trials | Evidence-based third-party shortlist |
| P2 | Revisit reviews, reputation and social intelligence | Expansion only when customer value is demonstrated |

## 8. Open decisions / not yet approved

- Final database schema and canonical evidence contract.
- Exact crawl quotas, retention periods and rendering escalation thresholds.
- Final prompt count, run cadence and per-tenant AI usage budgets after pilot cost measurements.
- Exact model selection and provider-specific configuration at implementation time.
- Final scoring methodology and cross-audit roll-up.
- Any paid third-party provider, subscription or procurement commitment.
- Timing and scope of P1/P2 integrations.

These items should be resolved in their relevant implementation or methodology workstreams—not assumed to be settled by this consolidation.

## 9. Definition of done for Chunk 2

Chunk 2 is complete as a **data-source and integration design foundation** when:
- Each P0 source has a defined collection approach and ownership.
- Evidence provenance and completeness are consistently represented.
- Source failures and missing data are handled explicitly.
- Tenant isolation, credential security and provider licensing are addressed.
- Core first-party and AI collection paths are implementable.
- Third-party integrations remain evidence-driven and optional.

**Status:** The detailed sections 1 and 2.1–2.6 retain their individual decisions and design detail. This consolidated overview is the concise navigation and action reference; it does not supersede or re-open frozen decisions.

---

## 10. Next stage

Proceed to **Chunk 3 — Audit Engine, Methodology and Scoring**. It should define how evidence collected in Chunk 2 becomes technical SEO, AEO and GEO findings, scores, diagnoses, recommendations and customer-facing reports.

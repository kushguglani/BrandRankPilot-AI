# BrandRankPilot AI — Section 2.5 Visual Diagram Index

All figures are actual PNG architecture/flowchart files. Figure numbers correspond to the integrated Section 2.5 design document.

## Figure 2.5-1 — First-party Data Collection — End-to-end integrated architecture

Shows the overall path from customer/competitor/citation inputs through configuration, discovery, persistent queues, HTTP-first and selective browser crawling, shared extraction, evidence storage and audit engines.

**Important components and data flow:** Key flow: source registration → policy-aware discovery → queue → HTTP or browser fetch → unified extraction → evidence → SEO/AEO/GEO.

## Figure 2.5-2 — Crawl Discovery and Lifecycle — URL discovery, filtering, queueing, execution and completion

Shows how seed URLs, robots information, sitemaps and page links become validated queue items and move through fetch, recursive discovery and run completion.

**Important components and data flow:** Key flow: crawl run → seed discovery → URL normalisation → scope/security filter → deduplication → persistent queue → fetch → link discovery → summary.

## Figure 2.5-3 — Selective JavaScript Rendering — HTTP-first escalation to browser rendering

Shows the decision point for escalating a page from CheerioCrawler to PlaywrightCrawler only when required evidence is missing or JavaScript-dependent.

**Important components and data flow:** Key flow: URL → HTTP fetch → inspect content/signals → sufficient: persist HTTP evidence; insufficient: render → compare/extract → persist reason and evidence.

## Figure 2.5-4 — Page Data Extraction — Common extraction pipeline

Shows the common extraction categories for both raw HTML and rendered DOM, including metadata, structure, links, media and structured data.

**Important components and data flow:** Key flow: fetched document → identity/response metadata → parallel extraction → normalised PageObservation + raw snapshot reference.

## Figure 2.5-5 — Technical Observations — Observed signals and derived audit conclusions

Separates raw technical signals from audit conclusions. Signals include status/redirects, robots directives, canonical, indexability, schema and errors.

**Important components and data flow:** Key flow: response evidence → signal extraction → timestamped technical observations → evidence-backed findings.

## Figure 2.5-6 — Citation and Source Retrieval — AI citation URL retrieval and analysis

Shows how citation URLs from AI responses are safely validated, deduplicated, fetched, selectively rendered, analysed and linked back to the originating AI response.

**Important components and data flow:** Key flow: AI citation → URL/SSRF validation → dedupe/policy → fetch → analyse → classify source → store provenance → GEO analysis.

## Figure 2.5-7 — Competitor Website Collection — Approved competitor scope and comparable observations

Shows the approval gate for system-suggested competitors and the common public-site collection path for approved competitor domains.

**Important components and data flow:** Key flow: customer-selected or suggested competitor → approval if suggested → bounded scope → crawl → observations → normalisation → comparison.

## Figure 2.5-8 — Evidence Storage and Change Detection — Historical observations and versioning

Shows raw artifact storage, hash calculation, comparison with previous observations, append-only history, change events and current-state projections.

**Important components and data flow:** Key flow: crawl result → raw snapshot + hashes → compare → append observation → emit change event when meaningful → update current projection.

## Figure 2.5-9 — Crawler Security and Isolation — SSRF prevention, tenant isolation and safe execution

Shows the security gates applied to untrusted URLs before network access, including URL parsing, DNS/IP validation, redirect revalidation, policy limits and isolated workers.

**Important components and data flow:** Key flow: untrusted URL → scheme/host validation → DNS/IP validation → redirect revalidation → policy check → isolated worker → restricted egress and audit logs.

## Figure 2.5-10 — Integrated Data and Evidence Flow — Inputs through audit engines

Shows the common evidence pipeline for customer websites, approved competitor sites and AI-cited sources, and how raw/normalised observations feed audit engines.

**Important components and data flow:** Key flow: source-specific inputs → Crawlee orchestration → shared extraction → raw archive + normalised observations → change history → SEO/AEO/GEO engines → findings.


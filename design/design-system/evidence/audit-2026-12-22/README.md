# Hinton Studios — Audit Evidence Archive

**Evidence date:** 22 December 2026  
**Purpose:** Preserve and navigate the source material used for the Hinton Studios SEO, AEO, GEO and local-discovery baseline.

## Start here

- [Browsable evidence index](./index.html)
- [Complete CSV export transcript (28 source CSVs)](./CSV_Exports_Transcript.md)
- [File manifest with SHA-256 hashes](./manifest.csv)
- [Original/derived file map](./source_file_map.csv)

## Evidence groups

| Group | Contents | Main use |
|---|---|---|
| GSC | Performance, Queries, Pages, Countries, Devices, indexing/coverage and HTTPS exports; issue screenshots | Search visibility, index coverage, redirects, 404s and HTTPS evidence |
| GA4 | Web stream, Realtime and acquisition screenshots; Events, Pages & Screens, Traffic Acquisition and engagement exports | Traffic sources, page engagement and enquiry-event tracking |
| GBP | Public listing and access-request-pending screenshots | Business profile identity and access status |
| Bing Webmaster Tools | Search Performance, SEO Analysis, Referring Domains, Site Explorer, Sitemaps, AI Performance and historical scan CSVs | Bing search, technical recommendations, sitemap and AI citation signals |
| Vendor evidence | Otterly PDFs, Semrush/Ahrefs/Scrunch source DOCX, extracted text and embedded images | Third-party AI visibility and SEO observations |
| Website source snapshot | Original website ZIP plus extracted source files | Supporting source-code context for the initial website review |
| Supporting screenshots | Architecture and executive-demo screenshots | Provenance for project/demo context, not website performance metrics |

## Important date and scope distinctions

- **GSC Search Performance:** 21 Sep–20 Dec 2026.
- **GA4 reports:** 23 Sep–21 Dec 2026 (the selected Last 90 days period).
- **Bing Search Performance / AI exports:** available report window shown in the exports, generally 2 Oct–20 Dec 2026; sitemap last processed 20 Dec.
- **Historical Detailed Bing Site Scan:** user identified this CSV as the 30 Sep 2026 scan. It is historical and must not be represented as current issue counts.
- **Refreshed Bing Site Scan:** triggered and queued at archive time; not included in this evidence snapshot.
- **Google Business Profile:** public listing found; manager-access request was pending approval at archive time.
- **GSC Coverage:** all-known-pages and submitted-sitemap views are different scopes and must not be combined.

## Interpretation safeguards

1. GSC clicks, GA4 sessions, Bing AI citations and Otterly prompt coverage are different measurements. Do not add them together or present them as one visibility score.
2. GA4 event counts are not automatically unique leads. Confirm key-event configuration and event deduplication before conversion reporting.
3. GSC redirect and noindex exclusions are not automatically defects; validate each URL and intended destination.
4. Bing's 30 Sep historical scan and 22 Dec SEO Analysis Summary are separate reports with different counts.
5. Keep source dates, filters, property/sitemap scope and metric definitions when comparing future snapshots.

## Companion archive

The complete locally assembled source bundle contains **314 files** and includes original screenshots, ZIPs, PDFs, DOCX, extracted ZIP contents and derived convenience files.

- Archive filename: `Hinton_Audit_Evidence_2026-12-22.zip`
- Size: approximately 12 MB
- SHA-256: `265f3243dbf067dfbff25cb3ced56945db5780fd46cc3c522c3561cc0fcebea5`

The CSV transcript, source map and checksummed manifest are committed in this folder. The binary companion archive itself still needs to be attached to PR #12 through GitHub's upload UI; the connected GitHub file-write action accepts text content but does not upload local binary files. The archive is available as a download in the conversation.

## Existing source exhibits already versioned in this repository

- [Otterly Brand Report (21 Dec 2026)](../OtterlyAI_Hinton_Brand_Report_2026-12-21.pdf)
- [Hinton Brand Report PDF](../Hintonstudios-Brand-Report-2026-12-21%20(1).pdf)
- [Otterly citation changes screenshot](../Otterly_Citation_Changes_Screenshot.png)
- [Semrush / Ahrefs / Scrunch source screenshots DOCX](../Semrush_Ahrefs_Scrunch_Source_Screenshots.docx)
- [Ahrefs project overview screenshot](../ahrefs-project-overview.png)
- [Scrunch estimated mention-rate screenshot](../scrunch-estimated-mention-rate.png)
- [Semrush AI visibility overview](../semrush-ai-visibility-overview.png)
- [Semrush AI competitor comparison](../semrush-ai-competitor-comparison.png)
- [Semrush site performance and health](../semrush-site-performance-and-health.png)

## Future updates

Add each refreshed export as a new dated item. Do not overwrite the 30 Sep Bing scan or replace the 22 Dec baseline files. When the refreshed Bing Site Scan completes, add it as a separate dated record and compare issue-by-issue.

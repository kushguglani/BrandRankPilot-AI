# BrandRankPilot AI
## Chunk 1 — Product Scope and Architecture Foundation

**Version:** 1.0 — Final  
**Status:** APPROVED / FROZEN  
**Architecture programme:** Chunk 1 of 8  
**Pilot:** Hinton Studios  
**Product model:** Multi-tenant SaaS  
**Architecture direction:** Hybrid, modular and evidence-led

---

## 1. Product vision

BrandRankPilot AI will help businesses understand, measure and improve how they are discovered, represented, mentioned, cited and recommended across traditional search engines and AI-powered answer platforms.

It will not be limited to an SEO auditing tool or an AI visibility tracker.

The platform will connect visibility measurement with actionable improvements and measurable outcomes.

### Core product workflow

**Discover → Collect Evidence → Audit → Measure → Diagnose → Recommend → Draft Improvements → Approve → Re-measure**

The product must own its audit definitions, evidence model, metrics, scoring methodology, recommendations and historical reporting.

## 2. Target customer strategy

### 2.1 Initial target segment

**Digitally active, service-led individual businesses.**

Initial customer characteristics:

- Have an established website and identifiable services.
- Depend on online discovery and inbound leads.
- Operate in a competitive market.
- Have a person responsible for marketing, growth or website performance.
- Can provide website access and, where possible, first-party analytics data.
- Need to understand their visibility across search engines and AI-powered platforms.

### 2.2 Initial buyer personas

1. Founder or business owner.
2. Marketing manager.
3. Growth manager.
4. Digital marketing lead.

### 2.3 Customer expansion strategy

| Stage | Customer segment | Priority |
|---|---|---|
| Initial | Individual service-led businesses | Primary |
| Expansion 1 | Digital marketing and SEO agencies | Later |
| Expansion 2 | Multi-location and larger organisations | Later |
| Expansion 3 | Enterprise customers | Future |

Agency functionality should be anticipated in the data model, but agency-specific workflows, white-label reporting and complex client administration are not initial-release requirements.

### 2.4 Pilot customer

Hinton Studios is the first pilot.

The pilot should validate whether the product can deliver useful, repeatable and evidence-backed audits for a real service-led business.

Hinton-specific configurations must not become hard-coded product assumptions.

## 3. Product hierarchy

The agreed conceptual hierarchy is:

**Tenant → Users → Brands → Domains and Projects → Audits → Findings and Recommendations**

### Tenant

A customer organisation or account boundary.

### Users

People belonging to a tenant, with assigned roles and permissions.

### Brands

A tenant can manage multiple brands.

### Domains

A brand can have multiple domains or web properties.

### Projects

A workspace for organising a brand's audit and improvement activities.

### Audits

A dated execution using a defined configuration, evidence sources and methodology version.

### Findings and recommendations

Evidence-linked issues, opportunities and proposed improvements produced by an audit.

**Important:** One tenant must be capable of managing multiple brands, even if the first pilot uses only one.

## 4. Competitor intelligence

The product will support two competitor-selection mechanisms.

### 4.1 Customer-selected competitors

Customers can:

- Add competitors manually.
- Edit competitor details.
- Remove competitors.
- Identify relevant services or categories.
- Approve the official comparison set.

### 4.2 System-suggested competitors

The platform can discover potential competitors using:

- Relevant search results.
- AI-generated answers.
- Citation sources.
- Industry similarities.
- Service and product similarities.
- Geographic relevance.

Each suggestion must contain:

- Brand name and domain.
- Reason for suggestion.
- Supporting evidence.
- Relevant category or service.
- Confidence indicator.
- Approval status.

### 4.3 Competitor approval workflow

**Discover → Suggest → Explain → Customer Review → Approve or Reject → Track**

Suggested competitors must not automatically become official competitors.

### 4.4 Comparison principles

Where possible, competitors must be evaluated using equivalent:

- Prompts and questions.
- Platforms and models.
- Geographic settings.
- Languages.
- Collection dates and conditions.
- Measurement definitions.

Competitor appearance in an AI response does not automatically prove direct business competition.

## 5. Recommendations and implementation drafts

The initial product will support three levels of improvement assistance.

### 5.1 Diagnosis

Explain the identified issue or opportunity and why it matters.

### 5.2 Recommendations

Provide prioritised, actionable suggestions supported by evidence.

### 5.3 Implementation drafts

Generate reviewable proposed changes.

The initial implementation-draft scope is:

| Draft category | Initial scope |
|---|---|
| Content | SEO metadata, FAQs, service-page content and answer-oriented content |
| Technical | Technical SEO suggestions and structured-data drafts |
| Developer tasks | Implementation briefs, acceptance criteria and developer task descriptions |

### 5.4 Draft requirements

Every implementation draft should:

- Reference its originating finding.
- Include supporting evidence.
- Explain the proposed change.
- Identify the affected page or component where applicable.
- Include expected benefit and limitations.
- Provide a verification or re-testing approach.
- Be reviewable and editable by the customer.

### 5.5 Human approval policy

The initial product must not automatically publish or deploy customer changes.

Production code and content modifications require explicit customer approval.

Future assisted execution may support previews, pull requests, approval workflows and rollback mechanisms.

## 6. Multi-tenant SaaS architecture

Multi-tenancy is an architectural requirement from the beginning.

### 6.1 Initial requirements

- Tenant-aware data model.
- Tenant isolation at application and database access layers.
- Role-based access control.
- Multiple brands per tenant.
- Multiple domains per brand.
- Tenant-specific integrations and credentials.
- Tenant-specific audit history and evidence.
- Usage and cost tracking.
- Administrative audit logs.
- Data export and deletion capabilities.

### 6.2 Initial user roles

| Role | Intended responsibility |
|---|---|
| Tenant Owner | Account ownership and overall administration |
| Tenant Admin | Manage users, brands and integrations |
| Editor | Manage brand information and review recommendations |
| Viewer | View dashboards and reports |

Detailed permissions will be finalised in the security and automation design.

### 6.3 Multi-tenancy security principle

A tenant ID in a database table alone is not sufficient.

Tenant ownership must be enforced across:

- API requests.
- Database queries.
- Background jobs.
- Integration access.
- Evidence retrieval.
- File exports.
- Reports.
- Administrative operations.

Cross-tenant access must be prevented and tested.

## 7. Core product modules

| # | Module | Primary responsibility |
|---:|---|---|
| 1 | Tenant and Identity Management | Organisations, users, authentication and permissions |
| 2 | Brand Management | Brand profile, domains, services and locations |
| 3 | Competitor Intelligence | Customer-selected and system-suggested competitors |
| 4 | Audit Orchestration | Audit creation, execution, scheduling and retries |
| 5 | SEO Engine | Technical SEO and search-performance evidence |
| 6 | AEO Engine | Question coverage and answer readiness |
| 7 | GEO Engine | AI mentions, recommendations and citations |
| 8 | Evidence and Metrics | Collection, provenance, normalisation and metrics |
| 9 | Diagnosis and Recommendations | Findings, impact, confidence and prioritisation |
| 10 | Implementation Drafts | Reviewable content and technical proposals |
| 11 | Reporting and History | Dashboards, exports and audit comparisons |
| 12 | Integration Management | APIs, connectors and third-party data sources |

## 8. Architecture principles

1. Evidence before scores.
2. Preserve raw evidence and source provenance.
3. Separate collection, normalisation, scoring and diagnosis.
4. Version scoring methodologies.
5. Distinguish direct observations, third-party estimates and AI-derived judgements.
6. Never treat one AI response as a universal ranking.
7. Never guarantee search rankings or AI recommendations.
8. Support partial audit completion when individual sources fail.
9. Preserve historical audit snapshots.
10. Require human approval for production changes.
11. Build multi-tenant isolation from the beginning.
12. Start with a modular architecture rather than premature microservices.

## 9. Initial customer workflow

1. Customer creates an account.
2. Customer creates or joins a tenant.
3. Customer creates a brand.
4. Customer adds and verifies a domain.
5. Customer enters services, locations and target markets.
6. Customer selects competitors.
7. Platform suggests additional potential competitors.
8. Customer reviews and approves the comparison set.
9. Customer configures an audit.
10. Audit orchestration starts available collection tasks.
11. SEO, AEO and GEO engines analyse collected evidence.
12. Metrics and findings are generated.
13. Customer reviews prioritised recommendations.
14. Customer generates or edits implementation drafts.
15. Customer approves, rejects or exports proposed changes.
16. A subsequent audit measures changes against the preserved baseline.

## 10. Initial non-goals

The first release will not:

- Automatically publish customer website changes.
- Guarantee Google rankings or AI recommendations.
- Reproduce every metric from every competitor platform.
- Treat third-party scores as interchangeable.
- Build a complete agency white-label platform.
- Build complex enterprise permission hierarchies.
- Depend on one SEO or GEO provider.
- Bypass website access controls or provider terms.
- Build autonomous website modification workflows.

## 11. Architecture direction

The approved high-level architecture direction is:

**Hybrid collection architecture + modular application + background workers + multi-tenant data model.**

Collection will combine:

- Authorised first-party APIs.
- BrandRankPilot's own crawler.
- Controlled AI prompt testing.
- Selected third-party sources.

The implementation should initially favour a modular monolith with background workers. Services can be separated later when operational scale or independent deployment requirements justify it.

Detailed data sources, connectors, database entities, scoring and infrastructure will be specified in subsequent chunks.

## 12. Chunk 1 decision register

| Decision | Final decision | Status |
|---|---|---|
| Initial target customer | Individual service-led businesses | Approved |
| Agency strategy | Future expansion | Approved |
| Competitor selection | Customer-selected + system-suggested | Approved |
| Competitor approval | Customer approval required | Approved |
| Recommendation scope | Recommendations + implementation drafts | Approved |
| Draft categories | Content + technical + developer tasks | Approved |
| Production changes | Explicit human approval required | Approved |
| SaaS architecture | Multi-tenant from day one | Approved |
| Tenant-to-brand relationship | One tenant can manage multiple brands | Approved |
| Initial pilot | Hinton Studios | Approved |
| Application architecture | Modular approach initially | Approved |

## 13. Deferred decisions

The following items are intentionally not frozen in Chunk 1:

- Exact AI platforms and models for GEO.
- Number of repeated prompt runs.
- Third-party provider selection.
- Detailed competitor discovery algorithm.
- Final audit dimensions and validation rules.
- Detailed database schema and indexes.
- Tenant isolation implementation and testing.
- Final scoring weights and confidence thresholds.
- Subscription plans and pricing.
- Data retention periods.
- Detailed dashboard and reporting UX.

These will be handled in the relevant subsequent chunks.

## 14. Chunk 1 acceptance criteria

- [x] Initial customer segment defined.
- [x] Primary buyer personas identified.
- [x] Tenant, brand, domain, project and audit hierarchy agreed.
- [x] Multiple brands per tenant approved.
- [x] Competitor selection workflow defined.
- [x] Competitor approval requirement defined.
- [x] Recommendation and implementation-draft scope agreed.
- [x] Production approval boundary established.
- [x] Multi-tenant SaaS architecture accepted.
- [x] Core product modules identified.
- [x] Product non-goals documented.
- [x] Initial customer workflow agreed.
- [x] Deferred decisions recorded.

## 15. Final Chunk 1 decision

**Chunk 1 is approved and frozen.**

Future architecture decisions should remain consistent with this scope. If a later chunk reveals a material contradiction, the relevant decision must be explicitly reopened and documented rather than silently changed.

**Next activity: Chunk 2 — Data Sources and Integrations.**
# BrandRankPilot AI — Infrastructure Plan v1.0

**Status:** Approved initial development approach  
**Decision:** Local development first; AWS later  
**Initial monthly recurring infrastructure spend target:** ₹0

## 1. Objective

Build and validate the first BrandRankPilot AI vertical slice without provisioning paid cloud infrastructure. Keep service boundaries and adapters clean so local components can later be replaced with managed AWS services without changing core product/domain logic.

The first vertical slice is:

**Authenticate → Create organisation → Onboard brand/domain → Crawl safely → Persist raw evidence → Normalize observations → Evaluate deterministic technical SEO rules → Produce traceable findings → Report coverage and results.**

## 2. Initial component choices and cost posture

| Capability | Initial implementation | Initial cost posture | Later option |
|---|---|---|---|
| Authentication | Clerk Hobby | Free-plan usage; monitor limits | Clerk paid tier only if needed |
| Web app/API | Run locally | No hosting bill | AWS application hosting |
| Backend | NestJS direction, pending final framework confirmation | Open-source/local | AWS-hosted API |
| Database | PostgreSQL in Docker/local installation | Free software; local compute | AWS RDS or another approved PostgreSQL host |
| ORM | Not yet selected | No service cost | Prisma/TypeORM decision before migrations |
| Queue | Redis + BullMQ locally | Free software; local compute | ElastiCache or another managed Redis if justified |
| Crawling | Crawlee + CheerioCrawler; selective PlaywrightCrawler | Open source; local compute/network | Dedicated cloud workers; proxies only if justified |
| Object storage | Local filesystem behind storage interface | No storage service bill | Private AWS S3 buckets |
| AI integrations | Mocks/fixtures by default | ₹0 by default | Real APIs with explicit budget and per-call metering |
| Email/notifications | In-app/local logs; no outbound email initially | ₹0 | AWS SES or other provider after approval |
| Monitoring | Structured local logs and basic metrics | ₹0 | CloudWatch/OpenTelemetry/Sentry as selected |
| Secrets | Local environment variables, excluded from Git | No service bill; developer hygiene required | AWS Secrets Manager or equivalent |

**Important:** Open-source software being free does not mean execution has no resource cost. Local crawling and browser rendering consume the developer machine, electricity, memory, CPU and internet bandwidth.

## 3. Explicit exclusions during the ₹0 phase

Do not provision or subscribe to the following during initial development:

- EC2, ECS/Fargate, RDS, ElastiCache, S3, NAT Gateway or other billable AWS resources.
- Paid residential/rotating proxies or hosted scraping/browser platforms.
- Paid email delivery, hosted monitoring or error-tracking plans.
- Paid AI API calls by default.
- Paid database, Redis or object-storage hosting.

AWS credits are not assumed in the budget. They may be used later if the account is eligible, but credits are not a reason to provision resources without estimating ongoing charges.

## 4. AI API zero-spend guardrail

AI APIs are not generally free simply because local development is free. ChatGPT subscriptions do not automatically include API credits. Provider free tiers, if available, have model-specific limits and terms and can change.

For the initial phase:

1. Use deterministic fixtures and mocked provider responses for adapter, parser, classifier and report development.
2. Keep real provider execution disabled by default in local configuration.
3. If a provider offers an applicable free allowance, verify its current terms and limits before use.
4. Require explicit opt-in before any call that may incur a charge.
5. Record provider, model, request/response usage, tokens, search/tool calls, latency and estimated cost.
6. Enforce hard request caps and stop rather than silently falling back to a paid model.
7. Do not run the planned GEO baseline (35 prompts × 4 providers × 3 repeats = 420 executions) under the ₹0 budget unless every call is covered by a verified free allowance.

## 5. Local development topology

```mermaid
flowchart TB
    Browser[Developer browser] --> Web[Next.js web app]
    Web --> API[NestJS API]
    API --> PG[(Local PostgreSQL)]
    API --> Redis[(Local Redis / BullMQ)]
    Redis --> Worker[Local worker processes]
    Worker --> Crawl[Crawlee / Cheerio / selective Playwright]
    Worker --> FS[(Local artifact filesystem)]
    Worker --> PG
    API --> Clerk[Clerk Hobby authentication]
```

Clerk is the only planned external runtime dependency for initial authentication. PostgreSQL remains the system of record for internal users, organisation membership, workspace/brand access, roles and permissions. Clerk identity must be mapped to an internal user record; authorization must not rely solely on frontend organisation state.

## 6. Local operational safeguards

- Use Docker Compose for PostgreSQL and Redis where practical.
- Keep local `.env` files out of source control; commit only `.env.example` with placeholder names.
- Use synthetic/test data for development wherever possible.
- Store artifacts outside the source tree or in a clearly ignored local data directory.
- Set conservative crawl page, depth, concurrency, timeout and response-size limits.
- Respect robots directives, rate limits, SSRF protections and site terms.
- Avoid production customer data on developer machines unless explicitly authorized and protected.
- Provide a reset/seed workflow that does not destroy user data unexpectedly.
- Keep backups of important local development data if it cannot be recreated.

## 7. When to move to AWS

AWS deployment is a separate approval gate, not an automatic consequence of completing local development. Revisit it when:

- The first vertical slice passes functional and tenant-isolation tests.
- The Hinton pilot requires shared access, scheduled execution or reliable remote availability.
- Data retention, backup, recovery, privacy and security requirements are defined.
- Expected monthly costs have been estimated, including networking, NAT, backups, logs, data transfer and idle resources.
- The user approves a monthly budget and AWS account/region.

AWS Mumbai (`ap-south-1`) is a candidate region only. Confirm service availability, data-residency obligations and provider connectivity before selecting it. Do not treat it as finalized.

## 8. Later AWS service candidates

| Need | Candidate | Notes |
|---|---|---|
| Web/API/worker compute | ECS/Fargate or EC2 | Select after workload and cost comparison |
| PostgreSQL | RDS PostgreSQL | Evaluate backups, availability, instance sizing and storage |
| Redis | ElastiCache | Add only if managed Redis operational value justifies cost |
| Object storage | Private S3 | Tenant-aware authorization, encryption, lifecycle and signed access |
| Secrets | Secrets Manager | Least-privilege access per service/worker |
| Logs/metrics | CloudWatch + OpenTelemetry | Set retention and ingestion budgets |
| Email | SES | Defer until outbound notifications are required |

## 9. Cost ownership and controls

Before enabling any paid service, document:

- Service and environment.
- Fixed monthly cost and variable pricing dimensions.
- Free-tier/credit eligibility and expiry, if applicable.
- Expected low/normal/high usage estimates.
- Hard usage limits and alert thresholds.
- Tenant attribution and chargeback/metering approach.
- Shutdown/deletion procedure to prevent idle charges.

The product should meter AI executions, token usage, web-search/tool calls, crawl requests, browser-render time, storage and exports from the beginning, even while the initial local deployment costs ₹0.

## 10. Decisions captured

- Clerk Hobby approved for initial authentication.
- Local development first; AWS deployment deferred.
- Initial recurring infrastructure spend target: ₹0.
- PostgreSQL and Redis/BullMQ run locally.
- Crawlee runs locally; no paid proxy/scraping subscription initially.
- Local filesystem storage initially; S3 later.
- AI provider calls mocked/fixture-backed by default; real calls require verified free allowance or explicit cost approval.
- AWS region/account, exact production topology and future budget remain open.

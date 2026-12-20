# Project Instructions

## Start here

- Read [README.md](README.md) for the product overview and documentation map.
- Treat the HLD and LLD as proposed designs, not proof that features or integrations are implemented.
- Keep detailed product discovery, competitor research, architecture, and UI guidance in their source documents; update those documents when related decisions change.

## Product and engineering principles

- BrandRankPilot AI measures and helps improve observed brand visibility across AI-powered search and conversational experiences. Do not promise or imply guaranteed rankings or recommendations.
- Treat proposed segments, competitor capabilities, pricing, metrics, and pilot outcomes as hypotheses until validated. Hinton Studios is a pilot candidate, not an assumed customer commitment.
- Make insights traceable to observations, source pages, citations, and analysis versions. Report denominators and filters; do not count failed or unavailable provider calls as negative visibility.
- Preserve tenant isolation and enforce organization- and brand-scoped access for customer data.
- Require authorization and human approval before external or public-facing changes, including publishing content.
- Respect provider terms, privacy obligations, crawl policies, robots directives, permissions, and rate limits. Do not fabricate reviews, citations, endorsements, or other third-party evidence.
- Prefer the proposed modular-monolith architecture and provider adapters unless an approved design decision changes them. Verify provider capabilities and access before implementing integrations.
- Keep the initial release focused on the MVP defined in the HLD and LLD; defer autonomous publishing and other explicitly deferred capabilities.

## Documentation and validation

- Keep implementation and documentation consistent. Record unresolved product or architecture choices as open decisions rather than silently treating a recommendation as final.
- The repository currently contains planning documents and static dashboard mockups. Do not invent build, test, or deployment commands; use project tooling once it exists and report when validation is unavailable.

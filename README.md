# BrandRankPilot AI

BrandRankPilot AI is a proposed multi-tenant SaaS platform to help businesses understand and improve how they are discovered, represented, cited, and recommended across AI-powered search and conversational experiences.

The product is organized around three pillars:

- **Brand Intelligence:** measure visibility, mentions, citations, competitors, and trends using repeatable observations.
- **Brand Optimization:** identify evidence-backed improvements to website content, technical SEO, local presence, and authority.
- **Brand Automation:** support approved, auditable workflows while keeping people in control of external changes.

The product must report observed results transparently. AI answers vary by platform, prompt, context, and time, so the platform does not promise a fixed ranking or guaranteed recommendation.

## Live owner demo

[**Open the BrandRankPilot AI executive demo**](https://kushguglani.github.io/BrandRankPilot-AI/design/design-system/BrandRankPilot_AI_Executive_Demo.html) — a scroll-through overview of the product vision, eight-platform discovery, Hinton Studios findings, improvement priorities, architecture, prototypes, and SaaS cost direction.


## Project status

This workspace currently contains product and architecture planning documents, static HTML dashboard mockups, and reserved directory placeholders. No application code, API contracts, database migrations, tests, or integrations have been implemented. The stack and workflows below are recommendations, not a statement that a production application or its integrations have been implemented.

Hinton Studios, an AI filmmaking and video production studio in Bengaluru, is the proposed initial pilot candidate. Its use as a pilot and the proposed customer segments, pricing, competitor assessments, and success targets all require validation.

## Documentation

| Document | What it covers |
| --- | --- |
| [Documentation map and standards](docs/README.md) | Canonical document locations, status/version conventions, and navigation |
| [Product and market discovery](docs/01-product/discovery/Product_and_Market_Discovery.md) | Initial product and market findings |
| [Discovery playbook](docs/01-product/discovery/Discovery_Playbook.md) | Customer validation, discovery stages, and pilot learning |
| [Competitor research](docs/01-product/discovery/Competitor_Research.md) | Competitor landscape and capability hypotheses |
| [Product roadmap index](docs/01-product/roadmap/README.md) | Canonical roadmap location and current planning references |
| [Architecture foundation](docs/02-architecture/Architecture_Foundation.md) | Product scope and architecture direction |
| [High-Level Design (HLD)](docs/02-architecture/HLD.md) | System architecture, principles, and delivery phases |
| [Low-Level Design (LLD)](docs/02-architecture/LLD.md) | Modules, data model, APIs, workflows, security, and operations |
| [Audit automation architecture](docs/02-architecture/Audit_Automation_Architecture_and_Data_Specification.md) | Evidence-led audit and automation architecture |
| [Authoritative database design](docs/03-data/database-design/Database_Design.md) | Database Design v1.1, incorporating the confirmed review decisions |
| [Chunk 2 integration specification](docs/04-integrations/chunk-2/2_Data_Sources_and_Integrations_Specification.md) | Consolidated data-source and integration specification |
| [Integration overview](docs/04-integrations/chunk-2/2_Consolidated_Overview.md) | Executive summary of Chunk 2 decisions |
| [Implementation blueprint](docs/08-delivery/Implementation_Blueprint.md) | Proposed delivery and implementation sequence |
| [Infrastructure plan](docs/09-security-operations/Infrastructure_Plan.md) | Infrastructure and operational planning |
| [Dashboard design system](design/prototypes/stitch/brandrankpilot_ai_design_system.md) | Visual style, tokens, layout, components, and content guidance |
| [Agent instructions](AGENTS.md) | Project-specific guidance for coding agents |

## Proposed architecture

The design favors a modular monolith with independently scalable background workers. The recommended stack includes Next.js, React, and TypeScript for the web application; NestJS and TypeScript for the API; PostgreSQL (with pgvector where useful); Redis and BullMQ for asynchronous work; and provider adapters for AI, search, crawling, and analytics integrations. Authentication, provider access, and other open decisions must be finalized before implementation.

The [dashboard mockup pages](design/prototypes/stitch/) illustrate the proposed product experience. They are static design artifacts and should not be assumed to have working application behavior.

## Initial MVP direction

The planning documents propose an incremental MVP:

1. Establish authentication, organizations, tenant-scoped access, and brand onboarding.
2. Crawl authorized websites and maintain reviewable brand facts with source provenance.
3. Manage versioned query sets and collect supported AI/search observations through provider adapters.
4. Analyze mentions, recommendations, citations, and competitors, then show evidence-backed metrics.
5. Add focused audits and prioritized recommendations with human review.
6. Introduce only authorized integrations and controlled automation after the core workflow is reliable.

External or public-facing actions require permission and approval. Provider limitations, unavailable observations, costs, and measurement definitions should be visible to users.

## Current commands

No application build, test, or deployment commands are documented yet. Add them here when implementation tooling is established.

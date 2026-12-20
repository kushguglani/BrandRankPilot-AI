# BrandRankPilot AI

BrandRankPilot AI is a proposed multi-tenant SaaS platform to help businesses understand and improve how they are discovered, represented, cited, and recommended across AI-powered search and conversational experiences.

The product is organized around three pillars:

- **Brand Intelligence:** measure visibility, mentions, citations, competitors, and trends using repeatable observations.
- **Brand Optimization:** identify evidence-backed improvements to website content, technical SEO, local presence, and authority.
- **Brand Automation:** support approved, auditable workflows while keeping people in control of external changes.

The product must report observed results transparently. AI answers vary by platform, prompt, context, and time, so the platform does not promise a fixed ranking or guaranteed recommendation.

## Project status

This workspace currently contains product and architecture planning documents plus static HTML dashboard mockups. The stack and workflows below are recommendations, not a statement that a production application or its integrations have been implemented.

Hinton Studios, an AI filmmaking and video production studio in Bengaluru, is the proposed initial pilot candidate. Its use as a pilot and the proposed customer segments, pricing, competitor assessments, and success targets all require validation.

## Documentation

| Document | What it covers |
| --- | --- |
| [Product Discovery Playbook](BrandRankPilot_AI_Product_Discovery_Playbook.md) | Customer and market validation, discovery stages, MVP readiness, and pilot learning |
| [Competitor Research](BrandRankPilot_AI_Competitor_Research.md) | Competitor landscape, capability comparisons, opportunity hypotheses, and strategic questions |
| [High-Level Design (HLD)](BrandRankPilot_AI_HLD.md) | Product scope, system architecture, principles, technology recommendations, and delivery phases |
| [Low-Level Design (LLD)](BrandRankPilot_AI_LLD.md) | Proposed modules, data model, APIs, workflows, security, operations, and implementation sequence |
| [Dashboard Design System](stitch_brandrankpilot_ai_dashboard_mock/brandrankpilot_ai_design_system.md) | Visual style, tokens, layout, components, and content guidance |
| [Agent instructions](AGENTS.md) | Project-specific guidance for coding agents |

## Proposed architecture

The design favors a modular monolith with independently scalable background workers. The recommended stack includes Next.js, React, and TypeScript for the web application; NestJS and TypeScript for the API; PostgreSQL (with pgvector where useful); Redis and BullMQ for asynchronous work; and provider adapters for AI, search, crawling, and analytics integrations. Authentication, provider access, and other open decisions must be finalized before implementation.

The [dashboard mockup pages](stitch_brandrankpilot_ai_dashboard_mock/) illustrate the proposed product experience. They are static design artifacts and should not be assumed to have working application behavior.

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

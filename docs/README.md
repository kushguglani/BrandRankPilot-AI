# Documentation Map

This folder is the canonical home for product, architecture, data, integration, delivery and operations documentation. The root `README.md` links to key documents; the roadmap index lives at `docs/01-product/roadmap/README.md`.

## Structure

- `01-product/discovery/` — product discovery, competitor research, playbook and demo pages.
- `01-product/roadmap/` — approved product roadmap and milestone references.
- `02-architecture/` — architecture foundation, HLD, LLD and audit automation design.
- `03-data/database-design/` — active database design.
- `04-integrations/chunk-2/` — consolidated and source-specific integration specifications.
- `04-integrations/assets/` — integration diagrams grouped by subject.
- `08-delivery/` — implementation blueprint and delivery planning.
- `09-security-operations/` — infrastructure and operational planning.
- `05-audit-methodology/`, `06-api/`, `07-design/`, and `10-research/` — reserved sections for future specifications.
- `archive/` — superseded specifications and historical exports, not active guidance.

The subject-specific integration folders under `04-integrations/` are reserved for future separation; the current source-of-truth specifications remain together in `04-integrations/chunk-2/`.

## Scaffold Status

Directories containing only `.gitkeep` are reserved locations from the proposed project structure. They do not indicate implemented application code, API contracts, database migrations, tests, infrastructure, or approved methodology. Add substantive files when those areas are ready; do not create empty specification documents merely to fill the tree.

## Document Status and Versions

- Keep the current status and version visible in each specification. Use `Draft`, `In review`, `Approved` or `Frozen` as appropriate; do not imply implementation from an approved design.
- Maintain one active document per subject. Update that document for normal revisions instead of creating competing copies.
- Create a new version when a material change needs a separately reviewable baseline. Update its version and decision history together.
- Move superseded specifications to `archive/superseded/` and add a pointer to the active replacement.
- Keep source-specific decisions in their owning specification; summaries and indexes link to that source rather than silently replacing it.
- Treat vendor capabilities, costs, licensing and proposed product decisions as unvalidated until the source document records their validation.

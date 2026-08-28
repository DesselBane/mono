# Write a new ADR

> **This file is the single source of truth for ADR format.** Conform to the embedded template **verbatim** — date format, slug casing, header layout, and section structure all come from this file alone. **Never** read neighboring ADRs to infer formatting, and **never** conform to a local/house style, even when existing ADRs in the repo differ from this template (they may, and they may even differ from each other). The **only** thing you may derive from existing ADRs is the next sequential number — copy nothing else.

Create an ADR document for `${input:DecisionTitle}` using structured formatting optimized for AI consumption and human readability. ADRs live in a `doc/adr/` folder and use sequential numbering: `ADR-001-slug.md`, `ADR-002-slug.md`, etc. Each number must be unique across the entire monorepo.

Create the doc/adr/ directory lazily — only when the first ADR is needed.

## ADR folder location

This repo has multiple ADR folders (root `doc/adr/` plus per-package folders — see `CONTEXT-MAP.md`). Choose the folder appropriate to the decision's scope. **The folder choice does not affect format** — the template below applies identically regardless of which folder the ADR lands in.

## Inputs

- **Context**: `${input:Context}`
- **Decision**: `${input:Decision}`
- **Alternatives**: `${input:Alternatives}`

If any of the required inputs are not provided or cannot be determined from the conversation history, ask the user to provide the missing information before proceeding with ADR generation.

## Requirements

- **The embedded template is the single source of truth for format.** Conform to it verbatim. Do **not** read existing ADRs to infer date format, slug casing, header layout, or section style, and do **not** adapt to any house style that diverges from this template.
- Use precise, unambiguous language
- Structure for machine parsing and human reference
- Use coded bullet points (3-4 letter codes + 3-digit numbers) for multi-item sections
- **Decision at a glance.** If the Decision covers 3+ distinct aspects (types, naming, style rules, locations, …), render it as a one-sentence decision statement followed by an `| Aspect | Rule |` table — one row per concern, one line per cell. A single-aspect decision (e.g. "use Postgres") stays prose and omits the table.
- **Every detail has exactly one home.** A Decision table row states its rule in one line; substantial supporting detail lives only in the optional detail section, introduced once in the Decision prose ("Operational detail lives in **[Detail section]** below") — never restated in both places.
- **No implementation, migration, or rollout content — nothing that becomes false merely by work finishing.** ADRs record the decision and its lasting rules, not the work to get there. Migration steps, PR slicing, pilot slices, temporary seams/aliases, and "X is done" status claims belong in plan/handoff documents. If the user supplies such content, put it in a plan file (or ask where), never in the ADR.
- **Date format:** use ISO `YYYY-MM-DD` (e.g., `2026-06-19`). Obtain the current date from the shell (`date +%F`); never infer it from neighboring ADRs.
- **Filename format:** use `ADR-NNN-[title-slug].md`, where:
    - `NNN` is the next **monorepo wide unique** sequential 3-digit zero-padded number, derived from the **fetched merge target** plus the current branch — never from the working tree alone, which misses numbers merged since the branch started. **Fetch the target first (`git fetch origin develop2`), then call `git ls-tree -r --name-only origin/develop2 HEAD | grep -oE "ADR-[0-9]{3}" | sort -u` in the root of the monorepo and take one above the highest — this is the only thing you may copy from neighbors.** Never reuse a gap in the sequence; gaps are abandoned numbers, not free slots. Other open branches are out of scope — if two branches pick the same number, whoever merges second renumbers.
    - `[title-slug]` is **lowercase-kebab-case** (lowercase words separated by hyphens), e.g., `ADR-001-database-selection.md`. Pin the casing from this rule, never from existing filenames.

## Collision by-product

The ID scan above is the same scan [LINT.md](./LINT.md) runs, so its findings come free.
If it shows a number appearing more than once, report the collision to the user after the new ADR is written and offer the [Renumber branch](./RENUMBER.md) to resolve it.

## When to offer an ADR

All three of these must be true:

1. **Hard to reverse** — the cost of changing your mind later is meaningful
2. **Surprising without context** — a future reader will look at the code and wonder "why on earth did they do it this way?"
3. **The result of a real trade-off** — there were genuine alternatives and you picked one for specific reasons

If a decision is easy to reverse, skip it — you'll just reverse it. If it's not surprising, nobody will wonder why. If there was no real alternative, there's nothing to record beyond "we did the obvious thing."

### What qualifies

- **Architectural shape.** "We're using a monorepo." "The write model is event-sourced, the read model is projected into Postgres."
- **Integration patterns between contexts.** "Ordering and Billing communicate via domain events, not synchronous HTTP."
- **Technology choices that carry lock-in.** Database, message bus, auth provider, deployment target. Not every library — just the ones that would take a quarter to swap out.
- **Boundary and scope decisions.** "Customer data is owned by the Customer context; other contexts reference it by ID only." The explicit no-s are as valuable as the yes-s.
- **Deliberate deviations from the obvious path.** "We're using manual SQL instead of an ORM because X." Anything where a reasonable reader would assume the opposite. These stop the next engineer from "fixing" something that was deliberate.
- **Constraints not visible in the code.** "We can't use AWS because of compliance requirements." "Response times must be under 200ms because of the partner API contract."
- **Rejected alternatives when the rejection is non-obvious.** If you considered GraphQL and picked REST for subtle reasons, record it — otherwise someone will suggest GraphQL again in six months.

<adr-template>

The documentation file must follow the template below:

```md
|       Status        |             Date              |
| :-----------------: | :---------------------------: |
| [Default: Proposed] | [YYYY-MM-DD, e.g. 2026-06-19] |

<!-- Possible Status Values: Proposed, Accepted, Partially Superseded, Superseded, Revoked -->

# ADR-NNN: [Decision Title]

## Context

[Problem statement, technical constraints, business requirements, and environmental factors requiring this decision.]

## Decision

[One-sentence decision statement with clear rationale. If the decision covers 3+ distinct aspects, follow with the aspect/rule table below — one row per concern, one line per cell — deferring all detail to the detail section, introduced once here: "Operational detail lives in **[Detail section]** below." A single-aspect decision stays concise prose; omit the table.]

| Aspect     | Rule            |
| ---------- | --------------- |
| [Aspect 1] | [One-line rule] |
| [Aspect 2] | [One-line rule] |

## [Detail section — precise header, e.g. "Consumption rules"]

[Optional. Operational rules that support the decision. This is the single home for all detail behind the Decision table rows — never restate it in Decision. Omit when the Decision (table) is self-sufficient.]

## Consequences

### Positive

[Optional, only provide if there are meaningful benefits to document. Do not just restate the flipside of the negative consequences. If not, this section can be omitted.]

- **POS-001**: [Beneficial outcomes and advantages]
- **POS-002**: [Performance, maintainability, scalability improvements]
- **POS-003**: [Alignment with architectural principles]

### Negative

[Optional, only provide if there are meaningful drawbacks to document. Do not just restate the flipside of the positive consequences. If not, this section can be omitted.]

- **NEG-001**: [Trade-offs, limitations, drawbacks]
- **NEG-002**: [Technical debt or complexity introduced]
- **NEG-003**: [Risks and future challenges]

## Alternatives Considered

[Optional, only provide if there were meaningful alternatives that were seriously considered. If not, this section can be omitted.]

### [Alternative 1 Name]

- **Description**: [Brief technical description]
- **Rejection Reason**: [Why this option was not selected]

### [Alternative 2 Name]

- **Description**: [Brief technical description]
- **Rejection Reason**: [Why this option was not selected]

## FAQ

[Optional only if the user specifically mentions it]

## References

[Do a web search if needed to find relevant references. Include links to related ADRs, external documentation, and standards/frameworks referenced.]

- **REF-001**: [Related ADRs]
- **REF-002**: [External documentation]
- **REF-003**: [Standards or frameworks referenced]

</adr-template>
```

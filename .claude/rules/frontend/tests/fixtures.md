---
paths:
    - "**/*.fixture.ts"
---

# Fixtures

## What should be a fixture

Anything that is mocked or requires some setup logic and is not specific to the test, in other words reusable setup code. Examples are queries or services.

## What should NOT be a fixture

Simple methods which do not mock anything and just return data. Anything specific to the test. Examples are the render method of a l2 component test which sets up the component with its props. A function which creates a mock data object as its just a pure function returning data.

## L0/L1/L2 fixtures

Colocation is the governing principle: a fixture lives in a `test-util/` folder next to whatever it emulates, and that location defines its validity scope.

- `service/service.ts` + `service/test-util/service.fixture.ts` — never `service/service.fixture.test-util.ts`; no double suffix, a fixture always sits inside `test-util/`.
- App-wide scope: `src/test-util/*.fixture.ts` — for queries or services available everywhere.
- Feature scope: `src/<feature>/test-util/*.fixture.ts` — for a feature facade reused across that feature but not globally.
- Service scope: `src/<feature>/<service>/test-util/*.fixture.ts` — a service ships its own fixture so consumers never hand-roll a mock of it. When you mock someone else's service in a spec, the mock belongs in that service's fixture.
- Local (in-spec, not exported): declared inside `some-test.l1.spec.ts` for setup every test in that suite needs. Here it is common to see [auto fixtures](https://vitest.dev/guide/test-context.html#fixture-options).

See [ADR-077](../../../../doc/adr/ADR-077-fixtures-over-before-each-after-each.md).

## L3/L4 fixtures

Playwright fixtures for the L3/L4 tests. Composed via `mergeTests` and consumed by tests as `import { test } from "#pw/fixtures"`.

Each folder is barrelled: its `index.ts` re-exports every fixture by name **and** exports one array of all of them (`apiFixtures`, `pageFixtures`, `utilFixtures`). `index.ts` composes the final test as an explicit manifest:

```ts
mergeTests(
	globalOptionsFixture,
	...utilFixtures,
	...apiFixtures,
	...pageFixtures,
	scenarioFixture,
);
```

### Classes of fixture

- **Options** (`options.ts`) — test-run configuration (`shouldMockApi`, `tenant`, `system`). Playwright options, overridable per project/test.

- **Util** (`utils/`) — cross-cutting setup with no domain data: auth mocking, request helpers, traffic-is-mocked guards.

- **API** (`api/`) — one fixture per backend resource. Holds mutable response state (e.g. `portalsApiFixture.portals`) and mocks the matching routes in `init()`. Route handlers read the state lazily, so tests assign data in Arrange before `goto`.

- **Page model** (`pages/`) — POM (Page Object Model), wrap locators and user interactions for a region of the UI (e.g. `footerFixture.zoomSlider`, `menuFixture`). No data, no mocking.

- **Scenario** (`scenarios/`) — sits on top of the other fixtures and uses them to set up a coherent world. A scenario method (e.g. `scenarioFixture.singlePortalWithUrlTile()`) populates several API fixtures at once and returns the created entities, so tests state the world they need in one line instead of hand-wiring every resource. Data-only: it never sets the viewport or navigates — that stays in the test.

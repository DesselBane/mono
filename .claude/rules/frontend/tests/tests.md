---
paths:
    - "**/*.spec.ts"
---

# Test conventions

# Levels

In general we differentiate 5 different testing levels. Each level has its own purpose and technologies.

- Level 0 Type tests
- Level 1 Unit tests
- Level 2 Component tests
- Level 3 Integration tests
- Level 4 End-to-End tests

## File naming

`{subject}.l{level}.spec.ts` — e.g. `assert-is-defined.l1.spec.ts`. Test files are always colocated next to the implementation file. For level 3 and level 4 this sometimes does not make sense, in this case they may be put into the `test-e2e` folder.

In case a file is needed for the tests but does not contain tests itself it is a `test-util` and called `{helper subject}.test-util.ts`, or it is inside a `__test-util__` folder.

## AAA — mandatory in every `it()` block

```ts
it("description", () => {
	// Arrange
	// Act
	// Assert
});
```

No exceptions, even when one section is trivial.
For level 2 and higher multiple Act/Assert blocks are allowed.
Assert blocks contain only assertions — an action (click, select, fill, navigate) belongs in an Act block; if it happens after an assertion, start a new `// Act` block.

## Place cleanup code next to the code it cleans up

```ts
// ✅ — each cleanup lives next to what it registers
function setup() {
	const resource = acquireResource();
	onTestFinished(() => resource.release());
}
```

```ts
// ❌ — cleanup disconnected from registration
function setup() {
	const resource = acquireResource();
	return resource;
}

it("test", () => {
	const resource = setup();
	// ... test code ...
	resource.release(); // easy to forget, and won't run if the test throws
});
```

## Setup

A setup establishes the scenario — the shared world — a group of tests runs on.
Tests in that group differ in actions and assertions, not in scenario.
Arrangement specific to a single test stays local to that test, on top of the setup; anything multiple tests use is extracted into the setup.
Start local, then extract.

Setup code stays within the test file, so the starting state is understandable without clicking through other files.
Anything bigger is a [fixture](./fixtures.md) — fixtures do a form of setup too, but the setup we talk about here is the test file's own.

One setup per describe block.
A simple file is 1 file / 1 describe / 1 setup.
Describes partition the module into sub-exports and, within those, into use cases.

An outer setup may be shared across inner describes.
A new scenario gets its own describe whose setup shadows the outer one.

With exactly one setup, name it `setup`.
With several, each name carries scenario context, e.g. `setupEmptyGrid`.

Keep parameters to the minimum: only the dimension the tests actually vary.
Bake in everything else.

The concept materializes differently per level: a local fixture (parameterless case), a `setup()` function (parameterized case), or — at L3/L4 — everything before the first `test.step`.
The concept matters, not the form.

See [fixtures.md](./fixtures.md) and [ADR-077](../../../../doc/adr/ADR-077-fixtures-over-before-each-after-each.md).

## Test Fixtures

[See](./fixtures.md). Vitest ([Test Context](https://vitest.dev/guide/test-context)) and Playwright ([Fixtures](https://playwright.dev/docs/test-fixtures)) both support fixtures. In both cases they can be declared at various stages. They always produce a new `it`/`test` method making it very verbose what the current context is and where it is configured.

## Locators

Whenever a test touches the DOM (L2+) it does so through locators — see the [locator rules](./locators.md).

## Timers and waiting

Never actively wait for a certain amount of time in a test. Instead, check why we are waiting and fix the underlying problem. If we wait for something to happen (L2+) use a locator in an `expect` statement or its `waitFor` (L3+) method. If we need to verify that something is happening after a certain amount of time then mock the timers and advance them to the desired time.

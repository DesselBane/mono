---
paths:
    - "**/*.l2.spec.ts"
---

# Component tests (L2)

Component tests are like unit tests but for vue components. These tests should also be very small in scope. They have access to the DOM and render the component in a real environment (not `jsdom`/`happy-dom`).

## ✅ When to use L2 tests

They are used to ensure that components behave and render correctly in different environments.

## ❌ When not to use L2 tests

They should not tests larger constructs with more state (use [level 3](./l3-integration-tests.md) or [level 4](./l4-e2e-tests.md) tests instead).
The interplay of two systems (e.g. a form driving a tile grid) belongs at L3, not L2.

## Technology

For this level we use [`vitest browser mode`](https://vitest.dev/guide/browser/). Never use `@vue/test-utils` `mount` or `shallowMount` for this level.

## Locators

Follow the [locator rules](./locators.md) — in particular [locators, never `HTMLElement`](./locators.md#locators-never-htmlelement).
Assert on them with `expect.element` per [ADR-029](../../../../doc/adr/ADR-029-level-2-tests-always-use-expect-element.md).

## Realism

Mount the real component with fake data at the edges — queries and services go through fixtures.
Never stub children or the component under test; a wrapper component hosting the real thing is fine.
If the real wiring is too heavy to mount, the test wants to be [L3](./l3-integration-tests.md), or the component wants decomposing.

## Interact with the browser, not the DOM

Use locator/`userEvent` APIs.
`dispatchEvent` and other synthetic events are always a red flag — they simulate the DOM, not what a user does.
When the locator/`userEvent` API has a gap, use browser-level emulation instead, e.g. CDP touch gestures via [`vitest-plugin-touch-commands.ts`](../../../../libraries/configs/src/vitest-plugin-touch-commands.ts).

## Screenshots

Read [the screenshot tests documentation](./screenshot-tests.md)

## Relevant ADRs

- [ADR-029 Level 2 Tests Always Use expect.element](../../../../doc/adr/ADR-029-level-2-tests-always-use-expect-element.md)

---
paths:
    - "**/*.l3.spec.ts"
---

# Integration tests (L3)

Integration tests test user flows and features but still mock the backend.
A real backend is oftentimes not needed to ensure that the UI works correctly.
They should be written from the users perspective, meaning that ideally inputs etc. are selected the same way a user would select them e.g. by their label and not by a test id or class.

## ✅ When to use L3 tests

Each feature and user flow should have at least one integration test.

Larger UI constructs with more state should be tested on this level (e.g. a whole page or a complex component with a lot of state).

Testing error states and edge cases of user flows is easier on this level compared to level 4, because the backend is mocked and therefore easier to control.

## ❌ When not to use L3 tests

When the feature involves a lot of backend interaction and state management it might be easier to test it with a full working backend ([level 4](./l4-e2e-tests.md)). For smaller constructs with less state [level 1](./l1-unit-tests.md) or [level 2](./l2-component-tests.md) tests might be more appropriate.

## Technology

For this level we use [`playwright`](https://playwright.dev/docs/writing-tests).

## Large Tests with many steps

Rules for [`test.step`](./test-steps.md) apply.

## Screenshots

Read [the screenshot tests documentation](./screenshot-tests.md)

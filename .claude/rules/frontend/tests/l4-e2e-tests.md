---
paths:
    - "**/*.l4.spec.ts"
---

# End-to-End tests (L4)

End-to-End tests test user flows and features with a full working backend in place.
These tests are the most expensive/slow ones.
Like integration tests they should be written from the users perspective.
There should be at least one test per critical path/feature.

## Technology

For this level we use [`playwright`](https://playwright.dev/docs/writing-tests).

## Large Tests with many steps

Rules for [`test.step`](./test-steps.md) apply.

## Screenshots

Read [the screenshot tests documentation](./screenshot-tests.md)

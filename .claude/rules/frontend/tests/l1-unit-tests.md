---
paths:
  - "**/*.l1.spec.ts"
---

# Unit tests (L1)

## ✅ When to use L1 tests

Unit tests are used to tests algorithms or data driven logic. They are used to help in development and should not be the only test level which ensures that a feature works as intended.

## ❌ When not to use L1 tests

They are not used for anything which is related to the DOM or visuals (use [level 2](./l2-component-tests.md) tests instead).

They should not tests larger constructs with more state (use [level 3](./l3-integration-tests.md) or [level 4](./l4-e2e-tests.md) tests instead).

## Technology

For this level we use [`vitest`](https://vitest.dev/)

## Relevant ADRs
- [ADR-008 No interfaces just for the tests](../../../../doc/adr/ADR-008-no-interfaces-just-for-the-tests.md)

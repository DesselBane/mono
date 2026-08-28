---
paths:
  - "**/*.l0.spec.ts"
---

# Type tests (L0)

Type tests are used to make sure that more complex types work as expected. Typescript can be very complex and for some custom types this might make sense. One example is the `Result` type which is a type union of 3 different classes.

## When to use L0 tests

Only for genuinely complex type logic:
- ✅ Generic type utilities, conditional types, feature composition contracts — where the inferred type could be wrong even though the code compiles. [Canonical example](../../../../libraries/pivot-table/src/headless/composition.l0.spec.ts)
- ❌ Plain interface shapes, basic union types, function signatures trivially verifiable at a glance — TypeScript already enforces those; don't restate them as tests

## Technology

For this level we use [`vitest with its type testing feature`](https://vitest.dev/guide/testing-types.html)

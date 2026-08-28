---
paths:
    - "**/*.l3.spec.ts"
    - "**/*.l4.spec.ts"
---

# Test steps: `test.step()` replaces `it()`

Loading the page takes seconds, so level 3/4 tests use very few `test()` blocks and structure them with [`test.step()`](https://playwright.dev/docs/api/class-test#test-step) blocks instead. Each step stands in for the singular `it()` known from unit tests and therefore inherits its AAA rules (see [test conventions](./tests.md)):

- Every step is annotated with AAA comments.
- `// Arrange` is optional per step — the surrounding `test()` has a global Arrange before the first step. Add a step-local `// Arrange` (also between Act/Assert pairs) only when the step needs its own setup.
- A step usually has one or more Act/Assert pairs; the no-actions-in-Assert rule applies.

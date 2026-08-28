---
paths:
  - "**/*.l2.spec.ts"
  - "**/*.l3.spec.ts"
  - "**/*.l4.spec.ts"
---

# Screenshot tests

For any visual tests (levels 2,3,4) there is the option to create a screenshot of the page (or any element) and compare it pixel by pixel to an image taken previously. Screenshot tests are a golden sample test.

## Where/When should screenshots be used

TL;DR: Use only when DOM assertions are insufficient:
- ✅ Canvas rendering, complex layout where position and size relationships matter, visual styles (colors, fonts, etc)
- ❌ Simple components where `expect.element()` assertions already prove correctness

**Disclaimer**: Currently as of 19.11.25 we can not run level 4 tests on any arbitrary branch. As long as we have this limitation, we are also unable to generate/use screenshots for level 4 tests reliably in CI.

There are a couple of reasons where screenshots are really good, keep in mind though that they increase the size of our repo and should be used sparingly. In these situations they add a lot of value:

- Whenever the styling of a component or page is to be tested. This could be hover styles or just how the component/page looks in its default state. When creating screenshots for this purpose try to create one which incorporates all styling elements instead of one per styling element
- Whenever there aren't a lot of tests and writing tests would be very time consuming. This way we at least notice when things change. Keep in mind though that expectation based tests are ideally better (aka don't use screenshots to be lazy)

## Stability Challenges

These screenshots have some stability challenges (see [Vitest: Visual Regression Testing](https://vitest.dev/guide/browser/visual-regression-testing.html) and [Playwright: Visual comparisons](https://playwright.dev/docs/test-snapshots) for more info).

We circumvent these challenges by comparing screenshots only against screenshots from the same system (not same os, same physical system). To do this we have the hostname as part of the screenshot filename. The hostname for our CI is simply `CI`. This in turn requires that the screenshots are created and updated in our CI as well. For this we have a special pipeline [/eng/pipelines/update-screenshots.pipeline.yml](../../../../eng/pipelines/update-screenshots.pipeline.yml) ([which can be triggered here](https://bc-tfs.activedirectory.bissantz.de/tfs/DefaultCollection/DeltaMaster%20Add-Ons/_build?definitionId=262)).

## Golden sample test and how to handle

Golden sample tests compare the current test output with the last known good test output. If the current output is different to the past the test fails. Screenshot and (DOM) snapshot tests are in this category.

They are different to expectation tests in the sense that a golden sample test failure does not necessarily mean that there is an error, it first and foremost means that something changed. Therefore, the developer must decide if there is an error or not. In case of an error, fix it in the application otherwise, update the screenshot. Any screenshot updates in a PR must also be reviewed.

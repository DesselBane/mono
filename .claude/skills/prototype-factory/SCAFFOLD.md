# Scaffolding a prototype

## Frontend or frontend + backend?

Decide this yourself from the idea — the user does not distinguish frontend from backend.
An idea needs a backend when it must persist data, talk to external systems, or run logic that cannot live in the browser.
Backends are TypeScript Node with tRPC as the communication layer, never C# — see [ADR-072](../../../doc/adr/ADR-072-typescript-node-trpc-for-prototype-backends.md).

## Layout

- Frontend-only: a single package at `prototypes/<slug>/`.
- With backend: two packages, `prototypes/<slug>/app/` (Vue + Vite) and `prototypes/<slug>/server/` (Node + tRPC), sharing the tRPC router types.

`pnpm-workspace.yaml` already covers `prototypes/**/*`.

## Package shape

Model each `package.json`, `tsconfig.json`, and ESLint config on the closest existing workspace package (a product client app for the frontend, a `libraries/*` package for config wiring) — the repo is the source of truth for current conventions, this file is not.

Requirements regardless of template:

- Package names carry a `prototype-` prefix, e.g. `prototype-<slug>` / `prototype-<slug>-server`.
- Wire up `dev`, `typecheck`, and `lint` scripts; verify all three run before the first commit.
- No test setup — prototypes carry no test obligation.
- Frontend is Vue + Vite and consumes the design-system as a workspace dependency.
- The dev server must work behind a path prefix: Vite `base` reads `process.env.PROTOTYPE_BASE_PATH ?? "/"`, and in the container the preview proxy serves the Job at `/<job>/` without stripping the prefix.
- A backend never gets its own preview route: the Vite dev server proxies `<base>api` to the backend's local port, so the browser only ever talks to one origin and prefix.

Run `pnpm install` from the workspace root after adding the packages.

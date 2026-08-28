# Bissantz Service Monorepo

This mono repo uses C#/dotnet for backend projects and Vue/Typescript for frontend projects.

## Frontend

The frontend uses pnpm as a package manager and TurboRepo as a build system.
Dont `cd` into package directories instead run `pnpm -F <package-name> <script>` for any package level script. Always use the `-F` flag (not `--filter`).
For scripts defined in the workspace root run them with the `-w` flag: `pnpm -w <script>`.
Scripts with the trailing `_` suffix sidestep turbo, use these when passing arguments like `pnpm -F <package-name> test_ my-test.l1.spec.ts`.
Use `pnpm -F <package-name> typecheck` and `pnpm -F <package-name> lint` to check any work done in the frontend. Use the Grep tool for obtaining the package name from `package.json`.

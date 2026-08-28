<!-- generated file — do not edit here. Edit libraries/ado-server-tools/skills/ado-server/references/changelog.md instead. -->
# Workflow: Changelog

**Trigger:** User asks what changed since a build or commit, or `$ARGUMENTS` starts with `changelog`.

See [MCP Tool Reference and API Reference](./mcp-tools-and-api.md) for the tools and endpoints used below.

## Input Resolution

Determine the **base commit SHA** from the user's input:

1. **Build URL** — if input contains `/_build/results?buildId=`, extract the `buildId` from the query parameter, then proceed as build ID.
2. **Build ID** (purely numeric input) — fetch build metadata:
    ```
    ado_get(server, collection, project, path="/build/builds/{buildId}")
    ```
    Extract the `sourceVersion` field — this is the commit SHA.
    **Repository check:** Compare `repository.name` from the response against the local `repository` from Step 0.
    If they differ, warn the user (see [Repository Mismatch Check](./repository-mismatch-check.md)) and stop unless confirmed.
3. **Commit SHA** (hex string, 7-40 chars) — use directly.

## Steps

1. **Resolve repository name:** Use the `repository` value from Step 0's `parse_ado_remote` call.

2. **Get default branch:**

    ```
    ado_get(server, collection, project, path="/git/repositories/{repo}")
    ```

    Use the `defaultBranch` field.
    Strip `refs/heads/` prefix for git operations (e.g., `refs/heads/main` → `main`).

3. **Fetch latest from default branch:**

    ```bash
    git fetch origin {defaultBranch}
    ```

4. **Ensure the base commit is available locally:**

    ```bash
    git cat-file -t {commit}
    ```

    If this fails (commit not found), fetch it:

    ```bash
    git fetch origin {commit}
    ```

    If it still fails, report: "Commit {commit} not found locally or on the remote." and stop.

5. **Check if there are changes:**

    ```bash
    git rev-list --count {commit}..origin/{defaultBranch}
    ```

    If the count is `0`, report: "Default branch is at the same commit as the build — no new changes." and stop.

6. **Collect commit log:**

    ```bash
    git log --format='%h %an <%ae> %s' {commit}..origin/{defaultBranch}
    ```

7. **Collect file stats:**

    ```bash
    git diff --stat {commit}..origin/{defaultBranch}
    ```

8. **Collect full diff:**
    ```bash
    git diff {commit}..origin/{defaultBranch}
    ```

## Output

Present three sections:

1. **Commit Log** — all commits between the base commit and `origin/{defaultBranch}`, showing short SHA, author, and commit message.

2. **File Overview** — `git diff --stat` output, grouped by top-level directory or component to show which areas were touched.
   Include total files changed, insertions, and deletions.

3. **Narrative Summary** — a prose summary describing the changes conceptually: what features were added, what bugs were fixed, what was refactored.
   Written as a briefing for someone who wants to understand what the next build will include without reading diffs.

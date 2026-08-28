<!-- generated file — do not edit here. Edit libraries/ado-server-tools/skills/ado-server/references/pipeline-analysis.md instead. -->
# Workflow: Pipeline Analysis

**Trigger:** User provides a pipeline URL (containing `/_build/results?buildId=`) or a numeric build ID, or asks about a build failure.

See [MCP Tool Reference and API Reference](./mcp-tools-and-api.md) for the tools and endpoints used below.

## Steps

1. **Parse input:** Extract `buildId` from URL query parameter, or use the numeric ID directly.

2. **Fetch build metadata:**

    ```
    ado_get(server, collection, project, path="/build/builds/{buildId}")
    ```

    Note the `definition.id` for step 6, and the `sourceBranch`, `requestedFor`, `startTime`, `finishTime`, `result`.
    **Repository check:** Compare `repository.name` from the response against the local `repository` from Step 0.
    If they differ, warn the user (see [Repository Mismatch Check](./repository-mismatch-check.md)) and stop unless confirmed.

3. **Fetch timeline:**

    ```
    ado_get(server, collection, project, path="/build/builds/{buildId}/timeline")
    ```

    From the `records` array, identify entries where `result` is `"failed"` and `type` is `"Task"`.
    Note their `log.id` and any `issues[]` entries.

4. **Fetch logs for each failed task:**

    ```
    ado_get(server, collection, project, path="/build/builds/{buildId}/logs/{logId}", accept="text/plain")
    ```

    Extract error lines matching: `##[error]`, `error:`, `error `, `FAILED`, `fatal:`, `fatal `, `exception:`, `exception ` (case-insensitive).
    Focus your analysis on these error lines rather than dumping the full log.

5. **Fetch associated commits:**

    ```
    ado_get(server, collection, project, path="/build/builds/{buildId}/changes")
    ```

6. **Check out the build's source branch** so local files match what the build ran against.
   Strip `refs/heads/` prefix from `sourceBranch` (from step 2), and fetch it: `git fetch origin {sourceBranch}` (or `git fetch origin {sourceVersion}` — the commit SHA from build metadata — if the branch no longer exists).

    **Default: a separate git worktree**, non-conflicting with the current working tree:
    - `git worktree add <path> origin/{sourceBranch}` (or `origin/{sourceVersion}` / `{sourceVersion}` as the fallback)
    - Explore the build's source from `<path>` instead of the current working tree.
    - Remove it once the analysis is done: `git worktree remove <path>`

    **Only check out directly into the current working tree if the user asks for that, or a worktree is not possible.**
    Before doing so, tell the user any uncommitted changes will be stashed and get their OK:
    - Note the current branch: `git branch --show-current` (or `git rev-parse HEAD` if detached)
    - Stash uncommitted changes if any: `git stash -u`
    - Checkout: `git checkout origin/{sourceBranch} --detach` (or `git checkout {sourceVersion} --detach` as the fallback)

7. **Fetch pipeline definition:**

    ```
    ado_get(server, collection, project, path="/build/definitions/{definitionId}")
    ```

    If `process.yamlFilename` is present, read that YAML file from the local repo.
    Follow `template:` references to read template files too.

8. **Analyse and report** — provide:
    - **Error summary**: What failed and one-sentence root cause
    - **Detailed analysis**: Walk through error logs, connect to pipeline steps and source code
    - **Root cause**: Distinguish symptom (error message) from cause (what's actually wrong).
      Identify the responsible commit if applicable.
    - **Suggested fix**: Concrete steps with code/config changes
    - **Prevention**: How to prevent this class of error in the future

    Common failure categories: build errors, test failures, deployment errors, infrastructure errors, configuration errors, dependency issues.

9. **Clean up:**
    - If a worktree was used: `git worktree remove <path>`.
    - If checked out directly: `git checkout {originalBranch}` (or `git checkout {originalCommit}` if was detached), then `git stash pop` if stashed.

<!-- generated file — do not edit here. Edit libraries/ado-server-tools/skills/ado-server/references/pr-review.md instead. -->
# Workflow: PR Review

**Trigger:** User provides a PR ID (numeric) or a PR URL, or asks to review a PR.

See [MCP Tool Reference and API Reference](./mcp-tools-and-api.md) for the tools and endpoints used below.

## Steps

1. **Parse input:** Extract PR ID from the URL path or use the numeric ID directly.

2. **Fetch PR metadata:**

    ```
    ado_get(server, collection, project, path="/git/repositories/{repo}/pullrequests/{prId}")
    ```

    Note `sourceRefName`, `targetRefName`, `title`, `description`, `createdBy`, `creationDate`, `status`.
    **Repository check:** Compare `repository.name` from the response against the local `repository` from Step 0.
    If they differ, warn the user (see [Repository Mismatch Check](./repository-mismatch-check.md)) and stop unless confirmed.

3. **Generate local git diffs:**
   Strip `refs/heads/` prefix from source and target branch names, then:

    ```bash
    git fetch origin {sourceBranch} {targetBranch}
    git diff --name-status origin/{targetBranch}...origin/{sourceBranch}
    git diff --stat origin/{targetBranch}...origin/{sourceBranch}
    git diff origin/{targetBranch}...origin/{sourceBranch}
    git log --oneline origin/{targetBranch}...origin/{sourceBranch}
    ```

    **If the source branch no longer exists** (e.g., already merged and deleted), `git fetch` will fail.
    In this case, check if the PR metadata contains `lastMergeSourceCommit.commitId` and use that commit SHA instead of the branch name: `git fetch origin {commitId}` then diff against `{commitId}` instead of `origin/{sourceBranch}`.

    **If git operations fail for any other reason, report the error to the user and stop.**
    Do NOT fall back to API-based changes.

4. **Fetch PR comment threads:**

    ```
    ado_get(server, collection, project, path="/git/repositories/{repo}/pullrequests/{prId}/threads")
    ```

    Filter out system-generated threads (where all comments have `commentType: "system"`).
    Show human comments.

5. **Check out the source branch** so you can explore the full codebase in its PR state.
   Ask the user whether to use a separate git worktree or check out directly into the current working tree — likely a per-user preference worth remembering, e.g. in this repo's CLAUDE.md.

    **Worktree** (non-conflicting with the current working tree): needs no permission, since it never touches the user's working tree.
    - `git worktree add <path> origin/{sourceBranch}` (or `{commitId}` if the deleted-branch SHA fallback was used in step 3)
    - Explore the PR from `<path>` instead of the current working tree.
    - Remove it once the review is done: `git worktree remove <path>`

    **Direct checkout**: ask permission before checking out — it touches the user's real working tree.
    - Note the current branch: `git branch --show-current` (or `git rev-parse HEAD` if detached)
    - Stash uncommitted changes if any: `git stash -u`
    - Checkout: `git checkout origin/{sourceBranch} --detach` (or `git checkout {commitId} --detach` if the deleted-branch SHA fallback was used in step 3)

6. **Gather context:**
    - Read CLAUDE.md files in or near affected directories
    - Read related files that changed code imports, extends, or interfaces with
    - Use Glob and Grep to find similar patterns and conventions

7. **Review the PR** covering:
    - **Summary**: What the PR does
    - **Code Quality**: Readability, naming, maintainability
    - **Correctness**: Logic errors, edge cases, error handling
    - **Security**: Injection, XSS, secrets, OWASP top 10
    - **Performance**: Inefficiencies, N+1 queries
    - **Architecture**: Adherence to project patterns
    - **Testing**: Whether changes are adequately tested

    Be specific — reference file paths and line numbers.
    Distinguish blockers from suggestions.

8. **Clean up:**
    - If a worktree was used: `git worktree remove <path>`.
    - If checked out directly: `git checkout {originalBranch}` (or `git checkout {originalCommit}` if was detached), then `git stash pop` if stashed.

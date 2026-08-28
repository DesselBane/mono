<!-- generated file — do not edit here. Edit libraries/ado-server-tools/skills/ado-server/references/pr-creation.md instead. -->
# Workflow: PR Creation

**Trigger:** User asks to create a PR, or `$ARGUMENTS` starts with `create`.

See [MCP Tool Reference and API Reference](./mcp-tools-and-api.md) for the tools and endpoints used below.

## Steps

1. **Verify branch is pushed:**

    ```bash
    CURRENT_BRANCH=$(git branch --show-current)
    git rev-list --count "origin/$CURRENT_BRANCH..HEAD" 2>/dev/null
    ```

    If the branch is not tracked or has unpushed commits, inform the user and ask if they want to push.
    If yes: `git push -u origin $CURRENT_BRANCH`.
    If no: stop.

2. **Check for existing PR:**

    ```
    ado_get(server, collection, project, path="/git/repositories/{repo}/pullrequests?searchCriteria.sourceRefName=refs/heads/{branch}&searchCriteria.status=active")
    ```

    If a PR exists, inform the user (show title and ID) and ask if they want to update it instead.
    If yes, switch to the [PR Update workflow](./pr-update.md).

3. **Get default branch:**

    ```
    ado_get(server, collection, project, path="/git/repositories/{repo}")
    ```

    Use the `defaultBranch` field (strip `refs/heads/` prefix) as the target branch.

4. **Gather commit information:**

    ```bash
    git log --oneline "origin/{targetBranch}..{currentBranch}"
    ```

5. **Determine the ADO work item ID:**
    - First try to extract a standalone 2–6 digit work item ID from the branch name (e.g. `feature/2089-foo` → `2089`).
    - Verify the ID via `ado_get(server, collection, project, path="/wit/workitems/{id}")` and confirm the work item title with the user.
    - If the branch name contains no such number or the lookup fails, ask the user for the work item ID (numeric, e.g. `2089`).

6. **Check for PR template:**
   Use Glob to check for `.azuredevops/pull_request_template.md` in the repo root.
   If found, read it.

7. **Determine the language:** Check for an explicit user preference (stated in the conversation, or a project convention such as a CLAUDE.md note).
   Otherwise, use the conversation's current language — both English and German are fine.

8. **Generate title and description:**

    **Title format:** `Icon Component - Change description`
    - **Icon**: Infer from commit messages by majority vote:
        - 🐞 if majority indicate bug fixes (`fix`, `bugfix`, `hotfix`)
        - 🏗️ if majority indicate refactoring (`refactor`, `cleanup`, `restructure`)
        - 📖 if majority indicate documentation (`docs`, `documentation`)
        - 🏆 for features or if unclear (default)
        - Tie-break: use the most recent commit's category
    - **Component**: Derive from conventional commit scopes first, then from file paths if no scopes
    - **Change description**: Concise summary of the changes, in the language determined in step 7

    **Description**: In the language determined in step 7.
    - If PR template found: use template as structure, fill in sections from commit log
    - If no template: create description with a summary of changes and a list of commits
    - The work-item association is carried by the work-item link on the PR, not the description

9. **Present to user for review:** Show generated title and full description.
   Apply changes if requested.
   Repeat until approved.

10. **Create the PR:**

    ```
    ado_post(server, collection, project, path="/git/repositories/{repo}/pullrequests", body='{"sourceRefName":"refs/heads/{source}","targetRefName":"refs/heads/{target}","title":"{title}","description":"{description}","workItemRefs":[{"id":"{id}"}]}')
    ```

11. **Report result:** Show the PR URL and ID.

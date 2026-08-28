<!-- generated file — do not edit here. Edit libraries/ado-server-tools/skills/ado-server/references/pr-update.md instead. -->
# Workflow: PR Update

**Trigger:** User asks to update a PR, or `$ARGUMENTS` starts with `update`.

See [MCP Tool Reference and API Reference](./mcp-tools-and-api.md) for the tools and endpoints used below.

## Steps

1. **Find the PR:**

    ```
    ado_get(server, collection, project, path="/git/repositories/{repo}/pullrequests?searchCriteria.sourceRefName=refs/heads/{currentBranch}&searchCriteria.status=active")
    ```

    - If no PR found: ask the user for the PR ID, then fetch it:
        ```
        ado_get(server, collection, project, path="/git/repositories/{repo}/pullrequests/{prId}")
        ```
    - If one PR found: use it
    - If multiple found: show list (ID + title), ask user which one

2. **Show current PR state:** Display current title and description.

3. **Ask what to update:** Title, description, or work-item link.

4. **Generate updated values** following the same formatting rules as the [PR Creation workflow](./pr-creation.md) (language rule, title schema with icon/component, no work-item ID in the title).

5. **Present changes for confirmation:** Show old vs. new values.

6. **Update the PR:**

    ```
    ado_patch(server, collection, project, path="/git/repositories/{repo}/pullrequests/{prId}", body='{"title":"{newTitle}","description":"{newDescription}"}')
    ```

    Only include fields that are being changed.

7. **Report result:** Confirm the update and show the PR URL.

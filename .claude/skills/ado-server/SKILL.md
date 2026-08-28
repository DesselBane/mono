---
name: ado-server
description: Work with Azure DevOps Server — analyse pipeline failures, review pull requests, create and update pull requests, generate changelogs since a given build or commit, and read/query/update work items via the domain tools. Use when the user mentions ADO pipelines, builds, PRs, changelogs, work items, or pastes Azure DevOps URLs. Also trigger for PR creation/update requests in repositories with an Azure DevOps Server remote.
allowed-tools: Bash(git remote get-url *), Bash(git branch --show-current), Bash(git rev-list *), Bash(git rev-parse *), Bash(git log *), Bash(git diff *), Bash(git fetch origin *), Bash(git cat-file *), Read, Glob, Grep, mcp__ado-server__parse_ado_remote, mcp__ado-server__ado_get, mcp__ado-server__work_items_get, mcp__ado-server__work_items_query, mcp__plugin_ado-server-tools_ado-server__parse_ado_remote, mcp__plugin_ado-server-tools_ado-server__ado_get, mcp__plugin_ado-server-tools_ado-server__work_items_get, mcp__plugin_ado-server-tools_ado-server__work_items_query
argument-hint: <PIPELINE_URL_OR_BUILD_ID | PR_ID_OR_URL | create | update | changelog>
---
<!-- generated file — do not edit here. Edit libraries/ado-server-tools/skills/ado-server/SKILL.md instead. -->


# Azure DevOps Unified Skill

## Step 0: Detect ADO Connection

1. Run `git remote get-url origin` via Bash.
2. Call `parse_ado_remote` with the remote URL.
3. If parsing fails, tell the user this skill only works with Azure DevOps Server repositories and stop.
4. If `parse_ado_remote` fails because the `ado-server` MCP server is not running (tool not found / connection error), the `ADO_PAT` environment variable is most likely missing.
   Follow [Authorization Troubleshooting](./references/authorization-troubleshooting.md) and stop.
5. Store the returned `server`, `collection`, `project`, `repository` values — use them for ALL subsequent `ado_get`, `ado_post`, `ado_patch`, `ado_delete` calls.

## MCP-only rule

All ADO REST calls MUST go through the `ado-server` MCP tools (`ado_get`/`ado_post`/`ado_patch`/`ado_delete`) or the domain tools below.
Never call the API directly (curl, `Invoke-RestMethod`, fetch, scripts).
If a call cannot be made with these tools, stop, report the tool gap to the user, and propose fixing the MCP server instead.

## Domain tools

Alongside the generic REST proxy, this server exposes modeled Domain Tools — prefer them over the generic proxy when they cover the task.
Each is named `<resource>_<command>`, e.g. `work_items_get`, `work_items_query`, `work_items_update`, `pull_requests_create`, `branches_grant_permissions`.
The exhaustive, always-current list of Resources and Commands lives in [`../../src/ado/registry.ts`](../../src/ado/registry.ts) — check it, do not assume this list is complete.

Route requests about reading/searching/updating work items to these tools directly, without needing a dedicated workflow reference file.

## Routing

Pick the workflow matching the user's request and read its reference file before proceeding.

| Workflow          | Trigger                                                                                          | Reference                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| Pipeline analysis | Pipeline URL (containing `/_build/results?buildId=`) or numeric build ID, or a build failure ask | Read [references/pipeline-analysis.md](./references/pipeline-analysis.md) before proceeding |
| PR review         | PR ID (numeric) or PR URL, or a request to review a PR                                           | Read [references/pr-review.md](./references/pr-review.md) before proceeding                 |
| PR creation       | Request to create a PR, or `$ARGUMENTS` starts with `create`                                     | Read [references/pr-creation.md](./references/pr-creation.md) before proceeding             |
| PR update         | Request to update a PR, or `$ARGUMENTS` starts with `update`                                     | Read [references/pr-update.md](./references/pr-update.md) before proceeding                 |
| Changelog         | Ask about what changed since a build or commit, or `$ARGUMENTS` starts with `changelog`          | Read [references/changelog.md](./references/changelog.md) before proceeding                 |

Shared references, linked from the workflow files above where relevant:

- [references/mcp-tools-and-api.md](./references/mcp-tools-and-api.md) — MCP tool reference and Azure DevOps API endpoint tables.
- [references/repository-mismatch-check.md](./references/repository-mismatch-check.md) — what to do when a fetched resource belongs to a different repository than the local checkout.
- [references/authorization-troubleshooting.md](./references/authorization-troubleshooting.md) — steps to take when `ADO_PAT` is missing or invalid.

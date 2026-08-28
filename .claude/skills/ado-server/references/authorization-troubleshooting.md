<!-- generated file — do not edit here. Edit libraries/ado-server-tools/skills/ado-server/references/authorization-troubleshooting.md instead. -->
# Authorization Troubleshooting

The `ado-server` MCP server ships with the [`@bissantz/ado-server-tools`](https://www.npmjs.com/package/@bissantz/ado-server-tools) package (either via this repo's `.mcp.json` or a plugin install).
A failing tool call can have several causes — work through them in this order instead of assuming the PAT is at fault.

## 1. Server unavailable / tools not found

This is not an authorization problem.
Check that `.mcp.json` (repo-local install) or the plugin's `mcpServers.ado-server` entry points at a built `dist/main.js`.

## 2. HTTP 401 on a collection-level endpoint

Collection-level endpoints (e.g. `ExtensionManagement`) return HTTP 401 when a `project` parameter is supplied.
That 401 is a routing problem, not an authorization problem — retry with `project` omitted.

## 3. Other HTTP 401/403 — check the PAT

First check whether a PAT exists at all: is `ADO_PAT` set in the environment (e.g. `test -n "$ADO_PAT"`)?
This is the user's most likely first follow-up question, so answer it before anything else.

**If `ADO_PAT` is not set**, that is almost certainly the cause — give the user the instructions below.

**If `ADO_PAT` is set**, the most likely cause is that the token is invalid, expired, or missing scopes; a server-side permission denial for that specific resource is also possible.
Say so as a likelihood, not a certainty.

> **The Azure DevOps MCP server got an authorization error — the most likely cause is that `ADO_PAT` is not set or is invalid.**
>
> You need a Personal Access Token (PAT) for your Azure DevOps Server instance.
>
> **How to create a PAT:**
>
> 1. Open your Azure DevOps Server in the browser.
> 2. Click your profile picture (top right) → **Security** → **Personal access tokens**.
> 3. Click **+ New Token**.
> 4. Give it a descriptive name (e.g. `claude-code`).
> 5. Set the expiration as desired.
> 6. Select the required scopes:
>     - **Code**: Read & Write (for PR creation/update and repository access)
>     - **Build**: Read (for pipeline analysis)
> 7. Click **Create** and copy the token.
>
> **How to provide the PAT to Claude Code:**
>
> Add it to your shell environment (e.g. `~/.bashrc`, `~/.zshrc`, or `~/.env`):
>
> ```bash
> export ADO_PAT="your-personal-access-token"
> ```
>
> Then restart your terminal / Claude Code session so the MCP server picks it up.

After providing these instructions, **stop** — do not attempt any further ADO API calls.

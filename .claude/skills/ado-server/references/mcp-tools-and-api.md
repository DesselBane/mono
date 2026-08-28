<!-- generated file — do not edit here. Edit libraries/ado-server-tools/skills/ado-server/references/mcp-tools-and-api.md instead. -->
# MCP Tool Reference

These generic MCP tools are available via the `ado-server` server (domain tools such as `work_items_*`/`pull_requests_*` exist alongside them):

| Tool               | Parameters                                                     | Description                      |
| ------------------ | -------------------------------------------------------------- | -------------------------------- |
| `ado_get`          | server, collection, project?, path, apiVersion?, accept?       | HTTP GET                         |
| `ado_post`         | server, collection, project?, path, apiVersion?, body, accept? | HTTP POST                        |
| `ado_patch`        | server, collection, project?, path, apiVersion?, body, accept? | HTTP PATCH                       |
| `ado_delete`       | server, collection, project?, path, apiVersion?, accept?       | HTTP DELETE                      |
| `parse_ado_remote` | remote_url                                                     | Parse git remote into components |

- `path`: API path relative to `{server}/{collection}/{project}/_apis` — e.g. `/build/builds/123`
- `path` may include query parameters (e.g. `?searchCriteria.status=active`), but never `api-version` — requests carrying one are rejected; use `apiVersion` instead.
- `apiVersion`: ADO api-version, defaults to `7.0`.
  Only set it for APIs that exist solely as previews, e.g. `7.0-preview.1` for ExtensionManagement.
- `project`: Omit for collection-level endpoints such as ExtensionManagement.
  Supplying a project on a collection-level endpoint returns a misleading HTTP 401.
- `body`: JSON string for POST/PATCH
- `accept`: Override Accept header (default: `application/json`).
  Use `text/plain` for build logs.
- `server`, `collection`, `project`: Always use the values from Step 0's `parse_ado_remote` call.

## API Reference

### Build Endpoints

| Endpoint                                   | Description                                                                                                              |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `GET /build/builds/{buildId}`              | Build metadata (pipeline name, status, source branch, trigger reason, start/finish times, definition ID)                 |
| `GET /build/builds/{buildId}/timeline`     | Execution timeline — array of records (stages, jobs, tasks) with `type`, `name`, `state`, `result`, `issues[]`, `log.id` |
| `GET /build/builds/{buildId}/logs/{logId}` | Plain text log for a specific task (use `log.id` from timeline). Use `accept="text/plain"`.                              |
| `GET /build/builds/{buildId}/changes`      | Commits associated with the build. Each entry has `id`, `message`, `author`, `timestamp`.                                |
| `GET /build/definitions/{definitionId}`    | Pipeline definition metadata. Key field: `process.yamlFilename` for YAML pipelines.                                      |

### Git / PR Endpoints

| Endpoint                                                                                                                  | Description                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `GET /git/repositories/{repo}`                                                                                            | Repository metadata. Key field: `defaultBranch` (e.g., `refs/heads/main`).                                                      |
| `GET /git/repositories/{repo}/pullrequests/{prId}`                                                                        | PR metadata (title, description, status, source/target branches, author, creation date, merge status).                          |
| `POST /git/repositories/{repo}/pullrequests`                                                                              | Create a PR. Body: `{ sourceRefName, targetRefName, title, description }`. Ref names must be `refs/heads/{branch}`.             |
| `PATCH /git/repositories/{repo}/pullrequests/{prId}`                                                                      | Update a PR. Body: only fields to change (`title`, `description`, `status`). Status values: `active`, `abandoned`, `completed`. |
| `GET /git/repositories/{repo}/pullrequests?searchCriteria.sourceRefName=refs/heads/{branch}&searchCriteria.status=active` | Search for active PRs by source branch. Returns `{ value: [...] }`.                                                             |
| `GET /git/repositories/{repo}/pullrequests/{prId}/threads`                                                                | PR comment threads. Filter out threads where all comments have `commentType: "system"`.                                         |

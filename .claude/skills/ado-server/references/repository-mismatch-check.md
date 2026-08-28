<!-- generated file — do not edit here. Edit libraries/ado-server-tools/skills/ado-server/references/repository-mismatch-check.md instead. -->
# Repository Mismatch Check

When the user provides a URL or build ID, the referenced resource may belong to a different repository than the one you are currently in.
After fetching metadata from the API (build metadata, PR metadata), compare the `repository.name` field from the response against the local `repository` value from Step 0.

If they differ, **warn the user before proceeding**:

> "The build/PR belongs to repository **{remote repo}**, but you are currently in **{local repo}**. Local git operations (reading pipeline YAML, checking out branches, generating diffs) will use the wrong codebase. Do you want to continue anyway?"

Only proceed if the user explicitly confirms.

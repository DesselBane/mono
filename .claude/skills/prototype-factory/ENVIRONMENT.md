# Environment recovery

Reached when a command fails in a way that smells like a broken local setup — a missing tool, an install error, an auth failure.
Stop and follow the matching entry below; run only the documented commands and scripts, never an improvised repair.
When no entry matches, or the documented fix fails, draft a short German message describing the failure for the user to send to the dev team.

The canonical developer setup guide is [doc/README.md](../../../doc/README.md) — it is the deeper source of truth behind every entry here.

Before treating a tool as missing, verify the environment itself: a terminal running inside an IDE inherits the IDE's environment, which may lack `PATH` entries and variables (like `VOLTA_FEATURE_PNPM`) added after the IDE started.
Check whether a fresh standalone PowerShell 7 sees the tool; if it does, restarting the IDE fixes it — no installation needed.

## Symptom → fix

### `pwsh` missing (only old Windows PowerShell available)

```pwsh
winget install Microsoft.PowerShell
```

Then open **PowerShell 7** from the Start menu and rerun there.

### `volta`, `node`, or `pnpm` not found

Volta provides the right Node.js and pnpm versions for this repository:

```pwsh
winget install --id Volta.Volta --exact
setx VOLTA_FEATURE_PNPM 1
```

Close and reopen the terminal so the setting takes effect.

### `pnpm i` fails with 401/403 or certificate errors (internal npm feed)

```pwsh
& "./eng/setup/SetupNpmCA.ps1"
& "./eng/setup/Update-NpmPAT.ps1"
```

The second script asks for an Azure DevOps personal access token (PAT).
If the user has none, they create one at [their ADO token settings](https://bc-tfs.activedirectory.bissantz.de/tfs/DefaultCollection/_usersSettings/tokens) with organization "All accessible organizations" and scopes: Code read & write, Work Items read & write, Packaging read.
The token is shown only once — it goes straight into the script prompt.

### `docker compose build` fails because `eng/docker/bc-root-ca.crt` is missing

The corporate root certificate is gitignored and provisioned per machine.
On a company Windows machine, run:

```pwsh
& "./eng/setup/Export-BcRootCA.ps1"
```

It extracts `BC-ROOT-CA` from the Windows certificate store and writes it where the Dockerfile expects it.

### `git fetch` / `git push` rejected (authentication)

Usually an expired or missing credential for the ADO server.
A fresh PAT (see the feed entry above) used as the git password fixes it; otherwise this is a message-to-the-team case.

### All factory sessions show offline on claude.ai/code (plant login expired)

The container's Claude login has expired or was revoked; every session in the plant is down until someone logs in again.
Anyone with terminal access to the plant host can do it, guided step by step — no developer knowledge needed:

1. On the plant host, run: `docker exec -it plant claude`.
2. The terminal prints a login URL — open it in any browser (the domain expert's own laptop or phone is fine) and sign in with the domain expert's Claude account.
3. The browser shows a code — paste it back into the terminal at the `Paste code here if prompted` prompt.
4. The login is stored on a durable volume; sessions reappear in claude.ai/code within a minute or two (the plant respawns them automatically).

If no one has terminal access to the host, this is a message-to-the-team case.

### Workspace never built / strange build errors after sync

```pwsh
pnpm i
pnpm -w build
```

The first full build takes a while — that is normal.

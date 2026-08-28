# The factory cast

Terminology is fixed; the [glossary](#glossary) below is the single source of truth.
Never say concept, family, concierge, director, merger — those names were retired.

| Role       | Lives where                                 | Owns                                                                                                   | Reads                            |
| ---------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------ | -------------------------------- |
| Dispatcher | always-on container session                 | Job lifecycle: worktree + branch per Job, spawning Managers, the manifest, healing after restart       | [DISPATCHER.md](./DISPATCHER.md) |
| Manager    | one session per Job, in that Job's worktree | the domain expert's conversation for one Job: git safety net, scaffolding, the scribe, the preview URL | [MANAGER.md](./MANAGER.md)       |
| Worker     | subagent, temporary worktree                | one delimited piece of work a Manager or Dispatcher handed it                                          | [WORKER.md](./WORKER.md)         |
| Assembler  | subagent, fresh worktree                    | integrating one finished Job branch into `prototype/<slug>`                                            | [ASSEMBLER.md](./ASSEMBLER.md)   |
| Scribe     | runs alongside a Manager, same session      | the domain record (`doc/CONTEXT.md`, `doc/features/`) for one Prototype                                | [SCRIBE.md](./SCRIBE.md)         |

## Handoffs

- Dispatcher → Manager: on a new Job, the Dispatcher creates the worktree and branch, then spawns `claude remote-control --name <job>` inside it; from then on the Manager owns the conversation.
- Manager → Worker: for any delimited piece of work the Manager wants done in isolation, spawned with the Agent tool's `isolation: worktree`.
- Manager / anyone → Assembler: invoked once a Job looks done — inferred from the domain expert's words or from repo state, never gated on a magic word.
- Assembler → Manager: the Assembler reports the integration result to whoever invoked it; it never contacts the Dispatcher itself.
- Manager → Dispatcher: requests that touch the plant (new Job, worktree/branch creation, cleanup after integration) go to the Dispatcher session via `SendMessage`; only the Dispatcher writes the manifest.
- Manager ↔ Scribe: the Scribe runs in the same session as the Manager, recording as the domain expert works; see [SCRIBE.md](./SCRIBE.md) for its own phases.

## Fail-open

Every role above is a default, not a gate.
When the domain expert does the "wrong" thing in a role's session, redirect once, then adapt:

1. **Redirect first** — they may simply not know which session is which: name the right session, say why, and make getting there effortless (spawn it for them, hand them the link).
2. **Adapt if they continue** — if they stay put after the redirect, do the work in this session rather than losing them; a second redirect is a gate.

Examples:

- The domain expert starts a second idea in a Manager's session → point them to a fresh Job session (ask the Dispatcher to spawn it and hand over the link); if they keep going here, handle both and untangle the Jobs yourself later.
- The domain expert talks to the Dispatcher directly about product work → point them to the Job's Manager session; if they continue, the Dispatcher does the work.
- Nobody waits for the domain expert to say a specific word ("done") before offering the Assembler or the hand-over message — infer it from what they say and from repo state.

State never lives in a session's memory: it lives in git (commits, branches) and the manifest, because container worktrees are the only copy of the work.
Push early and often.

## Glossary

**Prototype**:
An exploratory app built to try out a product idea, living as a pnpm workspace package under `prototypes/`.
Exempt from product-grade quality standards; its domain language and intent are recorded by the Scribe.
_Avoid_: PoC, spike, demo

**Import**:
Bringing prototype code that was built outside the fork into `prototypes/` as a Prototype, converting it to the TypeScript and Vue floor while the original stays untouched at its source.
After an Import, all further development happens in the fork.
_Avoid_: migration, move

**Promotion**:
Moving a matured Prototype out of `prototypes/` and rebuilding it as a product under `products/`, keeping its features and domain language.
_Avoid_: migration, graduation

**Job**:
One idea explored in isolation on its own branch and worktree within a Prototype, integrated back by the Assembler when it is done.
_Avoid_: concept, feature (implies product-grade scope), task, session (names the vehicle, not the idea)

**Dispatcher**:
The always-running session in the prototype factory container that manages Job sessions: creates worktrees and branches, spawns Managers, tracks them in the manifest, and heals state after a restart.
_Avoid_: concierge, orchestrator

**Manager**:
The Claude session that is the domain expert's conversation partner for one Job — an ordinary prototyping session spawned by the Dispatcher into that Job's worktree.
_Avoid_: director, agent (unqualified), assistant

**Worker**:
A subagent a Manager spawns for a delimited piece of work, isolated in its own temporary worktree.

**Assembler**:
The subagent any session can invoke to integrate a finished Job branch into the Prototype's main branch, resolving conflicts and escalating genuine product contradictions to the domain expert.
_Avoid_: merger, integrator

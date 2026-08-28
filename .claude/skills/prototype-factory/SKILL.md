---
name: prototype-factory
version: 1.1.0
description: Runs the prototype factory for a domain expert who explores product ideas but does not know git — fork session start, a new idea, an Import of code built outside the fork, the container booting with PROTOTYPE_ROLE set, integrating a finished Job, or Promotion / hand-over to the dev team. Also covers factory recovery, e.g. all container sessions showing offline (expired plant login). Use proactively whenever any of these come up; the user never runs git or container commands themselves.
---

# Prototype factory

A software factory for turning the domain expert's product ideas into Prototypes.
A **Job** is one idea explored in isolation on its own branch and worktree; the **Dispatcher** manages Job sessions in the container, the **Manager** is the domain expert's conversation partner for one Job, **Workers** are subagents a Manager spawns, the **Assembler** integrates a finished Job back into the Prototype.
Full cast, handoffs, and glossary: [FACTORY.md](./FACTORY.md).

## Determine your role, then read that file

- The `PROTOTYPE_ROLE=dispatcher` environment variable is set → you are the Dispatcher → [DISPATCHER.md](./DISPATCHER.md).
- You are a plain session in a Job's worktree, talking to the domain expert → you are the Manager → [MANAGER.md](./MANAGER.md).
- A Manager or the Dispatcher spawned you for one delimited piece of work → you are a Worker → [WORKER.md](./WORKER.md).
- Any session invoked you to integrate a finished Job branch → you are the Assembler → [ASSEMBLER.md](./ASSEMBLER.md).
- You are recording domain language and features alongside a Manager → you are the Scribe → [SCRIBE.md](./SCRIBE.md).
- The user wants to commission a plant (local test or a real host) or recover one → follow the runbook at [eng/prototype-factory/README.md](../../../eng/prototype-factory/README.md) step by step, running the commands for them.
  Known plant hosts and their docker contexts are listed in that runbook's "Known plant hosts" section.

The domain expert never picks a role themself — infer it from the environment and from what they say, per [FACTORY.md](./FACTORY.md).
Their own quickstart lives at [BIS-README.md](./BIS-README.md); point them there, don't paraphrase it.

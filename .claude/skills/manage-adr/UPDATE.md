# Update an existing ADR

An ADR's decision changed — typically flipped or reshaped by a review finding.
How to record the change depends on whether the ADR has already shipped to the merge target.

## Step 1 — Determine shipped vs branch-only

```bash
git fetch origin develop2
git cat-file -e origin/develop2:<path-to-adr> && echo shipped || echo branch-only
```

## Branch-only: amend in place

The ADR was never merged, so nobody has relied on it — rework it rather than superseding it.

1. Rewrite Context, Decision, and Consequences for the new decision.
2. Move the original decision into **Alternatives Considered**, with the review finding as the Rejection Reason (e.g. "rejected during review because …").
3. Update the Date to today (`date +%F`).
4. Status stays `Accepted` (or `Proposed`, unchanged) — no supersession for unshipped ADRs.

## Shipped: user decides, skill hints

Assess which parts of the ADR the change touches and give the user a recommendation:

- **Load-bearing parts affected** (the core decision, its rules, its boundaries): recommend **Supersede** or **Partially Supersede**.
- **Peripheral parts affected** (surrounding artifacts, examples, references — the core decision stands): recommend **edit in place**.

The user makes the final call. Then:

### Supersede / Partially Supersede

1. Create the new ADR via the [Write branch](./WRITE.md) — it gets a fresh number.
2. In the old ADR: flip Status to `Superseded` or `Partially Superseded`.
3. In the old ADR: add a dedicated banner right below the `# ADR-NNN: Title` heading — a `> [!WARNING]` blockquote naming the superseding ADR and, for partial supersession, which parts still stand, e.g.:

    ```md
    > [!WARNING]
    > **Partially superseded** by [ADR-MMM](./ADR-MMM-slug.md): [what changed]. [What still stands] stand.
    ```

    Use **Superseded** instead of **Partially superseded** for a full supersession.
    This banner is in addition to the References entry below, not instead of it — the banner is what a reader sees first; References keeps the link inventory complete.

4. In the old ADR: mark the specific superseded content (rules, prose, table rows) with markdown strikethrough (`~~text~~`) at its original location, so the reader sees exactly what changed in context. Do not delete or move the struck-through content.
5. In the old ADR: add a References entry pointing forward, e.g. `- **REF-00N**: [ADR-NNN: Title](./ADR-NNN-slug.md) — supersedes this ADR: [what changed]`. For partial supersession, name the parts that still stand.
6. In the new ADR: add a References entry pointing back, e.g. `- **REF-001**: [ADR-MMM: Title](./ADR-MMM-slug.md) — partially superseded by this ADR: [what changed]`.

### Edit in place

Update the affected content.
Keep the original Date (the decision date did not change) and keep Status `Accepted`.

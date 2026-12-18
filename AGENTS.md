# hardline-webpage — agent rules

Marketing and landing repo for Hardline. Repo specifics live in
[`README.md`](./README.md), [`DESIGN.md`](./DESIGN.md) and
[`.agents/product-marketing.md`](./.agents/product-marketing.md). Plans are
numbered files under `docs/plans/NNN-slug.md`, same conventions as the app
repo (`../75-hard-challenge/AGENTS.md`).

## Worktrees (enforced)

Every plan runs in its own git worktree. After plan approval:

- `git worktree add ../hardline-NNN-slug -b feat/NNN-slug`
- All implementation edits land in that worktree, never the main checkout.
  `main` stays the integration view. Never run two plans in the same
  checkout.
- Bootstrap each new worktree once (`npm install`), then run its own dev
  server on its own port.
- Plan checklist complete + build passes → merge to `main` with `--no-ff`
  → **remove the worktree**. Removing a completed, merged plan's worktree
  is pre-authorized by the owner; it overrides the global "keep worktrees"
  rule. Only an unmerged or failed plan keeps its worktree.

## Swarm (enforced)

Swarm as much as possible. Before delegating:

- The orchestrator splits each plan into independent and dependent units.
- State the planned parallel agents (count, units, dependency order) in the
  approval reply.
- Launch every independent unit in one tool block, in the same response —
  never one-by-one.
- Launch each dependent unit the moment its dependency reports.
- Serialize only on a real dependency (same file, shared build, ordering).
  Independent units always run in parallel.

## Commit, push, merge (enforced)

- **Conventional Commits** (`feat:`, `fix:`, `docs:`, `chore:`; scopes
  optional). Atomic commits: one logical change per commit, site works at
  every commit.
- Tick `docs/plans/NNN-*.md` checkboxes in the same commit as the work they
  describe.
- Push the feature branch to `origin` when work lands, not just at the
  end; keep the branch after merge for history. Pushing `main` auto-deploys
  production on Vercel.
- Plan complete → merge to `main` with `--no-ff` → push `main` → remove
  the worktree. Never rewrite pushed history; rollback is
  `git revert <sha>`.

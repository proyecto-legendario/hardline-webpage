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

## Codex routing and Caveman

Handle small, local tasks in the main thread. Delegate bounded searches to
`locator`, external research to `scout`, scoped edits to `builder`, and
substantive diff checks to `reviewer`. Delegate when explicitly requested or
when independent work, a cheaper model, or an isolated review justifies the
extra context. Launch approved independent units in parallel with distinct
write ownership. Send bounded context and reuse findings. If a role hits a
model or usage limit, continue in the parent when practical. Use higher effort
for difficult work when needed. Follow the repo's plan and approval rules.

Caveman chat by default. Lead with the answer, state each fact once, and omit ceremony.
Preserve exact paths, identifiers, commands, numbers, and decisive errors.
Use the user's language for chat and standard prose for warnings and artifacts.
Honor “normal mode” or “stop caveman” for the session.

Use terse Caveman handoffs. Send the goal, assigned paths, relevant constraints,
and verification. Return findings or changes, evidence, checks, and blockers.
Quote the shortest decisive error exactly. Keep paths, commands, numbers,
and identifiers verbatim. Use clear prose for warnings and written artifacts.

Use `market` for this repository's specialist workflow. Analyze Hardline ASA and ASC exports and draft KPI recommendations.

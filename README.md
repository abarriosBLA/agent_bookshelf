# Bugfix kit

A Claude Code kit that takes a bug from a Jira ticket to a validated local commit, with a human approving the plan and the result. It is built and demonstrated on the `agent_bookshelf` sandbox; only `.claude/bugfix.profile.md` is project-specific, so the same kit can be pointed at another repository.

```
/bugfix-start BKS-1  ->  ticket (MCP) -> worktree -> analysis.md      [you approve]
/bugfix-implement BKS-1  ->  fix + regression test -> critic review   [you validate locally]
/bugfix-commit BKS-1  ->  local commit (never push, never PR)
```

## Links

Repository: https://github.com/yurimourafs/capstone_agent_bookshelf (branch `capstone`)

Demo video: [Demo on Google Drive](https://drive.google.com/file/d/1G1s0R-hQfaFh9rk5XwrqznuR8YNVdDDL/view?usp=sharing)

The sandbox app itself (`agent_bookshelf`) is documented in [`docs/agent-bookshelf-README.md`](docs/agent-bookshelf-README.md).

## What is inside

| Block | Where |
|---|---|
| Brief (5 principles) | `prompts/brief.md` |
| Workspace context | `CLAUDE.md`, `.claude/bugfix.profile.md` |
| Skills | `.claude/skills/bugfix-start`, `bugfix-implement`, `bugfix-commit` |
| Hooks | `.claude/settings.json`, `.claude/hooks/` |
| Subagents | `.claude/agents/bug-analyst`, `bug-fixer`, `bug-critic` |
| Memory | `decisions.md` |
| MCP | Jira (`atlassian-sandbox`), read-only |

## Safety

- `guard.mjs` blocks reads and edits of `.env` and credential files, `git push` to `main`, force pushes and pushes without an explicit remote and branch, `gh pr create`, `git reset --hard`, `git clean -f` and `rm -rf`.
- `git commit` is blocked until you type `/bugfix-commit`; that skill cannot be invoked by the model.
- `bug-fixer` can only edit inside `.worktrees/<KEY>/` (enforced by `scope.mjs`).
- The Jira server named `atlassian` is denied; only the read tools of `atlassian-sandbox` are allowed.
- The hooks are guardrails against mistakes, not a security boundary against a determined agent. Review every diff.

## Install (15 minutes)

Requirements: Node 20+, git, Claude Code.

1. Clone this repository and run `npm install --ignore-scripts && npm run build`.
2. Create a free Jira Cloud site and a project with key `BKS`, then create the tickets in `sandbox/tickets.md` as Bugs.
3. Register the Jira MCP server for this project and authenticate it with the account that owns that site:
   ```
   claude mcp add --transport http --scope project atlassian-sandbox https://mcp.atlassian.com/v1/mcp
   ```
   Then run `/mcp` in Claude Code and sign in.
4. Check that `npx vitest run` passes (14 tests).
5. Open Claude Code in this folder and run `/bugfix-start BKS-1`.

To use the kit on another repository, copy `.claude/` and `CLAUDE.md` into it and rewrite `.claude/bugfix.profile.md` for that project (paths, commands, branch and commit format). Keep a profile that contains real project details out of anything you share.

## Evidence

Every run logs time per stage, test counts, `/context` before and after, and what went wrong in `decisions.md`.

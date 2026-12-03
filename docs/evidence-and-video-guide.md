# Evidence and video guide

Step-by-step plan for the capstone evidence and the 5-minute video. Written to resume the work later.

## Where things stand

- Kit built in this folder: brief, `CLAUDE.md`, profile, 3 skills, 3 subagents, 4 hooks, `decisions.md`, `KIT-README.md`.
- Hooks unit-tested; skills and subagents **not yet run end to end**.
- Sandbox is `agent_bookshelf` (remote renamed to `upstream`; never push to it).
- Jira MCP server `atlassian-sandbox` registered in `.mcp.json`; personal site `yurimourafs.atlassian.net`, project `BKS`.
- The kit is **not committed yet**. Ticket drafts are in `sandbox/tickets.md`; confirm they exist in Jira.

## Repository model

No fork. Each bug gets its own worktree and local branch from `main`:

```
main  ──●  (clean baseline + kit committed)
         ├── bugfix/BKS-1-...  (.worktrees/BKS-1)  -> 1 local commit
         ├── bugfix/BKS-2-...  (.worktrees/BKS-2)  -> 1 local commit
         └── bugfix/BKS-3-...  (.worktrees/BKS-3)  -> 1 local commit
```

- `main` never receives the fixes, so every run starts from the same baseline with the bugs present.
- The kit must be committed on `main` first, because a worktree only sees committed files.
- For delivery, create your own GitHub repo (no client data) and push `main`, plus the bugfix branches if you want to show the diffs. The push is yours, outside the kit; run it with `!` because the guard hook blocks `git push` for the agent.
- Flow per bug: `/bugfix-start BKS-n` -> you approve -> `/bugfix-implement BKS-n` -> you validate with `npm run dev` in the worktree -> `/bugfix-commit BKS-n`.

## A. Before recording

1. Confirm the 4 tickets exist in `BKS` and the MCP server lists `yurimourafs.atlassian.net`, not `neogov.jira.com`.
2. Ask Claude to commit the kit on `main`.
3. **Manual baseline:** fix BKS-4 by hand with a stopwatch. Note time per stage (ticket, environment, analysis, fix, test, commit) in `decisions.md`.

## B. The three real runs (BKS-1 to BKS-3)

For each ticket:

1. Open a **new** Claude Code session in this folder and run `/context`. This is the "before" number.
2. Time each stage: `/bugfix-start` to analysis, your approval, `/bugfix-implement`, your local validation, the commit.
3. At the end run `/context` again. This is the "after" number.
4. Fill the entry in `decisions.md`: times, test counts before and after, critic verdict, what broke or surprised you.

Honest failures earn points: wrong analyst conclusions, hook blocks, corrections you made.

## C. Evidence table

Build one table: manual time (BKS-4) versus average time with the kit, `/context` before and after, and a list of failures and fixes to the kit.

## D. Recording the video (5 minutes, no slides)

Tool: OBS Studio, or `Win+G` (Xbox Game Bar). Large terminal font, narrate live.

| Time | Show |
|---|---|
| 0:00 | The task: manual bugfix takes about 4 h. Show a ticket in Jira and the baseline table. |
| 0:30 | One real run, recorded in full and cut for waiting time (say "sped up" on screen): ticket read, `analysis.md`, your gate, the fix, passing suite, `npm run dev`, the local commit. |
| 3:30 | Evidence: before and after table, `/context` before and after, `decisions.md` with 3 runs. |
| 4:30 | Lessons: what broke, what you would change. |

Before recording:

- **Do not open `/mcp`** on screen: it lists the company `atlassian` server. Avoid any `neogov.jira.com` URL in the browser bar or tabs.
- Close other tabs, mail and notifications. Nothing from the client may appear.
- Rehearse 2 minutes to check audio and legibility.

## E. Delivery checklist

- [ ] Repo with `.claude/`, `CLAUDE.md`, `prompts/brief.md`, `decisions.md`.
- [ ] README (consider renaming `KIT-README.md` to `README.md` and moving the course README to `docs/`).
- [ ] Video link.
- [ ] A teammate, or a fresh clone in a clean folder, installs and runs the kit from the README in 15 minutes.

## Grading reminder

Four criteria, 25% each: real use (3+ runs logged), all five session blocks working together, evidence (before and after time, `/context` numbers, honest failures), shareable (README, 15-minute install).

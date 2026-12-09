---
name: bugfix-implement
description: Implement the approved fix for a bugfix run. Runs bug-fixer in the worktree, runs the tests, has bug-critic review the diff, and stops for local validation. Running it counts as the user's approval of the worktree's runs/<KEY>/analysis.md.
argument-hint: <TICKET-KEY>
disable-model-invocation: true
---

Implement the approved fix for `$ARGUMENTS`. Follow `CLAUDE.md` and `.claude/bugfix.profile.md`.

This skill runs from the main checkout or from inside `.worktrees/<KEY>`. If the current directory is the worktree, `<worktree>` below is `.` and the main checkout is `../..`; otherwise `<worktree>` is `.worktrees/<KEY>`.

## Steps

1. **Record approval.** Typing this command is the approval of the proposal (Gate 1), so do not ask for it again. Read `<worktree>/runs/<KEY>/analysis.md`; if it does not exist, stop and tell the user to run `/bugfix-start <KEY>` first. If it says `Status: rejected`, stop. If the user changed the plan in this conversation, update the file and set `Status: approved (with changes)`; otherwise set `Status: approved`.
2. **Implement** by delegating to the `bug-fixer` subagent with the key and worktree path.
3. **Verify** by running the profile's test command inside the worktree yourself; do not rely only on the subagent's report. Report the counts.
4. **Review** by delegating to `bug-critic`. If it requests changes, show the findings and ask whether to apply them; apply at most one more `bug-fixer` round, then stop.
5. **Hand over.** Show `git -C <worktree> status --short` and the diff stat. Tell the user how to validate (the profile's manual validation command) and that the next step is theirs: ask for `/bugfix-commit <KEY>` when satisfied.
6. **Log.** Append the run entry to the main checkout's `decisions.md` (it is not part of the fix, so never stage it), with a `Status: awaiting local validation`.

Nothing is committed, staged or pushed in this skill.

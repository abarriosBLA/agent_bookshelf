---
name: bugfix-implement
description: Implement the approved fix for a bugfix run. Runs bug-fixer in the worktree, runs the tests, has bug-critic review the diff, and stops for local validation. Use only after the user approved runs/<KEY>/analysis.md.
argument-hint: <TICKET-KEY>
disable-model-invocation: true
---

Implement the approved fix for `$ARGUMENTS`. Follow `CLAUDE.md` and `.claude/bugfix.profile.md`.

## Steps

1. **Check approval.** Read `runs/<KEY>/analysis.md`. If the user did not approve it in this conversation, or it still says `Status: awaiting approval` and no approval was given, stop and ask. If the user changed the plan, update the file and set `Status: approved (with changes)`; otherwise `Status: approved`.
2. **Implement** by delegating to the `bug-fixer` subagent with the key and worktree path.
3. **Verify** by running the profile's test command inside the worktree yourself; do not rely only on the subagent's report. Report the counts.
4. **Review** by delegating to `bug-critic`. If it requests changes, show the findings and ask whether to apply them; apply at most one more `bug-fixer` round, then stop.
5. **Hand over.** Show `git -C .worktrees/<KEY> status --short` and the diff stat. Tell the user how to validate (the profile's manual validation command) and that the next step is theirs: ask for `/bugfix-commit <KEY>` when satisfied.
6. **Log.** Append the run entry to `decisions.md`, with a `Status: awaiting local validation`.

Nothing is committed, staged or pushed in this skill.

---
name: bugfix-commit
description: Create the local commit for a validated bugfix. Runs only when the user types it. Never pushes and never opens a pull request.
argument-hint: <TICKET-KEY>
disable-model-invocation: true
---

The user validated the fix for `$ARGUMENTS` and asked for the commit. Typing this command is the approval: !`node .claude/hooks/approve.mjs commit`

## Steps

This skill runs from the main checkout or from inside `.worktrees/<KEY>`. If the current directory is the worktree, `<worktree>` below is `.`; otherwise it is `.worktrees/<KEY>`.

1. Read `<worktree>/runs/<KEY>/analysis.md` for the approved file list and `.claude/bugfix.profile.md` for the commit format.
2. In `<worktree>`, run `git status --short`. Every changed file must be in the approved list plus the regression test. If anything else changed, stop and show it; do not commit.
3. Run the profile's test command once more. Do not commit on a failing run.
4. Stage only those files by explicit path, then commit with the profile's message format. The body states the cause and the fix in two or three sentences.
5. Remove the approval marker: `node .claude/hooks/approve.mjs revoke`.
6. Report the commit hash and message, update the `decisions.md` entry to `Status: committed locally`, and add the validation outcome and the total time.

Do not run `git push`, create a PR, or write to Jira. A hook blocks them, and the user decides when to publish.

# Decisions log

Memory file for the kit: one entry per run, appended by `/bugfix-implement` and completed by `/bugfix-commit`. Read it before a new run to reuse what worked and avoid what failed.

## Baseline (manual, before the kit)

| Stage | Manual time |
|---|---|
| Whole bugfix, ticket to local commit | about 4 hours per bug (reported by the owner; bugs cannot be fixed in parallel) |

Per-stage manual times: to be measured once by hand on the first sandbox bug.

## Entry template

```
### <KEY> - <title>
- Status: awaiting local validation | committed locally | abandoned
- Root cause: <file:line and mechanism>
- Proposed fix: <one line>
- User decision at gate 1: approved | changed (<how>) | rejected (<why>)
- Critic verdict: approve | changes requested (<summary>)
- Tests: <before> -> <after>
- Time: start <t>, analysis <min>, implementation <min>, validation <min>, total <min>
- /context: before <n> tokens, after <n> tokens
- What broke or surprised: <honest notes>
- Next time: <change to the kit>
```

## Runs

_No runs yet._

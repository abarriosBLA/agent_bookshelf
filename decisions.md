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

### BKS-7 - Registering a duplicate username returns a server error
- Status: committed locally (10c5103)
- Root cause: src/routes/api.ts:76-85 calls User.createUser without checking for an existing username; the UNIQUE constraint (src/db/schema.sql:14) throws and the global handler (src/server.ts:33-36) returns 500.
- Proposed fix: pre-check with User.getUserByUsername in POST /api/users and return 409 'Username already taken'.
- User decision at gate 1: approved
- Critic verdict: approve (no findings)
- Tests: 14 passed -> 15 passed (new regression test failed before the fix with 500, passes after)
- Validation: user validated locally and asked for the commit; tests re-run before commit, 15 passed.
- Time: start 15:01, total not measured
- /context: not measured
- What broke or surprised: the ticket key arrived blank in the command; BKS-7 was inferred from the worktree.
- Next time: pass the key through to the skill; open a follow-up ticket for the same flaw in PATCH /api/users/:id.

### BKS-4 - Creating a book without optional fields fails
- Status: committed locally (177d9f6)
- Root cause: src/routes/api.ts:27-33 passes omitted optional fields as undefined to Book.createBook (src/models/book.ts:33); sql.js cannot bind undefined, throws, and the global handler (src/server.ts:33-36) returns 500.
- Proposed fix: normalize isbn, cover_url, description and published_year to null with ?? in createBook.
- User decision at gate 1: approved (by running /bugfix-implement)
- Critic verdict: approve (no findings)
- Tests: 14 passed -> 15 passed (new regression test failed before the fix with 500, passes after)
- Validation: user validated locally and asked for the commit; tests re-run before commit, 15 passed.
- Time: start 15:25, total not measured
- /context: not measured
- What broke or surprised: nothing.
- Next time: n/a

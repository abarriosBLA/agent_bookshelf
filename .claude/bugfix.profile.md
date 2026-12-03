# Bugfix profile — agent_bookshelf (sandbox)

The only file that changes when the kit is pointed at another project. Skills and agents read these values; they contain no project-specific text.

| Setting | Value |
|---|---|
| Ticket MCP server | `atlassian-sandbox` (read-only tools) |
| Jira project key | `BKS` |
| Base branch | `main` |
| Worktree path | `.worktrees/<KEY>` |
| Branch name | `bugfix/<KEY>-<kebab-slug>` |
| Worktree setup | `npm install --ignore-scripts` run inside the worktree |
| Test command | `npx vitest run` (run inside the worktree) |
| Build command | `npm run build` |
| Commit message | `fix(<area>): <summary> [<KEY>]`, body explains the cause |
| Commit scope | Only files listed in the approved `analysis.md`, plus the regression test |
| Regression test location | `tests/`, mirroring `src/` (`tests/models`, `tests/routes`) |
| Run for manual validation | `npm run dev` inside the worktree |
| Push / PR | Never |

## Project conventions

- ESM TypeScript; imports use the `.js` extension.
- Data access goes through `src/models/`; routes stay thin.
- Database is `sql.js` in memory; `src/db/schema.sql` and `seed.sql` define the data.
- Tests use Vitest and Supertest for routes.

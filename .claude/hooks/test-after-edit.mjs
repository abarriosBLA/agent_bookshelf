// PostToolUse: after any edit inside a worktree, run that worktree's test suite and
// report failures back to the model.
import { readFileSync, existsSync } from "node:fs";
import { dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

// Strip a trailing .worktrees/<KEY> so the hook also works when the session runs inside a worktree.
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..").split(`${sep}.worktrees${sep}`)[0];
const worktrees = resolve(root, ".worktrees");

const input = JSON.parse(readFileSync(0, "utf8") || "{}");
const target = input.tool_input?.file_path;
if (!target) process.exit(0);

const rel = relative(worktrees, resolve(input.cwd ?? root, target));
if (rel.startsWith("..") || !rel.includes(sep)) process.exit(0);

const [key, ...rest] = rel.split(sep);
if (!/^(src|tests)$/.test(rest[0])) process.exit(0);

const worktree = resolve(worktrees, key);
if (!existsSync(resolve(worktree, "node_modules"))) {
  console.error(`Tests skipped: ${key} has no node_modules yet; run the worktree setup from .claude/bugfix.profile.md.`);
  process.exit(0);
}

const run = spawnSync("npx", ["vitest", "run"], { cwd: worktree, shell: true, encoding: "utf8", timeout: 100000 });
if (run.status !== 0) {
  const output = `${run.stdout ?? ""}${run.stderr ?? ""}`.split("\n").slice(-40).join("\n");
  console.error(`Tests failed in ${key} after editing ${rel} (expected while the regression test is written before the fix):\n${output}`);
  process.exit(2);
}

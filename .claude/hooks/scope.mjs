// PreToolUse scope check for bug-fixer: edits are allowed only inside .worktrees/<KEY>/.
import { readFileSync } from "node:fs";
import { dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

// Strip a trailing .worktrees/<KEY> so the hook also works when the session runs inside a worktree.
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..").split(`${sep}.worktrees${sep}`)[0];
const worktrees = resolve(root, ".worktrees");

const input = JSON.parse(readFileSync(0, "utf8") || "{}");
const target = input.tool_input?.file_path;
if (!target) process.exit(0);

const rel = relative(worktrees, resolve(input.cwd ?? root, target));
const insideWorktree = rel !== "" && !rel.startsWith("..") && !rel.includes(`${sep}.git${sep}`) && rel.includes(sep);

if (!insideWorktree) {
  console.error(`Blocked by bugfix-kit scope: '${target}' is outside .worktrees/<KEY>/. The fixer may only edit files in its worktree.`);
  process.exit(2);
}

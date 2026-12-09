// PreToolUse guard: blocks secret access, pushes to main and other destructive git/shell commands,
// and gates `git commit` behind the approval written by /bugfix-commit.
import { readFileSync, existsSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const marker = resolve(root, ".claude", ".commit-approved");
const APPROVAL_TTL_MS = 30 * 60 * 1000;

const deny = (reason) => {
  console.error(`Blocked by bugfix-kit guard: ${reason}`);
  process.exit(2);
};

const PROTECTED_BRANCHES = new Set(["main", "master"]);

// Returns why a push segment is not allowed, or null when it only publishes a named non-main branch.
// Anything ambiguous (no explicit refspec, HEAD, wildcards) is refused because it could resolve to main.
const pushViolation = (segment) => {
  const tokens = segment.trim().split(/\s+/).map((t) => t.replace(/^["']|["']$/g, ""));
  const rest = tokens.slice(tokens.indexOf("push") + 1);
  const flags = rest.filter((t) => t.startsWith("-"));
  if (flags.some((f) => /^(-\w*[fd]\w*|--force\S*|--all|--mirror|--delete|--prune)$/.test(f))) {
    return "force, delete, --all and --mirror pushes are not allowed.";
  }
  const positional = rest.filter((t) => !t.startsWith("-"));
  if (positional.length < 2) return "name the remote and the branch explicitly (remote first, then branch).";
  for (const ref of positional.slice(1)) {
    if (ref.startsWith("+")) return "force pushes (+refspec) are not allowed.";
    const dst = ref.includes(":") ? ref.split(":")[1] : ref;
    const branch = dst.replace(/^refs\/heads\//, "");
    if (!branch || branch === "HEAD" || /[*^~]/.test(branch)) return `'${ref}' does not name a branch explicitly.`;
    if (PROTECTED_BRANCHES.has(branch)) return `pushing to '${branch}' is not allowed; push a separate branch.`;
  }
  return null;
};

const input = JSON.parse(readFileSync(0, "utf8") || "{}");
const tool = input.tool_name ?? "";
const args = input.tool_input ?? {};

const SECRET_PATH = /(^|[\\/])(\.env(\.(?!example$|sample$)[^\\/]*)?|[^\\/]*credentials[^\\/]*|id_rsa[^\\/]*|\.npmrc|[^\\/]+\.(pem|key|pfx))$/i;
const SECRET_IN_COMMAND = /(^|[\s"'=\/\\])\.env(\.(?!example\b|sample\b)[\w.-]+)?(?=$|[\s"';|&)])|\bid_rsa\b|\.pem\b|\.pfx\b/i;

const paths = [args.file_path, args.path, args.notebook_path].filter(Boolean);
for (const p of paths) {
  if (SECRET_PATH.test(String(p))) deny(`'${p}' looks like a secrets or credentials file.`);
}

if (tool === "Bash") {
  const cmd = String(args.command ?? "");

  if (SECRET_IN_COMMAND.test(cmd)) deny("the command touches a secrets or credentials file.");

  for (const segment of cmd.split(/&&|\|\||[;|\n]/)) {
    if (!/\bgit\b[^|;&]*\bpush\b/.test(segment)) continue;
    const why = pushViolation(segment);
    if (why) deny(`git push refused: ${why}`);
  }
  if (/\bgh\s+pr\s+(create|merge|edit)\b/.test(cmd)) deny("opening or changing pull requests is not allowed.");
  if (/\bgit\b[^|;&]*\breset\s+--hard\b/.test(cmd)) deny("git reset --hard is destructive.");
  if (/\bgit\b[^|;&]*\bclean\s+-\w*f/.test(cmd)) deny("git clean -f is destructive.");
  if (/\brm\s+(-\w+\s+)*-\w*(r\w*f|f\w*r)\w*\b/.test(cmd)) deny("rm -rf is destructive; ask the user first.");

  // The approval gate covers bug commits only: those made from, or aimed at, .worktrees/<KEY>.
  // Commits on the main checkout (kit maintenance) are the user's normal git workflow.
  const inWorktree = /[\\/]\.worktrees[\\/][^\\/]+/.test(String(input.cwd ?? ""));
  const targetsWorktree = /(^|[\s"'=\/\\])\.worktrees[\\/][^\\/\s"']+/.test(cmd);

  if (/\bgit\b[^|;&]*\bcommit\b/.test(cmd) && (inWorktree || targetsWorktree)) {
    const fresh = existsSync(marker) && Date.now() - statSync(marker).mtimeMs < APPROVAL_TTL_MS;
    if (!fresh) deny("commits require the user to run /bugfix-commit first.");
  }
}

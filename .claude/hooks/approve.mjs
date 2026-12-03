// Writes or removes the short-lived approval that lets `git commit` through guard.mjs.
// Only /bugfix-commit (a user-invoked skill) calls `commit`.
import { writeFileSync, rmSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const marker = resolve(dirname(fileURLToPath(import.meta.url)), "..", ".commit-approved");
const action = process.argv[2];

if (action === "commit") {
  writeFileSync(marker, new Date().toISOString());
  console.log("commit approval granted for 30 minutes.");
} else if (action === "revoke") {
  rmSync(marker, { force: true });
  console.log("commit approval revoked.");
} else {
  console.error("usage: approve.mjs commit|revoke");
  process.exit(1);
}

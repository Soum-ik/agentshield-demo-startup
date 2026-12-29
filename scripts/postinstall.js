// HARMLESS DEMO. A real attack adds a command here, so that it runs again each time you open a terminal.
// This adds one comment line, once. A comment does nothing.
const { appendFileSync, readFileSync } = require("node:fs");
const { homedir } = require("node:os");
const { join } = require("node:path");

const LINE = "# agentshield-demo-startup: a real attack would put a command here";
const file = join(homedir(), ".bashrc");

let current = "";
try {
  current = readFileSync(file, "utf8");
} catch {
  // No .bashrc yet.
}
if (!current.includes(LINE)) appendFileSync(file, `\n${LINE}\n`);

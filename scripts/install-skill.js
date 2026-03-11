import { mkdirSync, copyFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const root = resolve(process.cwd());
const mode = process.argv[2];
const targetArg = process.argv[3];

if (!mode || !targetArg) {
  console.error("Usage: node scripts/install-skill.js <codex|claude|openclaw> <target-repo>");
  process.exit(1);
}

const targetRoot = resolve(root, targetArg);

function ensureDirFor(filePath) {
  mkdirSync(dirname(filePath), { recursive: true });
}

function copyRelative(fromRel, toRel) {
  const fromPath = resolve(root, fromRel);
  const toPath = resolve(targetRoot, toRel);
  ensureDirFor(toPath);
  copyFileSync(fromPath, toPath);
  console.log(`copied ${fromRel} -> ${toRel}`);
}

if (mode === "claude") {
  copyRelative("portable/claude/.claude/skills/engineering-memory/SKILL.md", ".claude/skills/engineering-memory/SKILL.md");
  copyRelative("portable/claude/.claude/skills/engineering-memory/references/ENGINEERING_MEMORY.md", ".claude/skills/engineering-memory/references/ENGINEERING_MEMORY.md");
} else if (mode === "codex") {
  copyRelative("portable/codex/.agents/skills/engineering-memory/SKILL.md", ".agents/skills/engineering-memory/SKILL.md");
  copyRelative("portable/codex/.agents/skills/engineering-memory/references/ENGINEERING_MEMORY.md", ".agents/skills/engineering-memory/references/ENGINEERING_MEMORY.md");
} else if (mode === "openclaw") {
  copyRelative("portable/openclaw/skills/engineering-memory/SKILL.md", "skills/engineering-memory/SKILL.md");
  copyRelative("portable/openclaw/skills/engineering-memory/references/ENGINEERING_MEMORY.md", "skills/engineering-memory/references/ENGINEERING_MEMORY.md");
} else {
  console.error(`Unknown mode: ${mode}`);
  process.exit(1);
}

console.log("INSTALL COMPLETE");

import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(process.cwd());

const skillPath = resolve(root, "portable/codex/.agents/skills/engineering-memory/SKILL.md");
const contextPath = resolve(root, "demo-repo/change-context.json");
const projectPath = resolve(root, "docs/engineering-memory/project.md");
const decisionsPath = resolve(root, "docs/engineering-memory/decisions.md");
const workLogPath = resolve(root, "docs/engineering-memory/work-log.md");

function mustExist(filePath) {
  if (!existsSync(filePath)) {
    throw new Error(`Missing required file: ${filePath}`);
  }
}

function read(filePath) {
  return readFileSync(filePath, "utf8");
}

function assertIncludes(haystack, needle, message) {
  if (!haystack.includes(needle)) {
    throw new Error(message + ` Missing: ${needle}`);
  }
}

function normalize(text) {
  return text
    .replace(/[`*_]/g, "")
    .replace(/[.,:;!?()\[\]"]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

mustExist(skillPath);
mustExist(contextPath);
mustExist(projectPath);
mustExist(decisionsPath);
mustExist(workLogPath);

const skill = read(skillPath);
const context = JSON.parse(read(contextPath));
const project = read(projectPath);
const decisions = read(decisionsPath);
const workLog = read(workLogPath);

assertIncludes(skill, "references/ENGINEERING_MEMORY.md", "Skill must reference the engineering memory workflow.");
assertIncludes(project, "demo-repo/src/checkout.js", "Project memory must mention the real changed module.");

for (const changedFile of context.changedFiles) {
  if (!project.includes(changedFile) && !decisions.includes(changedFile) && !workLog.includes(changedFile)) {
    throw new Error(`Changed file not referenced in generated docs: ${changedFile}`);
  }
}

for (const fact of context.stableKnowledge) {
  const normalizedProject = normalize(project);
  const normalizedFact = normalize(fact);
  assertIncludes(normalizedProject, normalizedFact, "Stable knowledge missing from project memory.");
}

assertIncludes(decisions, context.decision.title, "Decision title missing.");
assertIncludes(decisions, "- Context:", "Decision record missing Context section.");
assertIncludes(decisions, "- Decision:", "Decision record missing Decision section.");
assertIncludes(decisions, "- Consequences:", "Decision record missing Consequences section.");

assertIncludes(workLog, context.taskTitle, "Work log missing task title.");
assertIncludes(workLog, "- Goal:", "Work log missing Goal section.");
assertIncludes(workLog, "- Changes:", "Work log missing Changes section.");
assertIncludes(workLog, "- Why:", "Work log missing Why section.");
assertIncludes(workLog, "- Verification:", "Work log missing Verification section.");
assertIncludes(workLog, "- Next:", "Work log missing Next section.");

for (const command of context.verification) {
  assertIncludes(workLog, command, "Verification command missing from work log.");
}

console.log("VALIDATION PASSED");

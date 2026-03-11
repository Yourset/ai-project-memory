# AI Project Memory

A portable engineering-memory skill package for AI coding agents.

This repository packages one reusable workflow that helps an agent turn finished coding work into durable engineering memory:

- stable project knowledge
- decision records
- work logs with verification evidence

It is prepared for three targets:

- `Codex` via `.agents/skills`
- `Claude Code` via `.claude/skills`
- `OpenClaw` via `skills`

## Repository Layout

- `portable/`: platform-specific skill layouts
- `scripts/install-skill.js`: copy the right files into your target repository
- `scripts/validate-memory.js`: validate the demo artifacts in this repo
- `demo-repo/`: sample codebase used for validation
- `docs/engineering-memory/`: example memory artifacts

## Install

From this repository root:

```bash
node scripts/install-skill.js codex ../your-project
node scripts/install-skill.js claude ../your-project
node scripts/install-skill.js openclaw ../your-project
```

The installer copies only the files needed by that target platform.

## How To Install For Codex

Codex uses the Agent Skills path:

```text
.agents/skills/engineering-memory/
```

Fastest way:

```bash
node scripts/install-skill.js codex ../your-project
```

Manual copy alternative:

```text
portable/codex/.agents/skills/engineering-memory
-> your-project/.agents/skills/engineering-memory
```

After that, in Codex say:

```text
Use the engineering-memory skill for this task after coding is done.
```

Or more explicitly:

```text
Please use the engineering-memory skill to turn this change into project docs, decisions, and a work log.
```

## How To Install For Claude Code

```bash
node scripts/install-skill.js claude ../your-project
```

Installed path:

```text
.claude/skills/engineering-memory/
```

Usage:

```text
/engineering-memory
```

## How To Install For OpenClaw

```bash
node scripts/install-skill.js openclaw ../your-project
```

Installed path:

```text
skills/engineering-memory/
```

Usage:

```text
Use engineering-memory for this completed implementation and update the docs.
```

## What The Skill Produces

If the target repository has no existing convention, the skill prefers:

- `docs/engineering-memory/project.md`
- `docs/engineering-memory/decisions.md`
- `docs/engineering-memory/work-log.md`

## Validate This Repository

```bash
node --test demo-repo/src/checkout.test.js
node scripts/validate-memory.js
```

Expected validator output:

```text
VALIDATION PASSED
```

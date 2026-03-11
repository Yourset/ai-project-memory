# Engineering Memory Workflow

Use this workflow after coding work when the result should become durable engineering memory instead of a one-off chat response.

## Objectives

Produce three layers of documentation:

1. `project.md` for stable technical knowledge
2. `decisions.md` for notable design choices and tradeoffs
3. `work-log.md` for time-scoped implementation history and verification

## Working Rules

1. Read the changed files before writing docs.
2. Read any existing docs before creating new ones.
3. Record only durable, useful knowledge.
4. Do not copy raw conversation text into documentation.
5. Do not repeat README material unless the change affects user-facing behavior.
6. If the repo already has equivalent docs, update them instead of creating duplicates.

## Default Output Locations

If the repository has no existing convention, prefer:

- `docs/engineering-memory/project.md`
- `docs/engineering-memory/decisions.md`
- `docs/engineering-memory/work-log.md`

## Extraction Checklist

Extract these facts from the work:

- Goal: what problem was solved
- Changed files: what files changed and how behavior changed
- Why: why this approach was chosen
- Verification: what checks were run and what passed or failed
- Follow-up: what remains open, if anything

## What Goes Where

### project.md

Put stable facts here:

- module responsibilities
- data flow notes
- contracts and constraints
- conventions that future work must preserve

Do not put timestamped task history here.

### decisions.md

Use this format:

```md
## <decision title>

- Context: why the decision was needed
- Decision: what was chosen
- Consequences: benefits, limits, and future impact
```

Only write decisions that matter beyond the current task.

### work-log.md

Append a new entry using this format:

```md
## YYYY-MM-DD HH:mm - <task title>

- Goal: ...
- Changes: ...
- Why: ...
- Verification: ...
- Next: None
```

## Completion Standard

When done, explicitly tell the user:

1. which files were updated
2. what each file now contains
3. which content is long-term engineering memory versus task history
4. what is still missing, if anything

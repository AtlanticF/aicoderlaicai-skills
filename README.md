# AI Coder LaiCai Skills

Custom skills for the AI Coder LaiCai workflow.

This repository is intended to host reusable, task-focused skills that can be installed and invoked by an agent runtime. Each skill lives in its own directory and uses a `SKILL.md` file as the entry point.

## Install

Use `npx add skills` to install skills from this repository:

```bash
npx add skills
```

## Included Skills

### `prd-executable-spec`

Transforms PRDs into engineering-grade executable specifications. It is designed for requirement review, ambiguity reduction, and structured spec generation using standards and formal artifacts such as:

- ISO/IEC/IEEE 29148 completeness checks
- BDD Gherkin scenarios
- DMN decision tables
- pseudocode and formula-level logic
- JSON Schema / OpenAPI data definitions

Path: `prd-executable-spec/`

### `markdown-to-pdf`

Converts a Markdown document into a clean, print-ready PDF. It renders Markdown to a self-contained HTML document (with the print stylesheet inlined) and prints it through a headless Chromium browser engine, reproducing `resumd`'s compact single-column typography.

- Markdown (`.md`) → styled HTML → PDF (A4)
- GitHub Flavored Markdown parsing via `marked`
- Cross-platform neutral sans-serif stack, natural page flow
- Depends on `marked` (run `npm install marked` once) and a Chromium-based browser

Path: `markdown-to-pdf/`

## Repository Structure

```text
.
├── README.md
├── CLAUDE.md
└── <skill-name>/
    ├── SKILL.md
    ├── scripts/
    ├── assets/
    └── references/
```

## Skill Authoring Conventions

- Use one directory per skill and keep the directory name in kebab-case.
- Add a `SKILL.md` file with YAML frontmatter at the top.
- Keep the `name` field aligned with the directory name.
- Use the `description` field to describe trigger phrases and supported scenarios clearly.
- Put reusable supporting materials under `references/` when needed.

## Example Frontmatter

```yaml
---
name: my-skill
description: Briefly describe what the skill does, when it should trigger, and what inputs it supports.
---
```

## Development Notes

- Keep each skill focused on a single job to improve discoverability and invocation quality.
- Prefer explicit trigger phrases over vague descriptions.
- Treat `SKILL.md` as the source of truth for workflow, scope, and output expectations.

## License

MIT. See `LICENSE`.

# openagentik/templates

> Forkable starter agencies. Pick one. Edit the manifests. Ship.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Spec: agentagencies/v1](https://img.shields.io/badge/spec-agentagencies%2Fv1-blue)](https://github.com/agencies-sh/spec)

Templates are **declarations of an agency shape** — empty COMPANY/AGENCY/AGENTS files with placeholder content and clear `<EDIT_ME>` markers. They give you the canonical structure without the cognitive load of starting from a blank folder.

Each template is **valid out of the box** — drop it into [openagentik/companies](https://github.com/openagentik/companies) and the validator passes. Then customize in place.

---

## Available templates

| Template | Agents | Use case |
|---|---|---|
| [`minimal`](./minimal) | 1 | Bare valid agency. Use when you want full control and no opinions. |
| [`solo-founder`](./solo-founder) | 2 | You + 1 AI assistant. Fastest path for one-person businesses. |
| [`small-team`](./small-team) | 4 | CEO + Marketing + Sales + Ops. The "small SaaS" shape. |

More coming: `agency-services`, `ecommerce`, `creator`, `consulting`. [Submit yours](CONTRIBUTING.md).

---

## How to use a template

### Option A — copy + customize (today, no CLI required)

```bash
# Clone this repo
git clone https://github.com/openagentik/templates
cd templates

# Copy the one that fits
cp -R solo-founder ../my-agency
cd ../my-agency

# Replace every <EDIT_ME> with your specifics
grep -rn '<EDIT_ME>' .
# (open in editor, replace, save)

# Validate
git clone https://github.com/openagentik/companies /tmp/oa-companies
mv ../my-agency /tmp/oa-companies/
cd /tmp/oa-companies && node scripts/validate-agentcompanies.js my-agency
# ✓ all references resolve
```

### Option B — wizard (Q3 2026)

Once [openagentik/cli](https://github.com/openagentik/cli) ships:

```bash
npx openagentik init solo-founder
# (interactive — replaces <EDIT_ME> via prompts)
```

---

## What's in every template

```
<template-name>/
├── COMPANY.md              ← identity (slug, name, description)
├── AGENCY.md               ← runtime contract (heartbeat, authority, approvals)
├── README.md               ← human-prose orientation: who is this for, what to edit
├── teams/<slug>/TEAM.md
├── agents/<slug>/AGENTS.md
├── projects/<slug>/PROJECT.md
├── tasks/<slug>/TASK.md
└── skills/.gitkeep         ← bring your own skills
```

Tasks are **flat** under `tasks/` (canonical). Skills go in `skills/<slug>/`.

## What's NOT in templates

- Vendored skills. Templates ship empty `skills/` — you bring or vendor your own.
- LLM credentials, API keys, secrets. Never.
- Engine-specific config (Paperclip vs Guilde vs your-own runtime). The agency is portable.

## Template versus pre-built agency

| Templates | Agencies (in [openagentik/companies](https://github.com/openagentik/companies)) |
|---|---|
| Empty placeholders, you fill in | Concrete, runnable as-is |
| For building your own | For running someone else's |
| `<EDIT_ME>` markers everywhere | Real domain knowledge |
| Skills folder is empty | Skills vendored from upstream |
| Lives here | Lives in [openagentik/companies](https://github.com/openagentik/companies) |

If a pre-built agency *already covers your domain*, fork that instead — it's faster than starting from a template.

---

## Contributing a template

[CONTRIBUTING.md](CONTRIBUTING.md). Bar:

1. The template must validate clean (`node scripts/validate-agentcompanies.js`).
2. Every editable field must have a `<EDIT_ME>` marker so a wizard can find it.
3. Templates target a *shape* (solo, team, agency, ecommerce), not a *vertical* (paperasse, ostack). Verticals belong in [openagentik/companies](https://github.com/openagentik/companies).

License: MIT.

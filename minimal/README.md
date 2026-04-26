# Minimal template

The smallest valid agentagencies/v1 agency. **No team, no project, no task** — just one agent and a `skills/` folder you fill in.

Use this when you want **maximum freedom** and zero opinions about structure. You'll add teams, projects, and tasks as you discover what shape your agency wants to be.

## What's here

```
minimal/
├── COMPANY.md          ← root manifest
├── AGENCY.md           ← runtime contract (defaults: ask everything)
├── README.md           ← this file
├── agents/
│   └── assistant/AGENTS.md
└── skills/
    └── .gitkeep        ← bring your own
```

## Customize

1. Replace `minimal` everywhere with your agency slug (kebab-case).
2. Search for `<EDIT_ME` and replace each placeholder.
3. Bring at least one SKILL into `skills/<slug>/SKILL.md` — the assistant won't have anything to do otherwise.
4. Run the validator (see [openagentik/companies/scripts/validate-agentcompanies.js](https://github.com/openagentik/companies/blob/main/scripts/validate-agentcompanies.js)).

## When to upgrade

When your agency grows past one agent or you need recurring tasks, move to [`solo-founder`](../solo-founder) or [`small-team`](../small-team) — both ship with team / project / task scaffolding already wired.

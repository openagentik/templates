# Solo founder template

A starter shape for **one human + one AI assistant** running a business together. Two agents (`founder` = you, `assistant` = the AI), one team, one starter project, two tasks.

## What's here

```
solo-founder/
├── COMPANY.md
├── AGENCY.md
├── README.md
├── teams/my-business/TEAM.md
├── agents/
│   ├── founder/AGENTS.md         ← you (the human role description, kept thin)
│   └── assistant/AGENTS.md       ← the AI sidekick (your future-self ops)
├── projects/launch/PROJECT.md    ← sample: "first launch" project
├── tasks/
│   ├── research/TASK.md          ← assigned to assistant
│   └── decide/TASK.md            ← assigned to founder (you)
└── skills/.gitkeep               ← bring your own
```

## Customize

1. Replace `solo-founder` everywhere with your slug (kebab-case).
2. Replace `<EDIT_ME>` markers — search and replace, ~5 minutes.
3. Vendor at least 2-3 SKILLs into `skills/<slug>/SKILL.md`. Suggestions: web-research, calendar, email-drafting, expense-tracking. Find SKILLs at [agentskill.sh](https://agentskill.sh).
4. Reference your skills in the agent `skills:` arrays.
5. Run the validator from [openagentik/companies](https://github.com/openagentik/companies/blob/main/scripts/validate-agentcompanies.js).

## Why two agents

Listing yourself as `founder` makes task assignments explicit (`assignee: founder` vs `assignee: assistant`). It's how you separate "the AI does this" from "I do this". Keeps the runtime honest about what's autonomous vs human-only.

## When to upgrade

When you want a second AI specialist (Marketing, Sales, Ops), move to [`small-team`](../small-team).

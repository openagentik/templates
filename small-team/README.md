# Small team template

A starter shape for **a 4-agent team**: CEO, Marketing, Sales, Ops. One team, one starter project. Use when your business needs distinct roles, not just one generalist.

## What's here

```
small-team/
├── COMPANY.md
├── AGENCY.md
├── README.md
├── teams/leadership/TEAM.md
├── agents/
│   ├── ceo/AGENTS.md
│   ├── marketing/AGENTS.md
│   ├── sales/AGENTS.md
│   └── ops/AGENTS.md
├── projects/q3-goals/PROJECT.md
├── tasks/
│   ├── plan-quarter/TASK.md
│   ├── content-cadence/TASK.md
│   └── pipeline-review/TASK.md
└── skills/.gitkeep
```

## Customize

1. Replace `small-team` everywhere with your slug.
2. Replace `<EDIT_ME>` markers throughout.
3. Vendor relevant SKILLs into `skills/<slug>/SKILL.md`. Suggestions per role:
   - CEO: weekly-review, metrics-monitor
   - Marketing: content-research, social-drafter, seo-audit
   - Sales: pipeline-watcher, lead-qualifier
   - Ops: invoice-prep, expense-categorizer
4. Reference your skills in each agent's `skills:` array.
5. Run the validator from [openagentik/companies](https://github.com/openagentik/companies/blob/main/scripts/validate-agentcompanies.js).

## Why CEO + 3 specialists

CEO sets weekly priorities and reviews. The three specialists own a vertical
each — same separation a small SaaS team would have at the human level. Same
authority defaults: CEO can message internally / read / search; specialists
ask before posting / sending / transacting.

## When to upgrade

When you need multi-team structure (engineering vs marketing as separate
teams), graduate to your own custom layout — at that scale, templates are
training wheels, not scaffolding.

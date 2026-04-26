---
schema: agentagencies/v1
kind: task
slug: decide
name: <EDIT_ME:e.g., "Pick the launch path">
description: |
  Founder reads the assistant's options doc, picks one, and writes the
  decision + rationale.
assignee: founder
project: launch
tags:
  - decision
schedule:
  timezone: <EDIT_ME:Europe/Paris>
  startsAt: <EDIT_ME:2026-06-08T09:00:00+02:00>
  dueAt: <EDIT_ME:2026-06-10T18:00:00+02:00>
metadata:
  dependsOn:
    - research
  inputs:
    - launch/options.md
  outputs:
    - launch/decision.md
---

# <EDIT_ME:Task name>

Read `launch/options.md`, pick one, write `launch/decision.md` with:

- Which option you chose
- Why (one paragraph max)
- What execution looks like (handoff brief for assistant)

The next task in the project (you'll add it: `execute`) will be assigned to
`assistant` with `dependsOn: [decide]`.

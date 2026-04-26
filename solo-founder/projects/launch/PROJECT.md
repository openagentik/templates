---
schema: agentagencies/v1
kind: project
slug: launch
name: <EDIT_ME:e.g., "Public launch v1">
description: |
  Sample project: a "first launch" cycle that mirrors the typical
  founder-assistant handoff. Assistant researches, founder decides,
  assistant executes the agreed plan.
version: 0.1.0
tags:
  - launch
  - sample
metadata:
  team: my-business
  schedule:
    timezone: <EDIT_ME:Europe/Paris>
    startsAt: <EDIT_ME:2026-06-01T09:00:00+02:00>
    endsAt: <EDIT_ME:2026-06-30T18:00:00+02:00>
tasks:
  - research
  - decide
---

# <EDIT_ME:Project name>

Sample two-task project showing the founder-assistant handoff. Replace this
content with your real first project, or delete and start fresh.

## Stages

1. **`research`** (`assistant`) — gather inputs, draft options.
2. **`decide`** (`founder`) — pick a direction.

When you have a third stage (`execute` after deciding), add a third task
assigned to `assistant` with `dependsOn: [decide]`.

---
schema: agentagencies/v1
kind: task
slug: research
name: <EDIT_ME:e.g., "Research the launch options">
description: |
  Assistant gathers inputs and drafts 2-3 concrete options for the founder
  to choose between.
assignee: assistant
project: launch
tags:
  - research
  - draft
schedule:
  timezone: <EDIT_ME:Europe/Paris>
  startsAt: <EDIT_ME:2026-06-01T09:00:00+02:00>
  dueAt: <EDIT_ME:2026-06-07T18:00:00+02:00>
metadata:
  outputs:
    - launch/options.md
---

# <EDIT_ME:Task name>

Replace this task body with the actual research brief: what to look at,
what to compare, what format the output should take, what would make this
useful enough that the founder can decide in 10 minutes.

## Output

`launch/options.md` with 2-3 concrete options. Each option: 3-5 line summary,
key trade-offs, recommendation strength.

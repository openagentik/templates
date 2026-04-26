---
schema: agentagencies/v1
kind: task
slug: pipeline-review
name: <EDIT_ME:Weekly pipeline review>
description: |
  Sales reviews the pipeline against quarterly targets, surfaces stale
  leads, proposes re-engagement plays.
assignee: sales
project: q3-goals
tags:
  - sales
  - pipeline
schedule:
  timezone: <EDIT_ME:Europe/Paris>
  startsAt: <EDIT_ME:2026-07-08T09:00:00+02:00>
  recurrence: "FREQ=WEEKLY;BYDAY=FR"
metadata:
  dependsOn:
    - plan-quarter
  inputs:
    - q3/plan.md
  outputs:
    - q3/pipeline-{week}.md
---

# Weekly pipeline review

Every Friday, Sales writes `q3/pipeline-{week}.md` with:

- Pipeline state vs quarterly target.
- Stale leads + proposed re-engagement.
- New leads worth qualifying.

CEO reads it Monday before the week starts.

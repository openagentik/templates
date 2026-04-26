---
schema: agentagencies/v1
kind: task
slug: content-cadence
name: <EDIT_ME:Build the Q3 content cadence>
description: |
  Marketing proposes a content calendar that ladders to the CEO's goals.
  Recurring weekly heartbeat after initial plan is approved.
assignee: marketing
project: q3-goals
tags:
  - content
  - cadence
schedule:
  timezone: <EDIT_ME:Europe/Paris>
  startsAt: <EDIT_ME:2026-07-08T09:00:00+02:00>
  recurrence: "FREQ=WEEKLY;BYDAY=MO"
metadata:
  dependsOn:
    - plan-quarter
  inputs:
    - q3/plan.md
  outputs:
    - q3/content-calendar.md
---

# Content cadence

First pass: build `q3/content-calendar.md` against the CEO plan. Then it
runs weekly — every Monday, Marketing proposes the week's content slate
for CEO review.

---
schema: agentagencies/v1
kind: agent
slug: founder
name: <EDIT_ME:Your name>
title: Founder
description: |
  The human. Brings strategy, judgment, and final say. Tasks assigned to
  `founder` route to the human's inbox, not the runtime.
reportsTo: my-business
tags:
  - human
  - founder
skills: []
metadata:
  is_human: true
  posture: "Strategic. Decision-maker. Final say on anything that touches money or external messaging."
---

# Founder (you)

This file describes **you**, the human running the business. The runtime
treats this agent as an inbox — tasks assigned to `founder` show up for you
to do, not for an LLM to execute.

## What goes here

Anything that requires:
- Final judgment (pricing, hiring, strategic pivots)
- Trust-based external messaging (key customers, investors)
- Money decisions (subscriptions, payouts, budget changes)

## What does NOT go here

If you find yourself with 10 recurring tasks assigned to `founder` that
don't really need your judgment — they probably belong to the assistant
with auto-authority granted in `AGENCY.md`.

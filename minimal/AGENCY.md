---
schema: agentagencies/v1
kind: agency
slug: minimal
name: <EDIT_ME:human-readable name>
description: |
  <EDIT_ME:runtime contract — what this agency promises to do and not do
  without asking>
version: 0.1.0
license: MIT
runtime:
  heartbeat: "FREQ=DAILY;BYHOUR=9"
  timezone: <EDIT_ME:Europe/Paris>
  resource_ceilings:
    credits_per_day: 5000
    credits_per_task: 500
    cost_eur_per_day: 2.00
authority:
  default: ask
  by_agent:
    assistant:
      web_search: auto
      web_fetch: auto
      file_read: auto
      file_write: ask
      tool_call: ask
      send_message_internal: auto
      send_message_external: ask
approvals:
  channel: <EDIT_ME:telegram | email | slack | in_app | none>
  to: "<EDIT_ME:@operator>"
  default_timeout: P3D
---

# Runtime contract

Conservative defaults — every action that **modifies state** asks before
executing. Only research / read tools auto-execute.

## When to relax

After a week of operation, if you trust a specific verb on a specific agent,
override per-agent under `authority.by_agent.<slug>`. Keep the global
`default: ask`.

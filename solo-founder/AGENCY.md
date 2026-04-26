---
schema: agentagencies/v1
kind: agency
slug: solo-founder
name: <EDIT_ME:Your business name>
description: |
  Runtime contract for a one-person + AI-assistant business. Conservative
  defaults — research auto, writes/external/transactions always ask.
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
    founder:
      # The human — runtime doesn't auto-execute on the founder's behalf.
      # Tasks assigned to founder appear as inbox items / approvals.
      web_search: auto
      file_read: auto
      file_write: auto
      send_message_internal: auto
      send_message_external: auto
    assistant:
      web_search: auto
      web_fetch: auto
      file_read: auto
      file_write: ask
      tool_call: ask
      transact: ask
      send_message_internal: auto
      send_message_external: ask
      publish_post: ask
approvals:
  channel: <EDIT_ME:telegram | email | slack | in_app | none>
  to: "<EDIT_ME:@you>"
  default_timeout: P3D
---

# Runtime contract

Founder (the human) operates outside the runtime's authority model — it just
routes tasks to your inbox. Assistant (the AI) defaults to `ask` for any
action that modifies state, sends external messages, or transacts.

## When to relax

After a week, you'll know which assistant verbs feel safe to auto-execute on
your account. Override per-verb under `authority.by_agent.assistant`. Keep
`transact` and `send_message_external` on `ask` long after the rest.

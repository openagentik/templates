---
schema: agentagencies/v1
kind: agency
slug: small-team
name: <EDIT_ME:Your team name>
description: |
  Runtime contract for a CEO + 3-specialist team. CEO has internal-comm
  autonomy; specialists ask before external action.
version: 0.1.0
license: MIT
runtime:
  heartbeat: "FREQ=DAILY;BYHOUR=9"
  timezone: <EDIT_ME:Europe/Paris>
  resource_ceilings:
    credits_per_day: 15000
    credits_per_task: 1500
    cost_eur_per_day: 8.00
authority:
  default: ask
  by_agent:
    ceo:
      web_search: auto
      file_read: auto
      file_write: ask
      send_message_internal: auto
      send_message_external: ask
    marketing:
      web_search: auto
      web_fetch: auto
      file_read: auto
      file_write: ask
      send_message_internal: auto
      send_message_external: ask
      publish_post: ask
    sales:
      web_search: auto
      file_read: auto
      file_write: ask
      send_message_internal: auto
      send_message_external: ask
    ops:
      web_search: auto
      file_read: auto
      file_write: ask
      tool_call: ask
      transact: ask
      send_message_internal: auto
      send_message_external: ask
approvals:
  channel: <EDIT_ME:telegram | email | slack | in_app | none>
  to: "<EDIT_ME:@operator>"
  default_timeout: P3D
---

# Runtime contract

CEO can message the team internally without asking. All agents read and
research auto. Anything external or transactional asks first.

## When to relax

After a sprint, override per-verb. Marketing publishing posts is the most
common candidate to move from `ask` to `auto` — once you trust the editorial
voice.

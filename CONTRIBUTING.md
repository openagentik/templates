# Contributing a template

Templates are **shapes**, not **verticals**. They describe the *structure* of an agency (one role, three roles, multi-team) rather than the *domain* (accounting, legal, ecommerce).

If your contribution is domain-specific (e.g., "AI lawyer", "AI bookkeeper"), submit it as a pre-built agency to [openagentik/companies](https://github.com/openagentik/companies) instead.

## What we accept

- New shapes: `agency-services`, `ecommerce`, `creator`, `consulting`, `service-firm`, etc.
- Improvements to existing shapes (clearer `<EDIT_ME>` markers, better READMEs, more realistic examples).
- Translations of template READMEs into other languages.

## Quality bar

1. **Validates clean.** Drop your template into a clone of [openagentik/companies](https://github.com/openagentik/companies) and run:
   ```bash
   node scripts/validate-agentcompanies.js <your-template>
   ```
   Must exit 0.

2. **Markers everywhere.** Every value a user is expected to change should be a `<EDIT_ME>` placeholder, ideally with a hint:
   ```yaml
   slug: <EDIT_ME:agency-slug>           # kebab-case, unique
   name: <EDIT_ME:human-readable-name>
   description: |
     <EDIT_ME:2-sentence pitch>
   ```
   This makes the future wizard CLI's job trivial.

3. **README orients the user.** Every template's `README.md` answers:
   - Who is this template for?
   - What's the smallest edit that makes it yours?
   - What sample project ships with it and why?

4. **No domain logic.** Templates are scaffolding. Skills folder is empty (`.gitkeep` only). If you bring SKILL examples, they should be obviously placeholder — `skills/example-skill/SKILL.md` with `<EDIT_ME>` content.

## Submission

1. Fork this repo.
2. Add `<your-template-name>/` at root.
3. Add an entry to the table in the top-level `README.md`.
4. Run the validator + open a PR.

We review within 2 weeks.

License: MIT.

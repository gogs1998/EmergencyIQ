# Working rules for AI coding agents

This file applies to any AI agent working in this repository (Cursor, Claude
Code, Codex, or otherwise). Read it before writing code.

## Context

EmergencyIQ is a voice-guided medical emergency assistant for dental practices in
Scotland. Read [`docs/BRIEF.md`](docs/BRIEF.md) first — it defines the product,
the users, and the constraints.

The repository currently holds a **specification and an empty content tree**.
No stack has been chosen and no application code has been written. Choosing a
stack is legitimate work; doing it silently is not — record the decision and
the reasoning in `docs/decisions/` when you make it. See
[`docs/decisions/0002-stack-options.md`](docs/decisions/0002-stack-options.md).

## Hard rules

1. **Never write clinical content from your own knowledge.** No doses, no
   concentrations, no algorithm steps, no intervals, no thresholds — not even as
   a "placeholder to be checked later", because placeholders survive. Use
   `TODO(clinical)` and stop. See
   [`docs/CLINICAL-SOURCES.md`](docs/CLINICAL-SOURCES.md). This is the single
   most important rule in the repository.
2. **Never invent a source.** Do not cite a document, edition, page or URL you
   have not actually read. A wrong citation on clinical content is worse than
   none, because it looks checked.
3. **Keep clinical content out of code.** It belongs in structured, reviewable
   content files with source and review metadata attached.
4. **Do not add a dependency on the network for anything in the emergency path.**
   The app must work fully offline.
5. **Do not add patient-identifiable data handling.** v1 stores none. If a
   feature seems to need it, raise it rather than building it.
6. **Do not weaken accessibility** — in this product it is a safety property.
7. **Flag, do not resolve, clinical or regulatory ambiguity.** If two sources
   disagree, or a requirement touches medical device regulation, surface it in
   the PR description for a human to decide.

## Conventions

- Prefer boring, well-supported technology. This is safety-adjacent software with
  a long expected life and a small team; novelty is a cost.
- Every architectural decision of consequence gets a short note in `docs/` — what
  was chosen, what was rejected, and why.
- Tests are expected for algorithm sequencing, timers and state transitions —
  the parts where a bug is a clinical bug.
- Keep the emergency path's dependency count and startup cost under active
  scrutiny; measure cold-start-to-first-instruction and treat regressions as
  bugs.

## When in doubt

Ask, or leave a clearly marked `TODO`. In this repository, an obvious gap is a
better outcome than a confident guess.

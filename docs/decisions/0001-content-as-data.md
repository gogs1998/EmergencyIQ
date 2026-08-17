# 0001 — Content is data, not code

- Status: accepted
- Date: 2026-08-17
- Deciders: recorded from the product brief; not a silent implementation choice

## Context

EmergencyIQ must reproduce published UK resuscitation and dental-emergency
guidance, keep that guidance reviewable by a clinician who does not read
source code, and update it when publishers revise documents — without
turning every guidance change into an engine rewrite.

The brief already states this as the most important architectural decision
([`BRIEF.md`](../BRIEF.md) §7). [`AGENTS.md`](../../AGENTS.md) forbids
clinical content in code.

## Decision

All algorithms, spoken prompts, display text, dose tables, timer durations,
metronome rates, confirm questions, trigger phrases and handover templates
live in structured, versioned content files with source and review metadata.

The application engine only:

- loads a content pack
- walks the step graph
- counts timers
- plays bundled audio
- writes a non-identifying event log

It does not author clinical text, and it does not carry default clinical
intervals.

## Rejected alternatives

- **Clinical strings in UI code.** Unreviewable by a clinician; survives
  refactors; cannot be signed off independently.
- **Runtime generation (LLM or otherwise).** Violates source fidelity; needs
  a network or an on-device model that can invent doses; cannot be signed
  off as a fixed transcription.
- **A single large document the engine scrapes.** Not structured enough for
  timers, branching, or an event log that references stable ids.

## Consequences

- Schema and review status are part of the release gate.
- Guidance revisions are content-pack releases.
- Tests focus on sequencing, timers and state transitions, using fixtures
  that are themselves non-clinical or explicitly `TODO(clinical)`.
- See [`CONTENT-SCHEMA.md`](../CONTENT-SCHEMA.md) and
  [`ARCHITECTURE.md`](../ARCHITECTURE.md).

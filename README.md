# EmergencyIQ (working title: Resus IQ)

A voice-guided medical emergency assistant for dental practices in Scotland.

When someone collapses in a dental surgery, the team has to run a resuscitation
with their hands full and no time to read. EmergencyIQ is designed to be
**talked to and talked back at** — a hands-free voice guide that walks the team
through the published UK algorithms for cardiac arrest, anaphylaxis, choking,
hypoglycaemia, seizures and the other emergencies dental practices are required
to be prepared for.

## Status

**Pre-implementation.** This repository currently contains the product brief
only. No stack has been chosen and no code has been written — that is
deliberate, so the implementing agent/developer can pick the architecture.

Start here:

| Document | What it is |
| --- | --- |
| [`docs/BRIEF.md`](docs/BRIEF.md) | The product brief — problem, users, scope, interaction design, constraints |
| [`docs/CLINICAL-SOURCES.md`](docs/CLINICAL-SOURCES.md) | The authoritative guidance this app must reproduce, and the rules for using it |
| [`AGENTS.md`](AGENTS.md) | Working rules for AI coding agents on this repo — read before writing code |

## The one rule that matters

Every piece of clinical content in this app — every algorithm step, every drug,
every dose, every route — must be **transcribed from a named, current,
authoritative source and signed off by a clinician**. Nothing clinical gets
written from memory, inferred, or generated. See
[`docs/CLINICAL-SOURCES.md`](docs/CLINICAL-SOURCES.md).

## Licence

Not yet chosen. Deliberately left open — the licence for a clinical product is a
decision with commercial and liability implications and should be made
explicitly, not by default.

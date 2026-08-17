# EmergencyIQ (working title: Resus IQ)

A voice-guided medical emergency assistant for dental practices in Scotland.

When someone collapses in a dental surgery, the team has to run a resuscitation
with their hands full and no time to read. EmergencyIQ is designed to be
**talked to and talked back at** — a hands-free voice guide that walks the team
through the published UK algorithms for the emergencies Scottish dental
practices are required to be prepared for.

## Status

**Engine and app shell, no approved clinical content.** Live emergency start
is refused until a module is reviewed. Training can open stubs in this
development build only.

The emergency module list follows the SDCEP Practice Support Manual index
[Medical emergencies in dental practice](https://www.psm.sdcep.org.uk/topics/medical-emergencies-and-life-support/medical-emergencies-in-dental-practice/).
That page names the emergencies; it does not contain the algorithms.

```
npm install
npm test
npm run preview
```

`npm run preview` opens the same screens in a browser at http://localhost:5173
for development. That preview is **not** the emergency runtime. The phone
target is still `cd app && npx expo start`.

`npm run gate:release` is supposed to fail today. Do not “fix” that by
approving content.

Start here:

| Document | What it is |
| --- | --- |
| [`docs/BRIEF.md`](docs/BRIEF.md) | Product brief — problem, users, constraints |
| [`docs/SPEC.md`](docs/SPEC.md) | Implementable product specification |
| [`docs/VOICE.md`](docs/VOICE.md) | Voice in/out contract |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Engine vs content pack |
| [`docs/CONTENT-SCHEMA.md`](docs/CONTENT-SCHEMA.md) | How clinical files are shaped |
| [`docs/CLINICAL-SOURCES.md`](docs/CLINICAL-SOURCES.md) | Where guidance comes from, and the rules for using it |
| [`docs/REGULATORY.md`](docs/REGULATORY.md) | Open regulatory and governance questions |
| [`docs/HAZARD-LOG.md`](docs/HAZARD-LOG.md) | Starter clinical-safety log |
| [`content/`](content/) | Unreviewed module stubs |
| [`engine/`](engine/) | Deterministic step-graph engine |
| [`app/`](app/) | Expo phone/tablet shell |
| [`AGENTS.md`](AGENTS.md) | Working rules for AI coding agents — read before writing code |

Decisions:

| Document | What it is |
| --- | --- |
| [`docs/decisions/0001-content-as-data.md`](docs/decisions/0001-content-as-data.md) | Accepted — clinical content is data, not code |
| [`docs/decisions/0002-stack-options.md`](docs/decisions/0002-stack-options.md) | Accepted — TypeScript engine + Expo UI |

## The one rule that matters

Every piece of clinical content in this app — every algorithm step, every drug,
every dose, every route — must be **transcribed from a named, current,
authoritative source and signed off by a clinician**. Nothing clinical gets
written from memory, inferred, or generated. See
[`docs/CLINICAL-SOURCES.md`](docs/CLINICAL-SOURCES.md).

Unreviewed modules and `TODO(clinical)` fields must not reach a release build.

## Licence

Not yet chosen. Deliberately left open — the licence for a clinical product is a
decision with commercial and liability implications and should be made
explicitly, not by default.

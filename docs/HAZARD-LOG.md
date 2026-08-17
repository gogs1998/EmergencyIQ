# Hazard log (starter)

_DCB0129-shaped working log. This is not a completed clinical safety case.
Hazards that depend on unpublished clinical content are listed as open,
without mitigations that invent algorithm behaviour._

Status of this log: draft, pre-implementation. Owner: unset.

Columns follow a simplified DCB0129-style record: id, hazard, cause,
existing control, residual risk, status. Severity and likelihood are left
blank until a clinical safety officer scores them.

---

## Engine and interaction hazards

These can be described without clinical text.

| ID | Hazard | Cause | Existing / intended control | Status |
| --- | --- | --- | --- | --- |
| H001 | Wrong module selected | Panic, similar names, voice mis-hear | Confirm step where adult/child or breathing changes the module; large labelled buttons; `back` | Open |
| H002 | Adult / child mix-up | Confirm skipped or mis-tapped | Confirm is content-defined and required when the graph branches; log the choice | Open |
| H003 | Syncope treated as arrest, or the reverse | Ambiguous collapse | Short confirm only; module list includes both; do not auto-start BLS from “collapsed” without confirm | Open |
| H004 | Stale content used in a live event | Guidance revised; device not updated | Show pack version and age on home; pin pack for the running event; refuse live start if review lapsed — threshold is `TODO(clinical)` | Open |
| H005 | Unreviewed content ships in a release | Placeholder text left in | CI blocks any `status: unreviewed` or `TODO(clinical)` in release packs | Open |
| H006 | Device silent or in a headset | User last used earbuds / mute | Speaker-on at emergency start; persistent warning if output is silent or routed to a headset | Open |
| H007 | Speech recognition fails | Noise, accent, overlapping talk | Touch duplicates every command; algorithm stays on screen; do not block on mic | Open |
| H008 | Timer drift or timer stop | Incoming call, app pause, OS kill | Session and timers must survive a 999 call on the same device; test it | Open |
| H009 | Engine invents a step or interval | Hard-coded “helpful” default | No clinical durations in code; missing content fails closed | Open |
| H010 | Live event confused with training | User in the wrong mode | TRAINING prefix on every spoken prompt; distinct visual chrome; no silent mode switch | Open |
| H011 | User cannot start in time | Login, spinner, cold start | No account; startup budget under three seconds; offline pack | Open |
| H012 | 999 not called | App assumed to have called | App never dials; content must prompt a human; `999 called` is a manual mark | Open |
| H013 | Handover incomplete or identifying | Missing log fields, or user types a name | Handover is a template over the event log; no name / DoB / CHI fields in v1 | Open |
| H014 | Screen off or unreadable | Auto-lock, low brightness, poor contrast | Keep-awake, max brightness in live mode; high contrast; very large type | Open |
| H015 | Content pack swap mid-event | Update arrives during CPR | Running event pins its pack; swap only between events | Open |

## Content hazards (cannot close yet)

These exist as a class. They cannot be specified or mitigated in detail
until modules are transcribed and a clinician reviews them.

| ID | Hazard | Cause | Status |
| --- | --- | --- | --- |
| H100 | Wrong dose, route, concentration or interval spoken | Transcription error, stale source, unreviewed model-generated text | Open — no clinical text in repo |
| H101 | Algorithm step omitted or reordered | Graph authored wrong | Open — graphs are empty |
| H102 | Source conflict followed the wrong document | Engine or author picked a side | Open — reviewer decision, see [`REGULATORY.md`](REGULATORY.md) §5 |
| H103 | Local anaesthetic toxicity offered or omitted incorrectly | Brief vs PSM list disagree | Open — stub is `scope: reviewer-decision` |

## What this log is not

It is not a scored residual-risk register, not a completed DCB0129 file,
and not permission to start a live-guidance build.

# Architecture

_Status: draft. Stack: TypeScript engine + Expo UI. See
[`decisions/0002-stack-options.md`](decisions/0002-stack-options.md)._

Related: [`decisions/0001-content-as-data.md`](decisions/0001-content-as-data.md),
[`decisions/0002-stack-options.md`](decisions/0002-stack-options.md),
[`CONTENT-SCHEMA.md`](CONTENT-SCHEMA.md).

---

## 1. Why this shape

A bug in sequencing, timing or module selection is a clinical bug. Clinical
text that lives in source code cannot be reviewed by a clinician who does not
read code, and cannot be updated when guidance changes without a code release
that re-tests the engine.

So the product is two things:

1. A small, deterministic **engine** — start, confirm, step, timer, log, speak,
   display.
2. Versioned **content** — modules, prompts, timer durations, handover
   templates — reviewed and signed off separately.

The engine never invents a next step. It only follows the graph in the loaded
content pack.

## 2. Runtime context

```
┌─────────────────────────────────────────────┐
│  UI (voice + large-target screen)           │
├─────────────────────────────────────────────┤
│  Engine                                     │
│   module select → confirm → step graph      │
│   timers · metronome · event log            │
├─────────────────────────────────────────────┤
│  Content pack (on device)                   │
│   modules · audio · schema version          │
├─────────────────────────────────────────────┤
│  Device OS (audio, keep-awake, calls)       │
└─────────────────────────────────────────────┘
```

Network is not on this diagram. It is not in the emergency path.

## 3. Content pack

A content pack is a versioned directory that ships with the app:

- `content/schema.yaml` — the schema the engine validates against
- `content/modules/*.yaml` — one file per module
- bundled audio for every fixed prompt, keyed by content id
- a pack manifest: pack version, schema version, generated-at, reviewer
  status of every module

The engine refuses to start a **live** emergency if:

- the module `review.status` is not `approved`, or
- any clinical field is still `TODO(clinical)`, or
- the schema version is newer than the engine understands

Training and reference may open an unreviewed module only in builds that are
explicitly marked non-release, and must say so on screen. Release builds
exclude unreviewed modules entirely. Enforce that in CI.

Guidance revisions are a new content pack, not a code change, unless the
schema itself changes.

## 4. Step graph

Each module is a directed graph:

- nodes: confirm questions, action steps, timer waits, handover, end
- edges: user commands (`done`, `no`, `back`) or timer expiry
- every node has `spoken` and `display` fields (content)
- every timer node has a duration field (content). The engine only counts.

The engine is testable without a UI: given a module and a sequence of
commands and clock ticks, the current node is determined. Those tests are
required — see [`AGENTS.md`](../AGENTS.md).

`back` returns to the previous visited node and logs the reversal. It does
not rewrite history.

## 5. Timers and metronome

- The clock starts when a live (or training) event starts.
- Timer durations, repeat counts and metronome rates are content fields.
- The engine must keep counting through an incoming call, an app pause, and
  a screen lock. Surviving a 999 call on the same device is a requirement.
- Do not implement “default” clinical intervals in code.

## 6. Audio

- Fixed prompts: bundled audio, looked up by content id.
- Missing audio: fall back to on-device TTS of the `spoken` field, and log a
  non-clinical defect. Still show the display text.
- Metronome: a local sound, not a network stream.
- Do not fetch audio during an emergency.

## 7. Event log

Append-only, on device, no patient identifiers. Schema:

- `event_id` (opaque, local)
- `mode` (`live` | `training`)
- `module_id`, `content_pack_version`, `content_item_ids`
- `started_at`, `ended_at`
- entries: `{ at, type, node_id, command? }`

Export is user-initiated (share sheet / file). No analytics of clinical
content without an explicit opt-in, which v1 does not implement.

## 8. Updates

When the device has a network, it may check for a newer **content pack**.
Download and swap happen in the background, never mid-emergency. The running
event pins the pack it started with.

The app shows pack version and age on home. What “stale” means is a content
/ clinical-governance decision, not an engine constant — leave
`TODO(clinical)` for the staleness threshold.

## 9. Startup budget

Cold tap → first spoken instruction: under three seconds. The emergency path
must not pay for kit-register databases, training history, or update checks.
Measure this; treat regressions as bugs.

## 10. What is not decided

- How bundled audio is produced (studio, or offline pre-synthesis in CI).
- Exact on-disk format of the event log (SQLite vs append-only JSON), so long
  as it stays local and exportable.
- Whether Expo can keep timers alive across a 999 call. Device-test that
  before calling the stack settled. See
  [`decisions/0002-stack-options.md`](decisions/0002-stack-options.md).

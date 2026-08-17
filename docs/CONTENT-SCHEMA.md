# Content schema

Clinical content is YAML, one module per file, validated against
[`content/schema.yaml`](../content/schema.yaml). A clinician should be able
to read a module file without reading application code.

This document describes the schema. It is not clinical content. Example
values are empty or `TODO(clinical)`.

---

## Pack and module

A **content pack** is the directory the app ships. A **module** is one
guided emergency (or one cardiac sub-module).

Required module metadata:

| Field | Meaning |
| --- | --- |
| `id` | Stable id, used in the event log |
| `title` | Short name for the button grid |
| `scope` | `in-scope` or `reviewer-decision` |
| `index` | The SDCEP PSM page that listed this emergency (index, not algorithm) |
| `source` | Document to transcribe **from** (empty until that document is read) |
| `transcribed` | Who / when |
| `review` | Clinician, date, `unreviewed` \| `approved` \| `rejected` |
| `triggers` | Voice phrases that start this module — content, not engine |
| `confirm` | Optional confirm graph |
| `steps` | The step graph |
| `timers` | Named timers; durations are content |
| `handover` | Template fields; wording is content |

Nothing with `review.status: unreviewed` or any `TODO(clinical)` value may
reach a release build.

## Source block

```yaml
source:
  organisation: ""
  document: ""
  edition: ""
  published: ""
  url: ""
  fetched: ""
```

Leave every field empty until a human has opened that document from the
publisher and recorded what they opened. Do not paste a title from memory.
The `index` block is allowed to name the PSM page already read; that page
is not the transcription source.

## Step node

```yaml
- id: ""
  type: confirm | action | timer | handover | end
  spoken: "TODO(clinical)"
  display: "TODO(clinical)"
  next:
    done: ""
    no: ""
    timeout: ""
  timer: ""          # id into the timers list, if type is timer
```

`spoken` and `display` stay `TODO(clinical)` until transcribed. Do not
paraphrase an algorithm “for now”.

## Timers

```yaml
timers:
  - id: ""
    duration: "TODO(clinical)"
    on_expiry: ""
```

The engine only counts. It has no built-in durations.

## Handover

```yaml
handover:
  spoken: "TODO(clinical)"
  display: "TODO(clinical)"
  fields:
    - event_times
    - actions_taken
    - practice_access_notes
```

The engine fills fields from the event log and the practice profile. It
does not add patient identifiers.

## Kit register items

Kit items are a separate content list (`content/kit/` — not populated in
this commit). Item names, presentations and check thresholds are clinical
content and must be transcribed from the Scottish Government 2024 document
and the PSM drugs/equipment pages after those documents are read.

## File layout

```
content/
  schema.yaml
  README.md
  modules/
    adrenal-insufficiency.yaml
    anaphylaxis.yaml
    ...
```

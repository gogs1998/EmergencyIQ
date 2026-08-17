# EmergencyIQ — Product specification

_Status: draft specification. Engine and app shell exist; clinical content
does not. This document is not clinical guidance and contains no clinical
instructions._

Read [`BRIEF.md`](BRIEF.md) first. This spec turns that brief into something
an implementer can build against. Clinical algorithms, doses, intervals and
thresholds do not belong here — they belong in reviewed content files. See
[`CLINICAL-SOURCES.md`](CLINICAL-SOURCES.md) and
[`CONTENT-SCHEMA.md`](CONTENT-SCHEMA.md).

---

## 1. Purpose

A hands-free, offline-first voice assistant that talks a Scottish dental
practice team through a medical emergency in real time, following published UK
guidance, and keeps a timestamped record of what happened.

The design target is a nurse who has done a CPR update once a year, alone with
a collapsed patient, being told out loud what to do next.

## 2. Scotland index

The module list and the between-emergency duties come from the SDCEP Practice
Support Manual topic **Medical Emergencies and Life Support**. That topic is an
**index**, not a source of algorithm text. The page that names the emergencies
is:

- [Medical emergencies in dental practice](https://www.psm.sdcep.org.uk/topics/medical-emergencies-and-life-support/medical-emergencies-in-dental-practice/)

That page lists the emergencies the BNF names for dental practice, adds
aspiration, choking and stroke via SDCEP Drug Prescribing, and sends
transcribers to:

| This page points at | What it is for |
| --- | --- |
| BNF *Prescribing in Dental Practice* / *Medical Emergencies in Dental Practice* | Non-arrest recognition and management |
| SDCEP *Drug Prescribing For Dentistry* | Dental-practice emergency management, including the additional events |
| RCUK *Quality Standards: Primary dental care* | CPR, AED, training and equipment expectations in this setting |
| Scottish Government *Emergency drugs and equipment in primary dental care* (2024) | The kit a Scottish practice is expected to hold |

Sibling pages on the same topic cover training, drugs, equipment, general
preparation, domiciliary care, and oxygen storage/transport. Those pages
inform the kit register and practice-readiness features. They are not
transcribed into this spec.

Between-emergency product features map to
[General requirements to prepare for medical emergencies](https://www.psm.sdcep.org.uk/topics/medical-emergencies-and-life-support/general-requirements-to-prepare-for-medical-emergencies/):

- weekly kit and equipment check log
- named kit owner and deputy
- written protocol fields, including directions for 999 and a handover note
- significant event analysis after every emergency

Numeric check thresholds on that page stay `TODO(clinical)` until a human
transcribes them into content files. Do not copy them into code or into this
spec.

## 3. Users and setting

Unchanged from the brief. Primary user is the dental nurse. Also: dentist /
practice owner, practice manager, receptionist / non-clinical staff, trainee.

Setting: NHS and private general dental practice in Scotland, plus community
dental services. Small premises, variable wifi, mixed and often ageing
devices.

## 4. Design principles

1. Hands-free is the product. Voice out, voice in, touch as fallback only.
2. Works with no network. All clinical content, audio and logic ship on-device.
3. Zero friction to start. No login, no account, no menu tree before the first
   instruction.
4. Faithful to the source, not clever. The app reproduces published algorithms.
   It does not generate clinical text at runtime.
5. Never blocks care. If speech fails, the algorithm is still on screen.
6. The clock is a first-class feature. Timer durations come from content, never
   from application code.

See [`VOICE.md`](VOICE.md) for the voice contract.

## 5. Information architecture

```
Home
 ├── Emergency (default, one tap / one utterance)
 │    Trigger → Confirm → Guide → Handover → Debrief
 ├── Kit register
 ├── Training
 ├── Reference
 └── Practice profile
```

Emergency is the home screen. Everything else is one deliberate step away and
visually quieter. Training and Reference use the same content modules as
Emergency and must be impossible to confuse with a live event.

### 5.1 Home / trigger

- Large-target grid of emergency modules, one button per module (and per
  cardiac sub-module).
- Always-listening voice entry on this screen. No wake word.
- A single “I don’t know / patient collapsed” control that starts the shortest
  disambiguation, not a questionnaire.
- Speaker-on warning if the device is silent or routed to a headset.
- Content version and “last reviewed” date visible but not in the way.

### 5.2 Confirm

One short disambiguation only where it changes the module (adult or child;
breathing normally or not). Never more than necessary. Each confirm question
is content, not code.

### 5.3 Guide

- Spoken step-by-step, paced to the action.
- On-screen mirror of the current step, previous step, and next step.
- Visible running clock for the event and for any active content-defined timer.
- Compression metronome when the active module’s content says to run one. The
  rate is a content field.
- Persistent controls: repeat, back, next, stop / end event. Touch and voice.
- 999 is coached; the app does not dial.

### 5.4 Handover

A structured verbal script and on-screen card for the ambulance crew, filled
from the event log: what happened, when, what was given, response. Field
labels and spoken wording are content. The engine only concatenates logged
facts into the content template.

The PSM general-requirements page asks practices to give emergency services
written details of any dental procedure, the emergency, and treatment given.
The handover card is the product’s implementation of that note. It still
stores no patient name, date of birth or CHI number.

### 5.5 Debrief

Timestamped event log, exportable for significant event analysis and for
restocking the kit. Export is deliberate and user-initiated. Stays on device
until then.

## 6. Version 1 modules

Stubs live in [`content/modules/`](../content/modules/). The list follows the
PSM index page, not the brief’s slightly different list.

| Module id | Index grouping | Notes |
| --- | --- | --- |
| `adrenal-insufficiency` | BNF list on the PSM page | |
| `anaphylaxis` | BNF list on the PSM page | |
| `asthma` | BNF list on the PSM page | |
| `cardiac-adult-bls` | Cardiac emergencies; RCUK Quality Standards | Separate guided module |
| `cardiac-paediatric-bls` | Cardiac emergencies; RCUK Quality Standards | Separate guided module |
| `cardiac-angina-mi` | Cardiac emergencies | Angina / suspected myocardial infarction |
| `epileptic-seizures` | BNF list on the PSM page | |
| `hypoglycaemia` | BNF list on the PSM page | |
| `syncope` | BNF list on the PSM page | Must be distinguishable from arrest at confirm |
| `aspiration` | Additional on the PSM page | |
| `choking` | Additional on the PSM page | Adult and paediatric branching is content |
| `stroke` | Additional on the PSM page | |
| `local-anaesthetic-toxicity` | Brief only; **not** on the PSM page | `scope: reviewer-decision`. Not treated as in-scope. |

Each module states its source and version on screen once content exists.
Until then every clinical field is `TODO(clinical)` and `status: unreviewed`.

## 7. Between emergencies

### 7.1 Kit register

Record the practice’s emergency drugs and equipment with expiry dates,
reminders before things expire, and a checklist for the weekly checks the PSM
general-requirements page describes.

- Named owner and deputy (role labels, not clinical).
- Weekly check log: who checked, when, pass/fail, notes.
- Item list and any numeric thresholds are content, transcribed from the
  Scottish Government 2024 kit list and the PSM drugs/equipment pages after
  those documents are read. Until then the register schema exists and the
  item catalogue is empty.

### 7.2 Training mode

The same modules run as timed scenario drills. Records who drilled and when.
This is practice training evidence, not a live emergency. The UI must say
TRAINING on every screen and in every spoken prompt prefix.

### 7.3 Reference mode

Quiet, browsable access to the same modules. Clearly separated from live
emergency mode. No metronome unless the user starts a drill.

### 7.4 Practice profile

Location and access notes for the 999 call (where the ambulance should come
to, door codes, where the AED is), agreed roles. No patient data.

## 8. Event log (v1)

Store only:

- module id and content version
- timestamps (event start, each step entered, each confirmation, 999 marked
  called, event end)
- action ids from content (including drug-administration action ids)
- timer start/stop
- training vs live flag

Do not store names, dates of birth, CHI numbers, or free-text that could
identify a patient. If a feature seems to need that, stop and raise it.

## 9. Technical constraints

- Phone-first, with a tablet layout for a docked practice device.
- Fully functional in aeroplane mode after install.
- Cold tap to first spoken instruction: under three seconds. Measure it.
- Screen stays awake, maximum brightness, during a live emergency.
- Session survives an incoming or outgoing phone call (the same device may
  dial 999).
- Content is data, not code. See [`ARCHITECTURE.md`](ARCHITECTURE.md).
- Accessibility is a safety requirement: high contrast, very large targets,
  screen-reader correctness, full usability with sound off.

## 10. Out of scope for v1

From the brief, unchanged:

- Patient records, appointments, or practice-management integration
- Automatic contact with emergency services
- Telemetry from AEDs or monitors
- Multi-practice dashboards
- Languages other than English
- Settings outside general dental practice (hospital, ambulance, medical GP)
- Domiciliary-specific workflows (the PSM covers them; not v1)
- Local anaesthetic toxicity, unless a clinical reviewer brings it in-scope

## 11. Open questions for a human

1. Regulatory classification (blocking before build). See
   [`REGULATORY.md`](REGULATORY.md).
2. Native vs cross-platform. See
   [`decisions/0002-stack-options.md`](decisions/0002-stack-options.md).
3. Source precedence when RCUK Quality Standards (2020), RCUK 2025
   guidelines, BNF, SDCEP Drug Prescribing, and Scottish Government 2024
   differ.
4. Named clinical reviewer and sign-off process.
5. Whether local anaesthetic toxicity is in scope.
6. Licence and commercial model.

---

_This specification describes product behaviour. It is not clinical guidance._

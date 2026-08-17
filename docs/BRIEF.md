# EmergencyIQ — Product Brief

_Working title: Resus IQ. Status: draft brief, pre-implementation._

---

## 1. In one sentence

A hands-free, offline-first voice assistant that talks a dental practice team
through a medical emergency in real time, following the published UK
resuscitation and emergency guidance, and keeps a timestamped record of what
happened.

## 2. Why this exists

Medical emergencies in general dental practice are **rare but survivable if
handled fast** — and rarity is the problem. A practice may go years without a
cardiac arrest or an anaphylactic reaction. When one happens:

- The team is small (often a dentist, a nurse, a receptionist) and may be the
  only people in the building.
- Their training was months ago and is largely recall-based.
- Their hands are occupied — chest compressions, airway, drawing up adrenaline.
  Nobody can hold a phone and scroll a PDF.
- The emergency drugs box is opened perhaps once in a career, under maximum
  stress, by someone who has never opened it for real.
- Someone still has to call 999, meet the ambulance, and manage the waiting room.

Scottish dental practices are already required to be prepared for this: to hold
a defined set of emergency drugs and equipment, to keep them in date, and to
train the whole team annually in medical emergencies and CPR. The preparation
requirement is well covered by existing guidance and training. What is missing is
something that helps **during the two hundred seconds when it actually happens**.

The design target is a nurse who has done a CPR update once a year, alone with a
collapsed patient, being told out loud what to do next.

## 3. Who it is for

| User | Context of use |
| --- | --- |
| **Dental nurse** | Most likely first responder. Often the one doing compressions or fetching the kit. Primary user. |
| **Dentist / practice owner** | Clinical lead in the room, also carries the regulatory responsibility for practice preparedness. |
| **Practice manager** | Owns drug/equipment expiry checks, training records, inspection readiness. |
| **Receptionist / non-clinical staff** | May be first to reach a collapse in the waiting room; needs the simplest possible entry path. |
| **Trainee / student** | Uses training mode between emergencies. |

Setting: NHS and private general dental practice in Scotland, plus community
dental services. Small premises, variable wifi, mixed and often ageing devices.

## 4. Design principles

These are the non-negotiables. Everything below follows from them.

1. **Hands-free is the product.** If the app requires sustained touch during an
   emergency it has failed. Voice out (clear spoken instructions), voice in
   (short spoken confirmations and requests), with touch always available as a
   fallback — never as the only path.
2. **Works with no network.** Practice wifi drops, basements have no signal, and
   an emergency is the worst possible moment to discover a loading spinner. All
   clinical content, audio and logic ship on-device and work fully offline.
   Network is for content updates only.
3. **Zero friction to start.** No login, no account, no menu tree between a
   collapsed patient and the first instruction. Open app → say what is happening
   (or press one of a handful of large buttons) → guidance starts.
4. **Faithful to the source, not clever.** The app reproduces published
   algorithms. It does not improvise, does not "helpfully" adapt, and does not
   generate clinical text at runtime. Where guidance says escalate to 999, the
   app says escalate to 999.
5. **Never blocks care.** The app is an adjunct to a trained team. It must
   degrade gracefully — if speech recognition fails, if the mic is busy, if the
   battery is low, the user must still be able to get the algorithm on screen.
6. **The clock is a first-class feature.** Time is the thing teams lose track of.
   Compression metronome, drug re-dose intervals, time since 999 call, time since
   arrest — surfaced continuously.

## 5. Scope — version 1

### 5.1 Emergency modules

Each module is a guided algorithm with voice prompts, timers, and an on-screen
mirror. The list below is drawn from the emergencies dental practices are
expected to be equipped and trained for:

- Cardiac arrest — adult basic life support, including AED use
- Cardiac arrest — paediatric basic life support
- Anaphylaxis
- Choking / foreign body airway obstruction (adult and paediatric)
- Asthma attack
- Hypoglycaemia
- Seizure / status epilepticus
- Syncope (faint) — the most common event by far, and the one that must be
  distinguished from arrest
- Angina / suspected myocardial infarction
- Stroke
- Adrenal crisis
- Local anaesthetic toxicity

Each module must state its source and version on screen.

### 5.2 The emergency flow

```
Trigger  →  Confirm  →  Guide  →  Handover  →  Debrief
```

- **Trigger** — voice ("patient's collapsed", "she's not breathing",
  "anaphylaxis") or a large-target touch grid. Voice triggers must tolerate
  panic: fragments, shouting, background noise, strong regional accents.
- **Confirm** — one short disambiguation only where it changes the algorithm
  (adult or child? breathing normally or not?). Never more than necessary.
- **Guide** — spoken step-by-step, paced to the action rather than read out at
  once. Listens for short confirmations ("done", "next", "no response") and for
  interrupts ("back", "repeat", "stop"). Runs the metronome and the timers.
- **Handover** — generates a structured verbal handover for the ambulance crew:
  what happened, when, what was given, response. This is a genuinely valuable
  and under-served moment.
- **Debrief** — a timestamped log of the event, exportable for the practice's
  significant event analysis and for restocking the drugs box.

### 5.3 Between emergencies

The app is opened perhaps once a year in anger. It needs a reason to exist the
rest of the time, or it will not be on anyone's phone when it is needed:

- **Emergency kit register** — record the practice's drugs and equipment with
  expiry dates; reminders before things expire; a checklist for the weekly and
  monthly checks.
- **Training mode** — the same algorithms run as timed scenario drills, with
  scoring, so the team can practise. Records who drilled and when, which feeds
  the practice's training evidence.
- **Reference mode** — quiet, browsable access to the same algorithms and dose
  tables for teaching and revision, clearly separated from live emergency mode.
- **Practice profile** — location and access notes for the 999 call (where the
  ambulance should come to, door codes, where the AED is), agreed roles.

## 6. Voice interaction design

This is the hard part and the differentiator. Notes for whoever builds it:

- **Output must survive a noisy room.** Short sentences, imperative mood, one
  instruction at a time, key numbers repeated. Test at volume against a running
  suction unit and a distressed relative.
- **Input must survive panic.** Recognition should key on a small vocabulary of
  confirmations and commands rather than open dictation, and should never require
  a wake word during an active emergency (the mic stays open). Assume shouting,
  half-words, Scottish accents, and two people talking over each other.
- **Never wait on the user.** If no confirmation comes, the algorithm continues
  on its clinical timing. Silence means "they are busy doing it", not "stop".
- **Barge-in is essential.** The user must be able to interrupt the prompt.
- **The screen mirrors the voice.** Everything spoken is also large on screen, so
  a second team member can glance at it, and so the app still works when a user
  is deaf, the room is too loud, or speech has failed.
- **Speaker mode by default**, and warn if the device is on silent or output is
  routed to a paired headset.

Open engineering question: on-device speech synthesis and recognition
(platform-native, offline, free, lower quality) versus bundled higher-quality
audio for the fixed prompts (better, larger, less flexible). The likely answer is
**pre-recorded or pre-synthesised audio for every fixed clinical prompt** so
delivery is consistent and never depends on a network, with on-device TTS only as
fallback for dynamic strings.

## 7. Technical constraints

- **Platforms:** phone-first (the device that is actually in a pocket), with a
  tablet layout for a device mounted or docked in the practice. Both matter — the
  practice tablet is likelier to be charged and shared; the personal phone is
  likelier to be present.
- **Offline-complete.** The app must be fully functional on a device in
  aeroplane mode, freshly installed content aside.
- **Startup budget:** from cold tap to first spoken instruction, target under
  three seconds. Measure it; treat regressions as bugs.
- **Screen stays awake** during an active emergency, maximum brightness, and the
  session survives a call arriving (the same phone may be used to dial 999 — a
  second team member usually makes the call, but do not assume it).
- **Content is data, not code.** Algorithms, prompts and dose tables live in
  structured, versioned, reviewable content files that a clinician can read and
  sign off without reading source code. This is the single most important
  architectural decision in the project.
- **Accessibility is a safety requirement here, not a checkbox** — high contrast,
  very large targets, screen-reader correctness, and full usability with sound
  off.

## 8. Clinical governance and regulation

**Read this before writing clinical content.**

- **Source fidelity.** All clinical content is transcribed from named, current,
  authoritative published guidance, with the source and edition recorded
  alongside it. See [`CLINICAL-SOURCES.md`](CLINICAL-SOURCES.md).
- **Clinical sign-off.** No clinical content ships without review by a suitably
  qualified clinician. Record who reviewed what, and when, in the repository.
- **Guidance changes.** Resuscitation guidance is revised periodically. The
  content pipeline must make it straightforward to identify affected content,
  update it, re-review it, and push it to installed devices — and the app should
  make its content version visible and flag when it is stale.
- **Regulatory status is an open question that needs answering early.** Software
  that provides algorithm-driven clinical guidance may fall within the scope of
  medical device regulation in the UK (MHRA). This materially affects what can be
  built and how it must be documented, and the answer depends on exactly what the
  app claims to do. **Get qualified regulatory advice before build starts, not
  after.** One route that reduces regulatory exposure for a first release is to
  position the product as a training and reference aid that reproduces published
  guidance without performing patient-specific calculation or recommendation —
  but that is a decision to be taken with advice, not assumed here.
- **Indemnity, liability and disclaimer wording** likewise need proper advice.
- **Clinical safety standards.** Health software deployed in the UK is generally
  expected to follow the DCB0129 clinical risk management standard for
  manufacturers (and DCB0160 for deploying organisations). Assume a hazard log
  will be required and start it early.
- **Never a substitute for training.** The product must state plainly that it
  supports, and does not replace, trained staff and current certification.

## 9. Data and privacy

- **Store no patient-identifiable data in version 1.** The event log records
  times, actions and drugs — not names, dates of birth or CHI numbers. This
  avoids a large amount of complexity and risk for very little lost value.
- Event logs stay on the device and are exported by the user deliberately.
- No analytics that could carry clinical content off the device without an
  explicit, informed opt-in.
- If any of this changes, the project takes on UK GDPR and NHS Scotland
  information governance obligations, including Caldicott principles — a
  significant scope increase, to be decided consciously.

## 10. Explicitly out of scope for v1

- Patient records, appointments, or any integration with practice management
  software
- Any automatic contact with emergency services (the app coaches the human to
  dial 999; it does not dial)
- Telemetry from AEDs or monitors
- Multi-practice / corporate dashboards and compliance reporting
- Languages other than English
- Anything outside general dental practice (hospital, ambulance, medical GP)

## 11. Open questions

1. What is the regulatory classification, and what does that force? _(Blocking —
   answer before build.)_
2. Native app per platform, or cross-platform? Offline audio, background timers
   and speech quality push toward native; team size and budget push the other
   way.
3. Is the tablet-in-the-practice or the phone-in-the-pocket the primary device?
4. Who is the named clinical reviewer, and what is their sign-off process?
5. Commercial model — free, practice subscription, or bundled with training
   providers? Affects whether the kit register and training records need
   multi-user accounts.
6. Should scope include the wider primary care team in Scotland (medical general
   practice, community pharmacy) given the guidance overlaps substantially? Big
   market expansion, meaningful scope increase — decide deliberately.
7. What is the update mechanism for content when guidance changes, and how is a
   device with stale content handled?

---

_This brief describes intent and constraints. It is not clinical guidance and
contains no clinical instructions. All clinical content belongs in reviewed,
sourced content files — see [`CLINICAL-SOURCES.md`](CLINICAL-SOURCES.md)._

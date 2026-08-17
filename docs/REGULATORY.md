# Regulatory and clinical-governance questions

_This file records questions. It does not answer them. Nothing here is legal
or regulatory advice._

A human with qualified advice must decide these before a build that claims
to guide care. The brief already flags this as blocking —
[`BRIEF.md`](BRIEF.md) §8 and §11.

---

## 1. Blocking: UK medical device classification

Software that provides algorithm-driven clinical guidance may fall within
UK medical device regulation (MHRA). Classification depends on what the
product **claims** to do, not on how the repo is organised.

Open:

- Is EmergencyIQ a medical device in the UK, and of what class?
- What does that force for quality management, clinical evaluation,
  post-market surveillance, and change control?
- Does a “training and reference aid that reproduces published guidance”
  position change the answer, and is that position honest given a live
  emergency mode?

Do not assume a classification in code, copy, or store listings. Do not
ship a live emergency mode on the back of an unmade decision.

## 2. Indemnity, liability, disclaimer

Wording that says the app is not a substitute for trained staff and current
certification is required as product copy — and is not sufficient as a
legal strategy. Open:

- Who carries liability if the app is followed and the outcome is poor?
- Who carries liability if the app is stale or a transcription is wrong?
- What disclaimer is required on home, at event start, and in the store?

## 3. Clinical safety standards

Health software deployed in the UK is generally expected to follow
DCB0129 (manufacturer clinical risk management) and, for deploying
organisations, DCB0160.

Assume a hazard log will be required. A starter log for **non-content**
hazards is in [`HAZARD-LOG.md`](HAZARD-LOG.md). Clinical hazards that
depend on algorithm text cannot be completed until content exists and a
clinician reviews it.

Open:

- Who is the named clinical safety officer?
- When does the formal hazard log start, relative to first implementation?

## 4. Clinical sign-off

No clinical content ships without review by a suitably qualified clinician.
Open:

- Who is the named reviewer?
- What credentials are sufficient for this product and setting?
- What is the sign-off artefact (signature in-repo, letter, both)?

Until those are answered, every module remains `status: unreviewed`.

## 5. Source precedence

The SDCEP PSM index page sends non-arrest management to the BNF and SDCEP
Drug Prescribing, and CPR/training to RCUK Quality Standards (last updated
May 2020). RCUK 2025 resuscitation guidelines now exist. Scottish
Government 2024 is the kit list.

If those documents disagree, a clinical reviewer decides. The engine does
not.

## 6. Privacy

v1 stores no patient-identifiable data. If that changes, the project takes
on UK GDPR and NHS Scotland information governance obligations, including
Caldicott principles. That is a conscious scope increase, not a patch.

## 7. Licence

Not chosen. A clinical product’s licence has commercial and liability
implications. Do not default one in.

---

Decisions made later should be recorded as new files under
`docs/decisions/`, not by editing this list into resolved prose without a
date and a name.

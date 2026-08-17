# Voice interaction contract

_This document specifies how EmergencyIQ talks and listens. It contains no
clinical prompt text. Spoken clinical lines live in reviewed content files._

The brief’s voice notes in [`BRIEF.md`](BRIEF.md) §6 are the product intent.
This file is the contract an implementer can test against.

---

## 1. Goals

- The primary user has their hands full.
- The room is noisy (suction, relatives, more than one person talking).
- Accents are Scottish and mixed. Speech is shouted, fragmented, or overlapping.
- If voice fails, the screen still runs the algorithm.

## 2. Output

- Speaker mode by default when an emergency starts.
- Warn, and keep warning, if the device is on silent, at low volume, or routed
  to a paired headset. Do not silently play into earbuds.
- One instruction at a time. Short sentences, imperative mood.
- Everything spoken is also large on screen.
- Fixed clinical prompts use pre-recorded or pre-synthesised audio bundled
  on-device. On-device TTS is fallback for dynamic strings only (clock
  readouts, practice-profile fragments). Dynamic strings must not include
  clinical instructions.
- Test output at volume against a running suction unit. That is a product
  test, not a nice-to-have.

## 3. Input

- No wake word during an active emergency or on the home trigger screen. The
  microphone stays open.
- Recognition keys on a small command vocabulary, not open dictation.
- Touch duplicates every voice command.
- Barge-in is required: a command interrupts the current prompt.
- If recognition is uncertain, do not block. Offer the on-screen control and
  keep the algorithm running.

### 3.1 Command vocabulary (engine, not clinical)

These words are UI commands. They are not clinical content.

| Command | Meaning |
| --- | --- |
| `done` / `yes` | Confirm the current step |
| `next` | Advance |
| `no` / `no response` | Negative confirm, where the current step asks for one |
| `back` | Previous step |
| `repeat` | Replay the current prompt |
| `stop` / `end` | End the event and go to handover/debrief |
| `999 called` | Mark that a person has dialled 999 |
| `training` | Refuse to start a live event; user must pick Training from home |

Module trigger phrases (for example “anaphylaxis”, “she’s collapsed”) are
content metadata on each module, not hard-coded in the engine. Until modules
are transcribed, the trigger list on each stub is `TODO(clinical)`.

## 4. Timing and silence

- Never wait on the user to continue a timed algorithm. Silence means they
  are busy doing it.
- If no confirmation arrives, the engine follows the content’s timing: stay,
  repeat, or auto-advance, as the content says. The engine has no default
  clinical interval of its own.
- A content-defined timer expiring is an engine event. What is said when it
  expires is content.

## 5. Modes

| Mode | Voice behaviour |
| --- | --- |
| Live emergency | Open mic, speaker on, no wake word, commands above |
| Training | Same commands; every prompt prefixed with a non-clinical “Training” cue |
| Reference | Voice off unless the user starts read-aloud |
| Kit / profile | Touch-first; voice not required |

Live and training must be impossible to confuse by ear.

## 6. Failure

If speech recognition fails, the mic is in use, or audio output fails:

1. Keep the current step on screen.
2. Keep timers running.
3. Show a persistent “voice unavailable — use the buttons” state.
4. Do not stop the algorithm.

## 7. Accessibility

Full usability with sound off is required. The screen is not a secondary
channel; it is the same product. Screen-reader labels must match the visible
step text from content.

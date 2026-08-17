# 0002 — Application stack

- Status: accepted
- Date: 2026-08-17
- Deciders: implementing agent, authorised by “start building”

## Context

The brief left platform technology open ([`BRIEF.md`](../BRIEF.md) §11
question 2). Offline audio, background timers and speech quality push
toward native. Team size and budget push the other way. The engine must be
testable without a UI — sequencing and timer bugs are clinical bugs.

## Decision

**TypeScript engine + Expo (React Native) UI.**

- `engine/` is a pure TypeScript package. It loads the content pack, gates
  live start, walks the step graph, counts timers, and writes the event log.
  Tests run in Node (Vitest). No React import.
- `app/` is an Expo managed app. It renders the engine state with large
  targets and a screen that mirrors every spoken line. Touch duplicates the
  voice command vocabulary. Speech recognition and bundled prompt audio are
  not in this first slice.

## Why

- The safety-critical part is the engine. It must be small, deterministic,
  and tested without a device.
- One UI codebase covers phone and tablet.
- Expo is boring, widely supported, and does not put a network in the
  emergency path if we do not add one.
- Node and npm are what this repository can run today. Flutter’s SDK is not
  in the environment; adding it would not change the engine design.

## Rejected

- **Native Swift + Kotlin now.** Best speech and call-interruption APIs, but
  two codebases before the engine exists. Revisit if Expo cannot keep timers
  alive across a 999 call or cannot lock the speaker.
- **Flutter.** Viable cross-platform alternative. Not chosen because the
  engine is easier to test in Node today and Flutter vs RN was second-order.
- **Network-dependent PWA as the emergency runtime.** Already rejected.
  Expo web must not be treated as the emergency product. `npm run preview`
  is a Vite + react-native-web desktop preview of the same screens so the
  UI can be opened without a device. It is not the emergency runtime.

## Open

- Cold tap → first spoken instruction is **unmeasured**. Measure on a
  mid-range Android phone before calling this stack settled. Treat a miss
  of the three-second budget as a bug.
- Survive-a-phone-call timers and speaker-lock need a device test. If Expo
  fails that test, move those two concerns to native modules or revisit
  option A — do not paper over it.
- Voice in/out (open mic, barge-in, bundled audio) is a later slice. It
  will need platform audio session APIs.

## Consequences

- Application code lives in `engine/` and `app/`. Clinical text does not.
- `npm test` at the repo root runs the engine tests. That is the gate for
  sequencing, timers, and the live-start refusal.

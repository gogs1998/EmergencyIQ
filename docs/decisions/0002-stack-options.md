# 0002 — Application stack (options only)

- Status: proposed / unchosen
- Date: 2026-08-17
- Deciders: none yet

## Context

The brief leaves platform technology open ([`BRIEF.md`](../BRIEF.md) §11
question 2). Offline audio, background timers and speech quality push
toward native. Team size and budget push the other way.

This file records the options so a stack is not chosen silently. It does
not pick one. No application scaffold is added in this commit.

## Requirements that any stack must meet

- Phone and tablet layouts
- Fully offline emergency path after install
- Open-mic recognition without a wake word, plus barge-in
- Bundled audio and a local metronome
- Timers that survive a phone call on the same device
- Keep-awake and maximum brightness
- Cold start to first instruction under three seconds
- Boring, well-supported technology with a long expected life

## Options

### A. Native (Swift + Kotlin)

Strengths: best access to platform speech, audio session, call-interruption
APIs, and background execution. Weaknesses: two codebases, two test
surfaces, higher cost for a small team.

### B. Cross-platform (Flutter or React Native) with platform speech/audio

Strengths: one UI codebase; both ecosystems are mature. Weaknesses: speech,
audio session and “survive a phone call” behaviour still need native
modules; quality is only as good as those bridges; startup cost must be
measured, not assumed.

Flutter vs React Native is a second-order choice and is also unchosen.

### C. Network-dependent PWA

Rejected for the emergency path. Practice wifi drops, basements have no
signal, and background timers / reliable speaker-lock / offline speech are
weak or absent. A PWA may exist later for documentation; it must not be
the emergency runtime.

## Decision

None. Native vs Flutter/RN remains open. A PWA is rejected as the
emergency runtime.

When a decision is made, replace this status with `accepted` and name who
decided, what was chosen, and why — including a measured or estimated
cold-start figure.

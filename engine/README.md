# @emergencyiq/engine

Deterministic emergency-session engine. No React. No clinical text.

- Load and validate a content pack
- Refuse live start when a module is unreviewed or still `TODO(clinical)`
- Walk the step graph (`done`, `no`, `back`, `repeat`, `stop`, `mark_999`)
- Count timers from ISO-8601 durations in content — never from code defaults
- Append a non-identifying event log

```
npm test -w engine
npm run gate:release -w engine   # fails until content is approved
```

Tests use non-clinical fixtures (`FIXTURE …`). Do not copy those strings into
product modules.

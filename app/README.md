# EmergencyIQ app shell

Expo (React Native) UI over `@emergencyiq/engine`.

This development build has `RELEASE_BUILD = false`. Live emergency start is
still refused because every shipped module is unreviewed. Training can open
stubs and will show a TRAINING banner.

Voice in/out is not wired. On-screen buttons match the command vocabulary in
[`docs/VOICE.md`](../docs/VOICE.md).

```
npm run pack:content   # from repo root, writes assets/pack.json
cd app && npx expo start
```

Do not treat Expo web as the emergency runtime.

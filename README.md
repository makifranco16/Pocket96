# Pocket 96

Pocket 96 is an offline-first daily organizer styled as an original 1996 handheld device. It includes tasks and streaks, local reminders with dismissal challenges, a 160-character diary, and a persistent pixel companion.

## Requirements

- Node.js 20+
- npm
- Expo Go for basic testing, or an Expo development build for native configuration changes

## Run

```bash
npm install
npx expo start
```

Then press `a` for Android, `i` for iOS (macOS only), or scan the QR code with Expo Go. For native development builds:

```bash
npx expo run:android
npx expo run:ios
```

## Checks

```bash
npm run typecheck
npm run lint
```

All organizer data is stored locally with AsyncStorage. Reminders use operating-system local notifications; no account, API, or paid service is used. Notifications cannot wake a powered-off phone and may be delayed by Focus modes, battery optimization, or system permission settings. Android exact alarms depend on platform policy and user/device settings. Test notification behavior on a physical device before relying on it.

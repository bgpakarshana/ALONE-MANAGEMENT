# Integration & Security Pass — what was checked, what was broken, what was fixed

Run `npm run check` at any time: it re-verifies every item in the "Checked" column automatically.

## Problems found → fixed

| # | Problem (before) | Effect | Fix |
|---|---|---|---|
| 1 | `electron-main.js` CSP had no `'unsafe-eval'` | Vue could not compile its templates → **blank desktop app** | CSP is now read from the `<meta>` tag in `index.html` (one source of truth) |
| 2 | Desktop app loaded `file://` | Firebase Auth refuses `file://`; service worker unavailable → **no login, no offline cache** | App is served from a loopback server (`127.0.0.1`, fixed port 47821, allow-listed files only) |
| 3 | `<link rel="manifest">` missing; a `blob:` manifest was injected instead | CSP `manifest-src` blocks `blob:` → PWA install broken, icons absent | Real `<link rel="manifest" href="./manifest.json">`; dead Tailwind/blob script removed |
| 4 | `sw.js` cached **every** cross-origin GET (Firestore, Auth, price APIs) in plaintext | Private data in Cache Storage (undoes PIN encryption); could break Firestore streaming | Allow-list of library/font hosts only; everything else bypasses the worker (v9) |
| 5 | `sw.js` did not know the new `js/*.js`, missed Firebase SDK + Tajawal font, install did not await `cache.put` | Offline mode incomplete | All added; install awaits writes; index.html is network-first |
| 6 | Cloud sync stripped **every** `receiptImage` | Receipts uploaded to Storage never synced to other devices | Only base64 is stripped; `https://` Storage URLs are kept (import validator already restricts them to this bucket) |
| 7 | Firestore offline persistence enabled | Plaintext copy of all synced data in IndexedDB | Disabled (the app keeps its own AES-GCM encrypted offline copy) |
| 8 | CSP had `'unsafe-inline'` for scripts | Injected inline script would run | All 5 inline scripts moved to `js/`; `'unsafe-inline'` removed from `script-src`; added `form-action`, `worker-src`, `manifest-src`, `referrer: no-referrer` |
| 9 | `capacitor.config.json` `webDir: "."` | APK/IPA would contain node_modules, rules, docs, scripts | `webDir: "www"`, filled by `scripts/prepare-www.js` (only app files) |
| 10 | `package.json` build `files` omitted `icons/` and new `js/`; `icon.jpg` used as Windows/Linux icon; `cap:init` script clashes with existing config; docs referenced a non-existent `npm run dist` | Broken/ugly builds | Fixed file list, real `.ico`/`.png` icons, scripts (`dist`, `build:mac`, `check`, `prepare:www`, `cap:*`) |
| 11 | `storage.rules` read rule used `request.resource` (null on read); delete not covered | Confusing/denied deletes | Separate read/delete vs create/update; JPEG/PNG/WebP < 2 MB |
| 12 | `firestore.rules` allowed any shape under `/users/{uid}/**` | Unknown collections/fields could be created | Only the root doc keys and the 7 synced collections the app really writes |
| 13 | `bundle_offline.py`: Vue unpinned, loaded dead Tailwind CDN, did not inline `js/`, CSP would block the inline bundle | Offline bundle broken | Vue pinned, Tailwind dropped, `js/` inlined, CSP relaxed **only** in that output |
| 14 | Docs: "Default PIN 1234", wrong paths, stale CSP notes | Misleading | Updated; this report added |

## Checked and OK
All local files referenced by `index.html`, `sw.js` and `manifest.json` exist · every JS file parses · every external host is allowed by the CSP · SW library URLs equal the pins in `index.html` · all 7 synced collections and the `receipts/{uid}/…` path match the rules · `_headers` CSP equals the meta CSP · no inline handlers.

## Tested here
- Electron static server (mock Electron): `/`, `js/`, `icons/` served; `electron-main.js`, `package.json`, rules, `../` and encoded traversal → 404; POST → 405; CSP/nosniff/COOP headers present.
- Chromium: 0 CSP violations loading the page, manifest linked and fetched, an injected inline `<script>` is blocked, service worker installs (28 app files + 15 libs cached) and the page reloads offline.

## NOT tested here (no internet / no Electron, Android or Xcode in the sandbox)
- The full Vue app UI with real CDN libraries, Firebase login/sync against the real project.
- `electron-builder`, Capacitor/Android Studio/Xcode builds.
- **Google sign-in inside Electron:** Google may reject OAuth in embedded browsers; email/password works. Use the PWA/mobile app for Google sign-in if Google blocks it.

## Still needs YOU (cannot be done from code)
1. `firebase deploy --only firestore:rules,storage` (uses `firebase.json`).
2. Firebase Console → enable **App Check** (reCAPTCHA v3) and enforce for Firestore + Storage; restrict the API key (see `SECURITY_SETUP.md`).
3. Auth → Settings → Authorized domains: `localhost` must be present (it is by default) for the desktop app.
4. Optional: SRI hashes (`CSP_AND_DEPENDENCIES.md` § 3); pre-compile Vue templates to drop `'unsafe-eval'` (§ 2).
5. Receipt images in Firebase Storage are stored unencrypted (download-URL token). If that matters, keep receipts local only (sign out before attaching) or ask for client-side receipt encryption.
6. Tamil/Hindi translations lack ~51 keys and Sinhala 9 — those strings fall back to English (nothing breaks).

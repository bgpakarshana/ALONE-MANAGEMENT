# Security Review — What Changed

මේ file එකේ issue → fix → file/function එකක් හැටියට summary table එකක්, manual test checklist එකක්, සහ "remaining risks" list එකක් තියෙනවා.

## Summary Table

| # | Issue | Fix | File / Function |
|---|-------|-----|------------------|
| 1 | Firestore/Storage had no (or weak) access rules | Owner-only rules, default-deny everything else, 2MB/image-only storage limit | `firestore.rules`, `storage.rules` |
| 1 | No App Check / unrestricted API key | Step-by-step reCAPTCHA v3 App Check + API key domain/platform restriction guide | `SECURITY_SETUP.md` §2–3 |
| 2 | PIN stored as reversible `btoa()`, 4 digits, default `1234` shown, synced to cloud | PBKDF2 (200k iter) hash + random salt, 6+ digit minimum, mandatory on first run, never synced | `SecurityCore` module, `data()`, `finishPinSetup()`, `attemptLogin()`, `changePIN()` |
| 2 | No brute-force protection | 5 wrong attempts → 30s/1m/5m/15m escalating lockout, persisted across reloads | `SecurityCore.registerFailure/lockStatus`, `attemptLogin()` |
| 2 | Old `btoa` PINs had no migration path | One-time "enter old PIN → set new 6+ digit PIN" flow, old plaintext keys deleted after | `securityMode: 'migrate_verify_old'`, `handlePinComplete()`, `finishPinSetup()` |
| 3 | `localStorage`/IndexedDB receipts stored as plain text | AES-GCM key derived from PIN via PBKDF2; app data + receipt images both encrypted at rest | `SecurityCore.encryptJSON/decryptJSON`, `persistEncrypted()`, `window._receiptIDB` |
| 3 | No encrypted-data migration / PIN-change re-encryption | Automatic migration on first unlock after update; `changePIN()` fully re-encrypts local data + receipts under the new key | `finishPinSetup()`, `changePIN()`, `_receiptIDB.migrateAllToEncrypted()` |
| 4 | WebAuthn biometric challenge was never actually verified | Re-scoped to a convenience key-release only, using the WebAuthn **PRF** extension to unwrap the real PIN-derived key; unsupported devices get an honest "unavailable" message instead of a fake pass | `registerBiometric()`, `verifyBiometric()` |
| 5 | Tailwind CDN script was unpinned & unbuilt; Chart.js/Vue unpinned; no SRI; no CSP | Exact version pins everywhere, `crossorigin` attrs + SRI generation instructions, strict CSP meta tag, build commands for self-hosted Tailwind | `index.html` `<head>`, `CSP_AND_DEPENDENCIES.md` |
| 5 | `sw.js` cached third-party CDN responses cache-first forever | Same-origin files stay cache-first; third-party CDN requests are now network-first with cache only as an offline fallback; cache version bumped | `sw.js` |
| 6 | `shell.openExternal` could open any URL/protocol; no navigation/permission/sandbox hardening | HTTPS-only `openExternal`, `will-navigate` blocked to the packaged file only, all permission requests denied, `sandbox: true`, CSP header, Electron bumped `29.4.6 → 32.2.5` | `electron-main.js`, `package.json` |
| 6 | Capacitor config had no Android/iOS WebView hardening | `allowMixedContent: false`, debugging disabled, `limitsNavigationsToAppBoundDomains`; documented `android:allowBackup="false"` / `usesCleartextTraffic="false"` for `AndroidManifest.xml` (generated later by `cap add android`) | `capacitor.config.json`, `SECURITY_SETUP.md` §5 |
| 7 | `api.allorigins.win` third-party CORS proxy forwarded stock-price requests | Removed entirely — direct fetch only, failure is reported instead of silently proxied | `fetchLivePrice()` |
| 7 | Currency API pinned to `@latest`; fetched prices/rates never validated | Pinned to a dated release tag; every fetched price/rate is checked to be a finite, sane, positive number before use | `fetchLiveRates()`, `fetchGoldPrice()`, `isValidPrice()` |
| 7 | Ticker symbols went straight into request URLs unsanitized | Allow-list regex (`[A-Za-z0-9.\-=^]`) applied before saving and before every fetch | `sanitizeTicker()` |
| 8 | CSV export vulnerable to formula injection | Cells starting with `= + - @` (optionally after whitespace/tab/CR) are prefixed with `'` | `csvSafe()`, `exportData()` |
| 8 | JSON import had no schema validation; could import `pin`/security fields; receipt URLs unrestricted | Full allow-list validator (types, ranges, string lengths, allowed currencies/languages), security fields always stripped, receipt images restricted to `data:image/` or this app's own Firebase Storage domain | `validateImportedData()`, `_safeReceiptUrl()`, `importData()` |
| 9 | Hardcoded personal email in a `mailto:` link | Moved to `window.APP_CONFIG.supportEmail` | `index.html` (`APP_CONFIG`), `devCreditTap()` |
| 9 | Weak/no password policy guidance for sign-up | Client-side check (8+ chars, letter + number) plus Firebase Console server-side policy instructions | `checkPasswordStrength()`, `SECURITY_SETUP.md` §4 |
| 9 | `wallet.color` / `subscription.color` used in `:style` bindings with no validation | Only hex or `rgb()/hsl()` colors accepted; invalid values fall back to a safe default; also re-validated on JSON import | `safeColor()` |

## Manual Test Checklist

- [ ] **Fresh install**: delete all site data → app forces "set a new PIN (6+ digits)" before showing any screen.
- [ ] **Migration from an old install**: restore a pre-update `aloneMgtProV5` localStorage blob with `pinEnabled: true` → app asks for the OLD 4-digit PIN once, then forces a new 6+ digit PIN, then unlocks with all data intact.
- [ ] **Migration, no old PIN**: same as above but `pinEnabled: false` → app skips straight to "set a new PIN" (no old-PIN prompt).
- [ ] **Wrong PIN lockout**: enter the wrong PIN 5 times → locked 30s; let it expire, fail 5 more times → locked 1 min; confirm the countdown shown on screen matches.
- [ ] **Correct PIN after lockout clears**: wait out a lockout, enter correct PIN → unlocks normally, attempt counter resets.
- [ ] **Change PIN**: Settings → change PIN → confirm old data (transactions, receipts) is still readable after reload with the NEW PIN, and the OLD PIN no longer works.
- [ ] **Biometric enable/unlock**: on a device with a platform authenticator that supports the PRF extension, enable biometric in Settings, lock the app, unlock with biometric only (no PIN typed) → succeeds. On a device/browser WITHOUT PRF support, confirm the app shows "not supported" rather than silently failing or granting access.
- [ ] **Offline mode**: turn off network, reload the app → unlocks with PIN, all existing data visible, no crashes from blocked CDN requests.
- [ ] **Firebase sync**: sign in on two devices/browsers with the same account, change data on one, confirm it appears on the other — AND confirm the lock screen briefly shown on a fresh load never reveals cloud data before the PIN is entered (check via devtools: `window._secKey` must be `undefined`/`null` while locked).
- [ ] **Backup restore (forgot PIN path)**: export a JSON backup, "Reset this device & start over", set a new PIN, import that JSON file → all data restored correctly.
- [ ] **Malicious JSON import**: hand-edit a backup file to add an unexpected top-level key, a `pin`/`bioCredentialId` field, a `receiptImage` pointing at `https://evil.example.com/x.png`, and a wallet `color` of `red;}</style><script>alert(1)</script>` → import succeeds but all of those are stripped/rejected/defaulted (check the resulting wallet color is `#8b5cf6`, no `pin` field exists anywhere, the fake receipt image is dropped).
- [ ] **Malicious CSV open**: export a transaction with a category/note starting with `=`, `+`, `-`, or `@`, open the exported CSV in Excel/Google Sheets → the cell shows as plain text (prefixed with `'`), not a formula.
- [ ] **Firestore/Storage rules**: from the Firebase Console Rules Playground (or a second test account), confirm a different `uid` cannot read/write another user's `/users/{uid}/**` documents or `receipts/{uid}/*` files, and that an oversized (>2MB) or non-image upload to `receipts/{uid}/` is rejected.
- [ ] **Electron build**: `npm start` → confirm clicking an external link opens the system browser (not a new Electron window), confirm the app still works, confirm `shell.openExternal` is never called for a non-https link (e.g. temporarily log `targetUrl` during testing).

## Remaining Risks (what a client-only app can never fully protect)

- **A compromised/rooted device**: if the device itself is compromised (malware with root/debugger access, or physical access while unlocked), no client-side PIN or encryption can protect data that's already decrypted in memory during active use. This is true of every client-only app, not specific to this one.
- **PIN strength is still user-chosen**: 6+ digits raises the brute-force cost enormously over the old 4-digit default, but a weak PIN (e.g. `123456`) is still weaker than a long random passphrase. The 30s→15min lockout bounds *online* guessing; it does nothing against someone who extracts the encrypted blob and brute-forces it offline (PBKDF2 at 200k iterations raises that cost significantly but doesn't make it impossible with enough compute).
- **"Forgot PIN" genuinely means local data loss by design**: that's the correct trade-off for real encryption, but it means a user who forgets their PIN and never made a backup/cloud sync can permanently lose local-only data. This was explained clearly in the UI per Task 3's requirement, but it is a real usability cost of real security.
- **WebAuthn PRF support is inconsistent across browsers/devices**: biometric unlock will simply be unavailable on older browsers or devices without a compatible platform authenticator. This is disclosed rather than faked, but it does mean biometric convenience isn't universal yet.
- **Electron/Capacitor apps can't fully replicate browser-level API key restrictions**: HTTP-referrer restrictions don't apply to packaged apps; App Check is the stronger control there, but App Check itself assumes the packaged app binary hasn't been tampered with/repackaged by an attacker (there's no root-of-trust check in a plain WebView/Electron shell beyond code-signing the installer itself).
- **Third-party CDNs remain a supply-chain dependency** until Tailwind/Chart.js/etc. are fully self-hosted with verified SRI hashes (see `CSP_AND_DEPENDENCIES.md` for the remaining manual steps that need real network access to finish).
- **Client-side validation (password strength, ticker/color sanitization, JSON schema checks) is defense-in-depth, not a security boundary on its own** — a determined attacker can always call Firebase/your APIs directly, bypassing the UI. The authoritative enforcement for auth is Firebase's own server-side rules/policies (Firestore/Storage rules, Auth password policy, App Check), which this review also configured.
- **No server at all** means there is nothing watching for abuse patterns, anomalous logins, etc. beyond what Firebase Authentication itself provides out of the box.

---

## Addendum — integration & hardening pass
See `INTEGRATION_REPORT.md`. Highlights: `'unsafe-inline'` removed from `script-src` (scripts moved to `js/`), CSP single-sourced and enforced as a real header in Electron, service worker no longer caches private API traffic, Firestore plaintext persistence disabled, tighter Firestore/Storage rules, Capacitor no longer bundles the whole project folder. `npm run check` verifies the cross-file wiring.

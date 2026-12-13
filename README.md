# Alone Management Pro

Offline-first personal finance tracker for **Android (Capacitor 8 / Android 16 SDK 36)**, **Web/PWA**, and **Desktop (Electron)** — with local AES-GCM encryption, optional Firebase Cloud Sync, and CSV/JSON/PDF reporting.

> **Disclaimer:** Alone Management Pro is strictly a personal finance tracking and budgeting utility. It does not issue loans, extend credit, provide banking/money-transfer services, or execute stock/cryptocurrency trades.

---

## Key Features

- **Income, Expenses & Multi-Wallet Ledger:** Track transactions across cash, bank, and card wallets with custom categories, recurring entries, and receipt image attachments.
- **Budgets & Analytics:** Monthly and per-category spending limits, Net Worth & Financial Health tracking, Chart.js visualizations, and PDF/CSV/JSON exports.
- **Debt, EMI & IOU Tracker:** Log personal EMI schedules, card balances, and personal IOUs to monitor payoff progress.
- **Trips, Savings Goals & Subscriptions:** Dedicated travel budgets with multi-currency conversion, savings milestones, and recurring bill reminders.
- **Portfolio Tracker:** Track Fixed Deposits, Stocks, Crypto, and Gold valuations with optional public market-price lookups.
- **Security & Privacy First:**
  - Mandatory 6+ digit PIN with PBKDF2 key derivation and **AES-GCM** encryption at rest for local storage & receipt cache.
  - Optional WebAuthn biometric key unwrap on supported devices.
  - Strict CSP, owner-only Firestore/Storage rules, and optional Firebase Cloud Sync.

---

## Tech Stack

- **Web / UI:** Vue 3, Tailwind CSS (precompiled), Chart.js 4, jsPDF 2.5, Font Awesome 6
- **Mobile (Capacitor 8):** `@capacitor/core`, `@capacitor/android`, `@capacitor/ios`, `@capacitor/filesystem`, `@capacitor/share`
  - Android `compileSdk = 36`, `targetSdk = 36` (Android 16), `minSdk = 24`
  - **JDK 21**, **AGP 8.13.0**, **Gradle 8.14.3**, **Node.js 22+**
- **Cloud (Optional):** Firebase Auth, Cloud Firestore, Firebase Storage, Firebase Analytics
- **Desktop:** Electron 32 + `electron-builder`

---

## Quick Start

```bash
# Install dependencies (Node.js 22+ recommended)
npm install

# Run cross-file integrity & security checks
npm run check

# Prepare ./www and sync Capacitor Android
npm run cap:sync:android

# Build Android Debug APK
cd android && ./gradlew assembleDebug
```

Desktop builds:
```bash
npm start            # Run Electron app locally
npm run build:win    # Windows installer & portable .exe
npm run build:linux  # Linux AppImage, .deb, .rpm
```

---

## Documentation & Play Store Compliance

- **[PLAY_STORE_RELEASE_GUIDE.md](PLAY_STORE_RELEASE_GUIDE.md)** — Android 16 / Capacitor 8 setup, Financial Features declaration, Data Safety mapping, 12-tester / 14-day Closed Testing plan, Reviewer Test Account setup, and GitHub Secrets checklist.
- **[README-BUILD.md](README-BUILD.md)** — Multi-platform build instructions (Windows, Linux, Android, iOS, PWA).
- **[SECURITY_SETUP.md](SECURITY_SETUP.md)** & **[SECURITY_SUMMARY.md](SECURITY_SUMMARY.md)** — Firebase rules deployment, App Check, API key restrictions, and security architecture.
- **[CSP_AND_DEPENDENCIES.md](CSP_AND_DEPENDENCIES.md)** — Content Security Policy and pinned dependencies guide.
- **Legal Pages:** [`privacy-policy.html`](privacy-policy.html) (18+ target audience, analytics & market-API disclosures) · [`account-deletion.html`](account-deletion.html)

---

## CI/CD Workflows

- [`.github/workflows/android-playstore.yml`](.github/workflows/android-playstore.yml) — Runs `npm run check`, `npm run cap:sync:android`, builds `.aab` / `.apk` on Node 22 + JDK 21, and uploads `.aab` to Google Play Console when secrets are configured.
- [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) — Builds `www/` and deploys the PWA, Privacy Policy, and Account Deletion pages to GitHub Pages.

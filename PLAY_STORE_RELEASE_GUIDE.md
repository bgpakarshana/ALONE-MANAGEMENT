# Google Play Store & CI/CD Release Guide — Alone Management Pro

> **Updated for Android 16 (API 36), Capacitor 8, JDK 21, AGP 8.13.0, Gradle 8.14.3, and Google Play Personal Developer Compliance.**

---

## 1. Technical Configuration Summary

1. **Android & Capacitor 8 Project (`android/`)**
   - `applicationId`: `com.alone.management.pro`
   - `compileSdkVersion = 36`, `targetSdkVersion = 36` (Android 16 — Google Play compliant), `minSdkVersion = 24`
   - Capacitor `8.x` (`@capacitor/core`, `@capacitor/cli`, `@capacitor/android`, `@capacitor/ios`, `@capacitor/filesystem`, `@capacitor/share`)
   - Build toolchain: **JDK 21**, **AGP 8.13.0**, **Gradle 8.14.3**, **Node.js 22+**
   - No `suppressUnsupportedCompileSdk` flags — native SDK 36 compilation
   - Native Android WebView export/share flows via `@capacitor/filesystem` (`Directory.Cache` + `FileProvider`) and `@capacitor/share` for **CSV**, **JSON Backup**, and **PDF Report**, plus broad Android file-picker MIME filters for **JSON Restore** (`accept=".json,application/json,application/octet-stream,text/plain"`).
   - Edge-to-edge system bar inset handling + Android hardware Back button support in `MainActivity.java` & `js/app.js`
   - R8 code shrinking & resource shrinking enabled (`minifyEnabled true`, `shrinkResources true`) with `proguard-rules.pro`
   - Security hardening in `android/app/src/main/AndroidManifest.xml` + `network_security_config.xml`:
     - `android:allowBackup="false"` (prevents cloud/adb backup of encrypted local storage)
     - `android:usesCleartextTraffic="false"` (HTTPS-only traffic)
     - Minimal permissions (`INTERNET`, `ACCESS_NETWORK_STATE`)

2. **GitHub Actions CI/CD**
   - [`.github/workflows/android-playstore.yml`](.github/workflows/android-playstore.yml): Uses **Node.js 22**, **Temurin JDK 21**, runs `npm run check`, `npm run cap:sync:android`, builds signed `.aab` & `.apk` via Gradle 8.14.3, and uploads `.aab` to Google Play Console when secrets are configured.
   - [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml): Uses **Node.js 22**, builds `www/`, and deploys the PWA + [`privacy-policy.html`](privacy-policy.html) + [`account-deletion.html`](account-deletion.html) to GitHub Pages.

---

## 2. Google Play Console Declarations & Compliance

### A. Financial Features Declaration (Tracker Only — Not a Lender or Broker)
Go to **Play Console → Policy → App content → Financial features**:
- **Declaration Selection:** Select **Personal finance / Expense & budget management tracker** (or **"My app does not provide any financial features listed above"** if the prompt only lists lending, banking, crypto exchanges, payments, and trading — depending on the exact Play Console questionnaire version, select **only** personal budget/expense tracking and explicitly answer **No** to:
  - Personal loans / payday loans / lending origination
  - Peer-to-peer lending or credit issuance
  - Banking, digital wallets, or money transmission
  - Brokerage, stock trading, or cryptocurrency exchange / custody)
- **Explanation text (if requested by reviewer):**
  > *Alone Management Pro is strictly an offline-first personal finance and expense tracking ledger. Users manually log their own income, expenses, budgets, personal EMI/debt schedules, IOU notes, savings goals, and portfolio valuations for record-keeping only. The app does not issue, broker, or service loans, does not transmit or hold money, does not connect to bank accounts, and does not execute stock or cryptocurrency trades.*

### B. Store Listing Copy (Play-Policy Safe — No "Loan/Trading" Claims)
Use these clean descriptions in **Play Console → Store presence → Main store listing**:

- **App Name:** `Alone Management Pro`
- **Short Description (max 80 chars):**
  > `Track expenses, budgets, EMIs, savings goals, trips & bills privately offline.`
- **Full Description:**
  > **Alone Management Pro** is a private, offline-first personal finance tracker built to help adults organize everyday money habits in one place.
  >
  > **Key Features (Personal Tracking Only):**
  > - **Income & Expense Ledger:** Log daily transactions across multiple wallets/accounts with categories, notes, and receipt photos.
  > - **Budgets & Analytics:** Set monthly and per-category spending limits with visual charts and PDF/CSV reports.
  > - **Debt, EMI & IOU Tracker:** Record your existing bank EMIs, card balances, and personal IOUs to monitor payoff progress over time.
  > - **Savings Goals & Trip Budgets:** Plan dedicated travel budgets with multi-currency conversion and track savings milestones.
  > - **Recurring Bills & Portfolio Tracker:** Track subscriptions, fixed deposits, stocks, crypto, and gold valuations manually or with public market-price lookups.
  > - **Local Encryption & Optional Cloud Sync:** Your local data is protected with a 6+ digit PIN and AES-GCM encryption. Optional Firebase Cloud Sync lets you back up and sync across devices.
  >
  > *Disclaimer: Alone Management Pro is a personal finance tracking and budgeting utility only. It does not offer loans, credit, banking services, money transfers, or investment/crypto trading.*

---

## 3. Data Safety Form Mapping (Play Console → App content → Data safety)

Answer **Yes** to *"Does your app collect or share any of the required user data types?"*, **Yes** to *"Is all of the user data collected by your app encrypted in transit?"* (HTTPS/TLS), and **Yes** to *"Do you provide a way for users to request that their data is deleted?"* (in-app *Settings → Cloud Account → Delete Account & Cloud Data* + `https://bgpakarshana.github.io/ALONE-MANAGEMENT/account-deletion.html`).

| Data Type in Play Console | Collected? | Shared? | Required or Optional? | Purpose(s) | Notes for Your Form |
|---|---|---|---|---|---|
| **Personal info → Email address** | **Yes** | No | **Optional** (User can choose whether to share) | Account management, App functionality | Collected only if user registers/signs in for optional Firebase Cloud Sync. |
| **Financial info → Other financial info** *(and/or User payment/credit records if prompted)* | **Yes** | No | **Optional** (User can choose whether to share) | App functionality | User-entered transactions, budgets, debt/EMI logs, and portfolio entries synced to Firestore **only** when optional Cloud Sync is enabled. Local-only users never send this off-device. |
| **Photos and videos → Photos** | **Yes** | No | **Optional** (User can choose whether to share) | App functionality | Receipt images uploaded to Firebase Storage **only** if user attaches a photo while signed in to Cloud Sync. |
| **App activity → App interactions** | **Yes** | No | **Collected automatically** (when online) | Analytics | Firebase Analytics (`firebase-analytics-compat.js`) logs basic session/interaction events. No financial amounts or notes are logged. |
| **Device or other IDs → Device or other IDs** | **Yes** | No | **Collected automatically** (when online) | Analytics | Firebase Analytics / Installation ID used for aggregate app analytics and stability metrics. |

> **Important:** Do **not** check "Data is shared with third-party advertisers" or "Sold". Google Firebase acts strictly as a service provider/processor for authentication, cloud sync, storage, and analytics.

---

## 4. Target Audience & Privacy Policy Checklist

- **Target Audience (Play Console → App content → Target audience and content):**
  - Select **18 and over (Adults only)**.
  - Confirm **No** for appealing to children.
- **Privacy Policy URL:** `https://bgpakarshana.github.io/ALONE-MANAGEMENT/privacy-policy.html`
  - Includes **18+ only** restriction (no "under 13" language).
  - Discloses **Firebase Analytics identifiers** (Firebase Installation ID / app-instance ID, device/app info, interaction events).
  - Discloses **Cloud backup retention & deletion** (kept while Cloud Sync account is active; instant in-app deletion or 7-day email deletion; up to 14-month Google Analytics retention).
  - Discloses **direct HTTPS network requests & IP exposure** to public market/currency APIs (`cdn.jsdelivr.net`, `api.coingecko.com`, `query1.finance.yahoo.com`, `api.metals.live`).

---

## 5. Closed Testing Plan (Personal Developer Accounts Created After Nov 13, 2023)

> ⚠️ **CRITICAL RULE:** **Internal testing does NOT satisfy Google Play's production unlock requirement.** You MUST run a **Closed testing** track with **at least 12 testers opted-in continuously for 14 consecutive days** before the "Apply for Production" button unlocks.

### Recommended Rollout Plan
1. **Create a Closed Testing Track:**
   - In Play Console → **Testing → Closed testing**, create a track (e.g., `Closed Alpha`) and upload your signed `.aab`.
   - Invite **14–16 testers** (recommended buffer above 12 in case someone opts out or uninstalls early) using a **Google Group** or email list.
2. **Send Onboarding Link & Instructions:**
   - Copy the **Join on Android** and **Join on the web** opt-in links from Play Console.
   - Ask each tester to:
     1. Accept the invite via the web opt-in link using the **exact Google account** logged into their Android phone's Play Store.
     2. Install the app from Google Play and **keep it installed for at least 14 continuous days** (do not opt out or uninstall during the 14-day window).
     3. Open the app every few days and test core flows.
3. **Tester Onboarding Checklist (Copy/Paste Message for Testers):**
   > **Alone Management Pro — Closed Test Guide (14-Day Test)**
   > 1. Open the opt-in link with your Play Store Gmail account and tap **"Become a tester"**.
   > 2. Install **Alone Management Pro** from Google Play (stay opted in for 14 full days).
   > 3. **What to test:**
   >    - Set up your 6-digit local PIN on first launch and test unlocking.
   >    - Add a couple of income/expense transactions, a wallet, a budget, and a debt/EMI record.
   >    - Go to **Settings → Data Management** and test **Export CSV**, **Backup JSON**, and **Analytics → Export PDF** (verify the Android Share/Save sheet opens cleanly).
   >    - Test **Restore Backup (JSON File)** by picking your exported `.json` backup.
   >    - *(Optional)* Test registering/signing into Cloud Sync, adding an entry, and checking sync.
   > 4. Report any crashes, UI overlap, or share/restore issues with your Android model & OS version.

---

## 6. Google Play Reviewer Test Credentials & App Access Instructions

In **Play Console → Policy → App content → App access**:
- Select **"All or some functionality in my app is restricted"** (because first launch requires creating/entering a 6-digit PIN and optional Cloud Sync requires login).
- **Before submitting for review**, create a dedicated demo account in **Firebase Console → Authentication → Users → Add user** (do **not** commit your live review password to Git):
  - **Recommended Demo Email:** `playreview@alonemanagement.app` *(or any dedicated Gmail/email you create in Firebase Auth)*
  - **Demo Password:** Set a strong password in Firebase Auth (e.g., `ReviewPass!2026` — store it only in Play Console, not in public Git!)
  - *(Optional)* Sign into that account once in the app and add 3–5 sample transactions, 1 savings goal, and 1 EMI record so the reviewer immediately sees populated cloud-synced charts.

- **Exact Text to Paste into Play Console → App Access Instructions:**
  > 1. **Local PIN Lock (Required on First Launch):** On first launch, the app asks the user to create a local 6-digit PIN (this encrypts local storage on-device; there is no hardcoded default PIN). Simply enter any 6 digits (for example `123456`) twice to unlock the app.
  > 2. **Offline Mode:** All core tracking, budgeting, CSV/JSON/PDF export, and local backup/restore features work immediately without an account.
  > 3. **Optional Cloud Sync Demo Credentials:** To test optional Firebase Cloud Sync and Account Deletion:
  >    - Go to **Settings → Cloud Account → Login / Register**
  >    - Email: `<YOUR_FIREBASE_DEMO_EMAIL>`
  >    - Password: `<YOUR_FIREBASE_DEMO_PASSWORD>`
  >    - *(Please do not delete this shared review account unless testing account deletion as a final step, or register a fresh test account via Sign Up.)*

---

## 7. One-Time GitHub & Keystore Setup

1. **Create Upload Keystore (once on your PC):**
   ```powershell
   keytool -genkey -v -keystore release.keystore -alias alone-mgt-key -keyalg RSA -keysize 2048 -validity 10000
   [Convert]::ToBase64String([IO.File]::ReadAllBytes("release.keystore")) | Set-Clipboard
   ```
   *(Never commit `*.keystore` to Git.)*
2. **Add GitHub Repository Secrets** (`Settings → Secrets and variables → Actions`):
   - `ANDROID_KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS` (`alone-mgt-key`), `KEY_PASSWORD`, `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON`
3. **Firebase Auth Authorized Domains:**
   - Ensure `localhost` and `bgpakarshana.github.io` remain in **Firebase Console → Authentication → Settings → Authorized domains**.
4. **Security Reminder:**
   - Ensure any previously shared GitHub Personal Access Tokens have been revoked/rotated in **GitHub → Settings → Developer settings → Personal access tokens**.

# Google Play Store & GitHub Auto-Update Guide — Alone Management Pro

## 1. What Was Configured Automatically

1. **Android Play Store Project (`android/`)**
   - `packageName` / `applicationId`: `com.alone.management.pro`
   - `compileSdkVersion = 35`, `targetSdkVersion = 35` (Android 15 — Google Play compliant), `minSdkVersion = 23`
   - Security hardening in `android/app/src/main/AndroidManifest.xml`:
     - `android:allowBackup="false"` (prevents cloud/adb backup of encrypted local financial storage)
     - `android:usesCleartextTraffic="false"` (HTTPS-only traffic)
     - Minimal permissions only (`INTERNET`, `ACCESS_NETWORK_STATE`)
   - Real app launcher icons copied from `icons/android/mipmap-*`
   - Release signing config in `android/app/build.gradle` reading keystore & passwords from environment variables (no secrets in git).

2. **Play Store Policy Compliance Inside the App**
   - **In-app Account & Cloud Data Deletion** (`Settings → Cloud Account → Delete Account & Cloud Data`): Permanently deletes all Firestore collections, Storage receipts, and the Firebase Auth user (with password re-authentication if required).
   - **Privacy Policy & Account Deletion Pages**:
     - `privacy-policy.html`
     - `account-deletion.html`
     - Linked directly inside **Settings → About**.

3. **GitHub Actions Auto-Build & Auto-Update**
   - `.github/workflows/android-playstore.yml`: Every push to `main` (or `v*` tag) runs `npm run check`, syncs Capacitor, builds the Android `.aab` (and `.apk`), and automatically uploads the signed `.aab` to Google Play Console once secrets are added.
   - `.github/workflows/deploy-pages.yml`: Every push to `main` automatically deploys the PWA + `privacy-policy.html` + `account-deletion.html` to GitHub Pages:
     - App / PWA: `https://bgpakarshana.github.io/ALONE-MANAGEMENT/`
     - Privacy Policy URL: `https://bgpakarshana.github.io/ALONE-MANAGEMENT/privacy-policy.html`
     - Account Deletion URL: `https://bgpakarshana.github.io/ALONE-MANAGEMENT/account-deletion.html`

---

## 2. One-Time Setup You Need to Do (GitHub + Play Console)

### Step A: Host Privacy Policy & Account Deletion Pages (Required by Play Store)
Your repository is currently **Private**. On GitHub Free, GitHub Pages only works on **Public** repositories (or GitHub Pro):
- **Option 1 (GitHub Pages):** Make a separate public repo for `privacy-policy.html` & `account-deletion.html` (or switch this repo to Public), then go to **Settings → Pages → Source: GitHub Actions**. Every push will auto-deploy `www/`.
- **Option 2 (Netlify / Cloudflare Pages — Free for Private Repos):** Download the `alone-management-web-www-*` artifact from Actions (or connect Netlify/Cloudflare directly to this repo with publish directory `www` and build command `npm run check && npm run prepare:www`). Update `privacyPolicyUrl` & `accountDeletionUrl` in `js/app.js` and `index.html` if you use a custom Netlify/Cloudflare URL.

### Step B: Create an Android Upload Keystore (run once on your PC)
```powershell
keytool -genkey -v -keystore release.keystore -alias alone-mgt-key -keyalg RSA -keysize 2048 -validity 10000
```
Convert it to base64 to paste into GitHub Secrets:
```powershell
[Convert]::ToBase64String([IO.File]::ReadAllBytes("release.keystore")) | Set-Clipboard
```
> Keep `release.keystore` backed up safely — **never commit it to GitHub** (`.gitignore` already ignores `*.keystore`).

### Step C: Add GitHub Repository Secrets
Go to **https://github.com/bgpakarshana/ALONE-MANAGEMENT/settings/secrets/actions** and add:
- `ANDROID_KEYSTORE_BASE64` — base64 string of `release.keystore`
- `KEYSTORE_PASSWORD` — your keystore password
- `KEY_ALIAS` — `alone-mgt-key`
- `KEY_PASSWORD` — your key password
- `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON` — JSON key of your Google Play Console Service Account (from Google Cloud IAM + Play Console → Setup → API access, granted Release Manager permission)

### Step D: First Upload to Google Play Console
Google Play requires the **very first** `.aab` for a new app to be uploaded manually in Play Console:
1. Download the signed `.aab` from **GitHub → Actions → latest run → Artifacts**.
2. Create your app in **Google Play Console** (`Alone Management Pro`), upload that first `.aab` to **Internal testing** (or Production), fill in:
   - **Privacy Policy URL**: `https://bgpakarshana.github.io/ALONE-MANAGEMENT/privacy-policy.html`
   - **App Access / Account Deletion URL**: `https://bgpakarshana.github.io/ALONE-MANAGEMENT/account-deletion.html`
   - **Store Graphics**: `icons/android/playstore-icon.png` (512×512) and `icons/android/feature-graphic.png` (1024×500)
   - **Data Safety**:
     - Financial info / User info (Email if user enables optional Cloud Sync; encrypted in transit via HTTPS; users can delete account & data in-app or via web request; not shared with third-party advertisers; not sold).
3. After the first `.aab` is registered in Play Console, **every future push to GitHub `main` automatically builds and publishes a new `.aab` to Play Console!**

---

## 3. Security Reminder
Revoke/regenerate the GitHub Personal Access Token (`ghp_...`) you shared in chat via **GitHub → Settings → Developer settings → Personal access tokens** once you finish setup.

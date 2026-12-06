# Security Setup Guide — Alone Management Pro

මෙම file එකේ Firebase App Check සහ API key restriction සෙට් කරන විදිහ step-by-step විස්තර කරලා තියෙනවා. මේවා code වලින් කරන දේවල් නෙවෙයි — Firebase Console / Google Cloud Console එකේ manually කරන settings.

## 1. Deploy කරන්න firestore.rules සහ storage.rules

```bash
npm install -g firebase-tools
firebase login
firebase use <your-project-id>
firebase deploy --only firestore:rules,storage:rules
```

Deploy කරපු පසු, Firebase Console → Firestore → Rules tab එකේ සහ Storage → Rules tab එකේ check කරලා rules update වෙලාද බලන්න.

## 2. Firebase App Check (reCAPTCHA v3) සක්‍රිය කරන්න

**ඇයි?** App Check කියන්නේ "මේ request එක ඇත්තටම මගේ app එකෙන් එද්දේ, වෙන කෙනෙක් script එකක් run කරලද" කියලා verify කරන layer එකක්. මේක නැතුව, ඕනම කෙන�කුට browser console එකෙන් ඔයාගේ Firebase project config copy කරලා, ඔයාගේ Firestore/Storage එකට direct request යවන්න පුළුවන් (rules හරි තිබුණත් quota/abuse risk එකක් තියෙනවා).

**Steps:**

1. Firebase Console → Project Settings → **App Check** tab එකට යන්න.
2. ඔයාගේ Web app එක select කරලා, Provider එක **reCAPTCHA v3** select කරන්න.
3. [Google reCAPTCHA Admin Console](https://www.google.com/recaptcha/admin) එකට ගිහින් reCAPTCHA v3 site key එකක් generate කරගන්න (domain එක ඔයාගේ app domain එකට match විය යුතුයි — e.g. `yourapp.netlify.app` හෝ custom domain එක).
4. ඒ site key එක Firebase App Check setup එකේ paste කරන්න.
5. Code එකේ, Firebase initialize කරන තැනට (`firebase-app-compat.js` load වුණාට පස්සේ) මේ script tag එක add කරන්න:

```html
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-app-check-compat.js"></script>
<script>
  const appCheck = firebase.appCheck();
  appCheck.activate(
    'YOUR_RECAPTCHA_V3_SITE_KEY',
    true // isTokenAutoRefreshEnabled
  );
</script>
```

6. Firebase Console → App Check tab එකේ, Firestore සහ Storage services දෙකටම **Enforce** mode එක on කරන්න (මුලින් "Monitor" mode එකේ dashboard එකේ traffic බලලා, enforce කරන්න කලින් legitimate traffic reject වෙන්නේ නැති බව confirm කරගන්න).

⚠️ **Important:** App Check enforce කරන්න කලින්, ඔයාගේ app එක production domain එකෙන් test කරලා App Check token එක හරියට generate වෙනවද බලන්න. Localhost වලදී debug token එකක් භාවිතා කරන්න ඕන (App Check console එකේ "Manage debug tokens" කියලා option එකක් තියෙනවා).

## 3. API Key එක domain එකට restrict කරන්න

**ඇයි?** Firebase web API key එක public (browser code එකේ තියෙනවා), ඒක secret නෙවෙයි. නමුත් restrict නොකළොත්, කවුරුහරි ඔයාගේ key එක copy කරලා වෙන site එකක use කරන්න පුළුවන් (quota abuse, billing risk).

**Steps:**

1. [Google Cloud Console](https://console.cloud.google.com/) → ඔයාගේ Firebase project select කරන්න.
2. **APIs & Services → Credentials** එකට යන්න.
3. ඔයාගේ Firebase web API key එක find කරලා, edit (pencil icon) click කරන්න.
4. **Application restrictions** → **HTTP referrers (web sites)** select කරන්න.
5. ඔයාගේ actual domains add කරන්න, e.g.:
   - `https://yourapp.netlify.app/*`
   - `https://yourdomain.com/*`
   - local testing එකට: `http://localhost:*` (production deploy කරපු පසු මේක remove කරන්න)
6. **API restrictions** → "Restrict key" select කරලා, ඔයාගේ app එක actual use කරන APIs විතරක් allow කරන්න (Identity Toolkit API, Token Service API, Cloud Firestore API, Firebase Storage API, Cloud Resource Manager API — ඔයාගේ app මොනවද use කරන්නේ කියලා Firebase docs එකේ check කරන්න).
7. **Save**.

⚠️ **Important:** Capacitor (Android/iOS) හෝ Electron (desktop) build එකකින් app එක run වෙනවා නම්, HTTP referrer restriction වැඩ කරන්නේ නෑ (ඒවා browser domain එකකින් run වෙන්නේ නෑ). ඒ platforms වලට:
   - Android: SHA-1 certificate fingerprint restriction use කරන්න.
   - iOS: Bundle ID restriction use කරන්න.
   - Electron: domain/referrer restriction effective නෑ — ඒකනිසා Electron build එකට App Check (Custom provider / Play Integrity නෙවෙයි web reCAPTCHA) සහ strict Firestore/Storage rules එකම ප්‍රධාන protection layer එක වෙනවා.

## 4. Password Policy (Firebase Auth)

**ඇයි?** App එකේ client-side එකේ දැන් password strength check එකක් තියෙනවා (අකුරු 8+, letter + number). ඒත් client-side validation එක bypass කරන්න පුළුවන් (කෙනෙක් direct API call එකක් කරොත්). ඒ නිසා server-side (Firebase Console) එකේත් enforce කරන්න ඕන.

**Steps:**

1. Firebase Console → **Authentication → Settings → Password Policy** tab එකට යන්න.
2. **Enable password policy** on කරන්න.
3. Require:
   - Minimum length: **8** (හෝ වැඩි)
   - Require uppercase character
   - Require lowercase character
   - Require numeric character
   - Require non-alphanumeric character (optional, but recommended)
4. Enforcement mode: production app එකකට **Enforce** (not just "Require on sign-up") select කරන්න.
5. **Save**.

මේක save කරපු ගමන් Firebase itself client-side check එක bypass කරලා weak password එකක් දාන්න try කරොත් reject කරනවා.

## 5. Android / iOS native hardening (Capacitor)

`capacitor.config.json` already has `allowMixedContent: false`, `webContentsDebuggingEnabled: false`, and (iOS) `limitsNavigationsToAppBoundDomains: true`. ඒත් Android `allowBackup` සහ `usesCleartextTraffic` setting දෙක Capacitor config file එකෙන් control කරන්න බෑ — ඒවා `android/app/src/main/AndroidManifest.xml` file එකේ තියෙනවා, ඒ file එක ගොඩනැගෙන්නේ `npm run cap:android` (`npx cap add android`) run කරපු පසුයි.

**`npx cap add android` run කරලා පස්සේ**, `android/app/src/main/AndroidManifest.xml` එකේ `<application ...>` tag එකට මේ attributes දෙක add කරන්න (default true නිසා explicit false කරන්න ඕන):

```xml
<application
    android:allowBackup="false"
    android:usesCleartextTraffic="false"
    ... >
```

- `android:allowBackup="false"` — නැත්නම් Android/Google auto-backup එකෙන් ඔයාගේ encrypted local data (`aloneMgtProV6` / `aloneMgtProSecurity` WebView storage) වෙනත් device එකකට/cloud එකකට backup විය හැක (encrypted වුණත්, unnecessary exposure එකක්).
- `android:usesCleartextTraffic="false"` — http:// (non-TLS) traffic කිසිවක් app එකෙන් යවන්නේ නැති බව enforce කරනවා.

iOS සඳහා, `ios/App/App/Info.plist` එකේ App Transport Security (ATS) settings default secure (HTTPS-only) විදිහටම තියෙන්න ඕන — `NSAllowsArbitraryLoads` key එකක් manual add කරලා නැත්නම් මේක already OK.

## 6. Checklist

- [ ] `firestore.rules` සහ `storage.rules` deploy කළා
- [ ] App Check reCAPTCHA v3 setup කරලා, monitor mode එකේ traffic check කළා
- [ ] App Check enforce mode on කළා (Firestore + Storage)
- [ ] API key domain/platform restrictions දැම්මා
- [ ] Debug token එකක් generate කරගත්තා local development එකට

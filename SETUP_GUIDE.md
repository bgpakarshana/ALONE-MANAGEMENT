# ⚡ Alone Management — Complete Setup Guide

## 🔴 TL;DR (Fastest Way)
> Open the app **once** while connected to internet → done, works offline forever.

---

## Method 1: PWA (Recommended)

The **Service Worker** automatically caches *everything* during installation:
- Vue.js 3, Chart.js 4, jsPDF, html2canvas
- Tailwind CSS, Font Awesome 6, Outfit font
- All app files

### Steps
1. Host files on any server (or open locally)
2. Open in Chrome / Edge / Safari
3. **Wait for the blue banner** → "Setting up offline mode…"
4. Banner turns green → **"App is now 100% offline ready!"**
5. Done! Works forever without internet.

> ✅ Android (Chrome) · iOS (Safari) · Windows · macOS · Linux

---

## Method 2: Single-File Bundle (Zero Dependencies)

Creates one HTML file with **everything embedded** — no server, no internet, ever.

### Requirements
- Python 3.6+ (pre-installed on Mac/Linux; download from python.org for Windows)
- Internet connection (one time only, ~5MB download)

### Steps
```bash
cd AloneManagement-Secured
python3 bundle_offline.py
```

Output: **`AloneManagement_OFFLINE.html`** (~4–6 MB)

> The single file is opened from `file://`, where Firebase login and service workers do not work —
> local data + PIN work fully. For cloud sync use the PWA, the desktop app, or the mobile app.

```
✅ Open in browser   → double-click the HTML file
✅ Copy to phone     → send via AirDrop/WhatsApp, open in Chrome
✅ USB drive         → works on any computer
```

---

## Platform Builds

### 📱 Android APK
```bash
npm install
npm run cap:android        # check → copies only needed files into www/ → cap add + sync
npm run cap:open-android
# Build → Generate Signed Bundle in Android Studio
# After `cap add android`, set android:allowBackup="false" on <application> in
# android/app/src/main/AndroidManifest.xml (stops cloud/adb backups of app data).
```

### 📱 iOS App
```bash
npm install
npm run cap:ios
npm run cap:open-ios
# Product → Archive in Xcode
# capacitor.config.json sets limitsNavigationsToAppBoundDomains=true → add WKAppBoundDomains
# to ios/App/App/Info.plist (your hosting domain / firebaseapp.com / googleapis.com) or set it to false.
```

### 🖥️ Windows .exe
```bash
npm install
npm run build:win      # Output: dist/Alone Management Pro Setup 6.0.0.exe (+ portable)
```

### 🍎 macOS .dmg
```bash
npm install
npm run build:mac      # Output: dist/Alone Management Pro-6.0.0.dmg  (build on a Mac)
```

### 🐧 Linux AppImage / deb / rpm
```bash
npm install
npm run build:linux    # Output: dist/*.AppImage, *.deb, *.rpm
```

> Every build first runs `npm run check` (cross-file integrity check). Fix anything it reports before building.
> `npm run dist` builds for the OS you are on.

---

## Platform Icons

Pre-generated icons are in the `icons/` folder:

| Platform | Folder | Files |
|----------|--------|-------|
| Android  | `icons/android/` | mipmap-* folders, Play Store 512px |
| iOS      | `icons/ios/` | All @1x @2x @3x sizes (App Store 1024px) |
| Windows  | `icons/windows/` | `app.ico` + individual PNGs |
| Linux    | `icons/linux/` | hicolor theme structure |
| macOS    | `icons/macos/` | AppIcon.iconset (all sizes) |

---

## PIN
There is **no default PIN**. On first launch the app forces you to create a PIN (6+ digits).
Forgot PIN = local data cannot be recovered by design — restore from a JSON backup or sign in to cloud sync.

## Data Backup
Settings → Backup JSON → save the file
To restore: Settings → Restore Backup → select the JSON file

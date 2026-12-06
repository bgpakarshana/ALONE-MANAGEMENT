#!/usr/bin/env node
// Copies ONLY the files the web app needs into ./www for Capacitor (webDir).
// Without this, `webDir: "."` would bundle everything in the project folder
// (node_modules, *.md, firestore.rules, bundle_offline.py …) into the APK/IPA.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'www');
const FILES = ['index.html', 'manifest.json', 'sw.js', 'icon.jpg', 'privacy-policy.html', 'account-deletion.html'];
const DIRS = ['js', 'icons/android', 'icons/ios', 'icons/windows', 'icons/linux'];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const f of FILES) {
  const src = path.join(root, f);
  if (!fs.existsSync(src)) { console.error('Missing required file: ' + f); process.exit(1); }
  fs.copyFileSync(src, path.join(out, f));
}
for (const d of DIRS) {
  const src = path.join(root, d);
  if (!fs.existsSync(src)) { console.error('Missing required folder: ' + d); process.exit(1); }
  fs.cpSync(src, path.join(out, d), { recursive: true });
}
console.log('www/ ready (' + FILES.length + ' files + ' + DIRS.length + ' folders)');

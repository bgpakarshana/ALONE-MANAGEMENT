#!/usr/bin/env node
// Cross-file integrity check: fails (exit 1) when the pieces of the project
// stop fitting together. Run with:  npm run check   (also runs before builds)
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const exists = f => fs.existsSync(path.join(root, f));
let errors = 0;
const fail = m => { errors++; console.error('  ✗ ' + m); };
const ok = m => console.log('  ✓ ' + m);

const rawHtml = read('index.html');
const html = rawHtml.replace(/<!--[\s\S]*?-->/g, '');   // ignore commented-out tags
const sw = read('sw.js');
const electron = read('electron-main.js');
const pkg = JSON.parse(read('package.json'));
const cap = JSON.parse(read('capacitor.config.json'));
const manifest = JSON.parse(read('manifest.json'));

console.log('index.html');
// 1. local resources referenced exist
const localRefs = [...html.matchAll(/(?<![:@\w-])(?:src|href)="(?!https?:|data:|#|\{)([^"]+)"/g)].map(m => m[1].replace(/^\.\//, ''))
  .filter(r => !/^\s*$/.test(r));
const missing = localRefs.filter(r => !exists(r.split('?')[0]));
missing.length ? missing.forEach(r => fail('missing local file referenced: ' + r)) : ok(localRefs.length + ' local references resolve');
// 2. manifest linked
/<link rel="manifest" href="\.\/manifest\.json">/.test(html) ? ok('manifest.json is linked') : fail('<link rel="manifest" href="./manifest.json"> missing');
// 3. no inline scripts / handlers, CSP strict
const inline = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].filter(m => m[1].trim());
inline.length ? fail(inline.length + ' inline <script> block(s) found (CSP forbids them)') : ok('no inline scripts');
/\son(click|error|load|change|input|submit)\s*=/i.test(html) ? fail('inline on*= event handler found') : ok('no inline event handlers');
const csp = (html.match(/http-equiv="Content-Security-Policy"\s+content="([^"]+)"/) || [])[1] || '';
const scriptSrc = (csp.match(/script-src([^;]+)/) || [])[1] || '';
!csp ? fail('CSP meta missing') : /'unsafe-inline'/.test(scriptSrc) ? fail("script-src contains 'unsafe-inline'") : ok("CSP present, script-src has no 'unsafe-inline'");
// 4. every external script/style host is permitted by CSP
for (const m of html.matchAll(/<(?:script|link)[^>]+(?:src|href)="(https:\/\/[^"]+)"/g)) {
  const host = new URL(m[1]).origin;
  const tag = m[0].startsWith('<script') ? scriptSrc : ((csp.match(/style-src([^;]+)/) || [])[1] || '');
  const fontOk = host === 'https://fonts.googleapis.com';
  (tag.includes(host) || fontOk) ? 0 : fail('CSP does not allow ' + host);
}
ok('external hosts checked against CSP');

console.log('JavaScript files');
for (const f of fs.readdirSync(path.join(root, 'js')).filter(f => f.endsWith('.js'))) {
  try { new vm.Script(read('js/' + f), { filename: f }); ok('js/' + f + ' parses'); } catch (e) { fail('js/' + f + ': ' + e.message); }
}
for (const f of ['sw.js', 'electron-main.js', 'scripts/prepare-www.js']) {
  try { new vm.Script(read(f).replace(/^#!.*/, ''), { filename: f }); ok(f + ' parses'); } catch (e) { fail(f + ': ' + e.message); }
}

console.log('Service worker');
const swFiles = [...sw.matchAll(/'\.\/([^']+)'/g)].map(m => m[1]).filter(f => /\.[a-z0-9]+$/i.test(f));
const swMissing = swFiles.filter(f => !exists(f));
swMissing.length ? swMissing.forEach(f => fail('sw.js caches missing file: ' + f)) : ok(swFiles.length + ' precached files exist');
for (const m of html.matchAll(/(?:src|href)="(https:\/\/(?:unpkg\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|www\.gstatic\.com)[^"]+)"/g))
  sw.includes(m[1]) ? 0 : fail('sw.js LIB_FILES lacks pinned URL from index.html: ' + m[1]);
ok('sw.js library URLs match index.html pins');
for (const f of ['js/app.js', 'js/firebase-init.js', 'js/ui-select.js', 'js/ui-dialogs.js'])
  sw.includes("'./" + f + "'") ? 0 : fail('sw.js does not precache ' + f);
html.includes("register('./sw.js')") || read('js/app.js').includes("register('./sw.js')") ? ok('sw.js is registered by the app') : fail('no serviceWorker.register');

console.log('Manifest / icons');
const iconMissing = manifest.icons.map(i => i.src.replace(/^\.\//, '')).filter(f => !exists(f));
iconMissing.length ? iconMissing.forEach(f => fail('manifest icon missing: ' + f)) : ok(manifest.icons.length + ' manifest icons exist');

console.log('Desktop (Electron / electron-builder)');
const shipped = new Set(pkg.build.files);
for (const f of ['index.html', 'manifest.json', 'sw.js', 'icon.jpg', 'electron-main.js'])
  shipped.has(f) ? 0 : fail('package.json build.files lacks ' + f);
['js/**/*', 'icons/**/*'].forEach(g => shipped.has(g) ? 0 : fail('package.json build.files lacks ' + g));
ok('build.files covers everything the app serves');
const allowFiles = (electron.match(/ALLOWED_FILES = new Set\(\[([^\]]+)\]/) || [])[1] || '';
for (const f of ['index.html', 'manifest.json', 'sw.js', 'icon.jpg']) allowFiles.includes("'" + f + "'") ? 0 : fail('electron-main.js does not serve ' + f);
const pk = [pkg.build.win.icon, pkg.build.linux.icon, pkg.build.mac.icon, pkg.build.nsis.installerIcon];
pk.forEach(f => exists(f) ? 0 : fail('build icon missing: ' + f));
ok('electron server allow-list + build icons verified');

console.log('Mobile (Capacitor)');
cap.webDir === 'www' ? ok('webDir is "www" (not the whole project folder)') : fail('capacitor webDir must be "www"');
exists('scripts/prepare-www.js') ? ok('prepare-www.js present') : fail('scripts/prepare-www.js missing');

console.log('Hosting headers');
if (exists('_headers')) {
  const hv = (read('_headers').match(/Content-Security-Policy:\s*(.+)/) || [])[1] || '';
  const norm = x => x.replace(/\s+/g, ' ').replace(/\s*frame-ancestors[^;]*;?/, '').trim().replace(/;$/, '');
  norm(hv) === norm(csp) ? ok('_headers CSP equals the <meta> CSP') : fail('_headers CSP differs from index.html <meta> CSP');
}

console.log('Firebase rules');
const fr = read('firestore.rules');
const subcols = (read('js/app.js').match(/SUBCOLS = \[([\s\S]*?)\];/) || [])[1] || '';
for (const k of [...subcols.matchAll(/key:\s*'(\w+)'/g)].map(m => m[1]))
  fr.includes("'" + k + "'") ? 0 : fail('firestore.rules does not allow collection: ' + k);
ok('every synced collection is allowed by firestore.rules');
read('storage.rules').includes('receipts/{uid}') && read('js/app.js').includes('receipts/${this.firebaseUser.uid}/')
  ? ok('storage path receipts/{uid}/… matches app + rules') : fail('storage path mismatch between app and storage.rules');

console.log(errors ? `\n${errors} problem(s) found` : '\nAll integrity checks passed');
process.exit(errors ? 1 : 0);

# Dependencies, SRI & Content-Security-Policy

## 1. Current state

- **Single source of truth:** the `<meta http-equiv="Content-Security-Policy">` tag in `index.html`.
  - `electron-main.js` reads that tag at start-up and sends it as a real HTTP header.
  - `_headers` (Netlify / Cloudflare Pages) carries the same value plus `frame-ancestors`.
  - `npm run check` fails if `_headers` and the meta tag drift apart.
- **No `'unsafe-inline'` in `script-src`.** All application code lives in `js/app.js`, `js/firebase-init.js`,
  `js/ui-select.js`, `js/ui-dialogs.js`. An injected inline `<script>` or `onclick=` is blocked by the browser.
- **Tailwind is no longer loaded from a CDN.** `index.html` carries a compiled `<style id="tw-static">`
  block, so there is no runtime JIT compiler and no Tailwind host in the CSP.
- **`'unsafe-eval'` is still present.** Vue compiles the templates that live in `index.html` in the browser
  (`new Function`). To remove it you must pre-compile the templates (see § 2).
- All CDN libraries are pinned to exact versions (Vue 3.4.21, Chart.js 4.4.1, jsPDF 2.5.1, html2canvas 1.4.1,
  Font Awesome 6.4.0, Firebase 9.23.0) and carry `crossorigin="anonymous"`.
- `sw.js` only ever caches an allow-list of library hosts and the app's own files (never Firebase / API traffic).

## 2. Removing `'unsafe-eval'` (optional, needs Node + network)

1. `npm i -D @vue/compiler-sfc vue@3.4.21`
2. Move the `<div id="app">…</div>` markup into a `template:` string, pre-compile it to a render function
   (`@vue/compiler-dom`, `compile(html, { mode: 'function' })`) at build time, and load
   `vue.runtime.global.prod.js` instead of `vue.global.prod.js`.
3. Drop `'unsafe-eval'` from `script-src` in `index.html`, re-run `npm run check`, regenerate `_headers`.

## 3. Adding real SRI hashes (run on a machine with internet)

```bash
curl -s https://unpkg.com/vue@3.4.21/dist/vue.global.prod.js | openssl dgst -sha384 -binary | openssl base64 -A
# then: integrity="sha384-<output>" on the matching <script>, and repeat for every CDN tag
```
Regenerate the hash whenever you bump a version. A wrong hash blocks the file (fails closed).
The Firebase SDK files from `www.gstatic.com` can be hashed the same way.

## 4. Hosting headers

- **Netlify / Cloudflare Pages:** `_headers` is already in the project root — just deploy.
- **GitHub Pages:** cannot set headers; only the `<meta>` CSP applies (no `frame-ancestors`). Put Cloudflare in front if you need real headers.
- **Electron:** `electron-main.js` serves the app from `http://localhost:47821` with the same headers.
- **Capacitor:** the `<meta>` CSP applies inside the WebView.

## 5. Service worker rules (`sw.js` v9)

- App shell (`js/`, `icons/`, manifest): cache-first. `index.html`: network-first (updates land immediately).
- Third-party: only `unpkg.com`, `cdn.jsdelivr.net`, `cdnjs.cloudflare.com/ajax/libs/`, `www.gstatic.com/firebasejs/`,
  `fonts.googleapis.com`, `fonts.gstatic.com` — network-first with offline fallback.
- Everything else (Firestore, Auth, Storage, price APIs, Analytics) bypasses the worker, so no private data is written to Cache Storage.
- Bump `V` in `sw.js` whenever you change a pinned library URL or add an app file.

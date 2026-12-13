// ============================================================
// ALONE MANAGEMENT - Service Worker v9 (integration + security fixes)
//
// v8 → v9:
//  * Third-party handling is now an ALLOW-LIST of library/font hosts.
//    v8 intercepted EVERY cross-origin GET (Firestore, Auth, price APIs…)
//    and wrote the responses into Cache Storage in plaintext — that undid
//    the PIN-based encryption and could break Firestore streaming. Anything
//    not on the allow-list now bypasses the worker completely.
//  * Same-origin navigations (index.html) are network-first, so a security
//    fix reaches users immediately instead of waiting for a cache bump.
//  * New js/*.js files (extracted from index.html) are pre-cached.
//  * Firebase SDK + Tajawal font added to the offline library list;
//    Tailwind CDN removed (the app ships a compiled <style id="tw-static">).
//  * Install now really waits for every cache.put(); push payload parsing
//    can no longer throw.
// ============================================================
const V = 'alone-v11-cap8-playstore';
const APP  = V + '-app';
const LIBS = V + '-libs';

const APP_FILES = [
    './',
    './index.html',
    './icon.jpg',
    './manifest.json',
    './privacy-policy.html',
    './account-deletion.html',

    // ── Application scripts (extracted from index.html) ──────
    './js/app.js',
    './js/firebase-init.js',
    './js/ui-select.js',
    './js/ui-dialogs.js',

    // ── Android / PWA icons (used by manifest.json) ──────────
    './icons/android/mipmap-mdpi/ic_launcher.png',
    './icons/android/mipmap-hdpi/ic_launcher.png',
    './icons/android/mipmap-xhdpi/ic_launcher.png',
    './icons/android/mipmap-xxhdpi/ic_launcher.png',
    './icons/android/mipmap-xxxhdpi/ic_launcher.png',
    './icons/android/mipmap-xxxhdpi/ic_launcher_round.png',
    './icons/android/playstore-icon.png',

    // ── iOS / Safari (apple-touch-icon) ──────────────────────
    './icons/ios/Icon-60@3x.png',
    './icons/ios/Icon-83.5@2x.png',
    './icons/ios/Icon-76@2x.png',
    './icons/ios/Icon-60@2x.png',

    // ── Windows (ICO favicon + tile) ─────────────────────────
    './icons/windows/app.ico',
    './icons/windows/icon_256.png',

    // ── Linux / macOS / Generic browser favicon ───────────────
    './icons/linux/hicolor/16x16/apps/alone-management.png',
    './icons/linux/hicolor/32x32/apps/alone-management.png',
    './icons/linux/hicolor/48x48/apps/alone-management.png',
    './icons/linux/hicolor/64x64/apps/alone-management.png',
    './icons/linux/hicolor/128x128/apps/alone-management.png',
    './icons/linux/hicolor/256x256/apps/alone-management.png',
    './icons/linux/hicolor/512x512/apps/alone-management.png',
];

// Exact pinned versions used by index.html <head>. Offline fallback only —
// at runtime these are fetched network-first (see fetch handler).
const LIB_FILES = [
    'https://unpkg.com/vue@3.4.21/dist/vue.global.prod.js',
    'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
    'https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js',
    'https://www.gstatic.com/firebasejs/9.23.0/firebase-auth-compat.js',
    'https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore-compat.js',
    'https://www.gstatic.com/firebasejs/9.23.0/firebase-analytics-compat.js',
    'https://www.gstatic.com/firebasejs/9.23.0/firebase-storage-compat.js',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-solid-900.woff2',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-regular-400.woff2',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/webfonts/fa-brands-400.woff2',
    'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap',
    'https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800&display=swap',
];

// Only these cross-origin GETs are ever cached. Everything else (Firebase
// Auth/Firestore/Storage, price APIs, Google Analytics …) is NOT touched.
function isCacheableLibrary(url) {
    let u;
    try { u = new URL(url); } catch (_) { return false; }
    if (u.protocol !== 'https:') return false;
    switch (u.hostname) {
        case 'unpkg.com':
        case 'cdn.jsdelivr.net':
        case 'fonts.googleapis.com':
        case 'fonts.gstatic.com':
            return true;
        case 'cdnjs.cloudflare.com':
            return u.pathname.startsWith('/ajax/libs/');
        case 'www.gstatic.com':
            return u.pathname.startsWith('/firebasejs/');
        default:
            return false;
    }
}

// ── Install: pre-cache app shell + libraries ─────────────────
function precache(cacheName, urls, init) {
    return caches.open(cacheName).then(cache =>
        Promise.allSettled(urls.map(url =>
            fetch(url, init).then(r => (r.ok ? cache.put(url, r) : undefined))
        ))
    );
}
self.addEventListener('install', e => {
    e.waitUntil(
        Promise.all([
            precache(APP, APP_FILES),
            precache(LIBS, LIB_FILES, { mode: 'cors' }),
        ]).then(() => self.skipWaiting())
    );
});

// ── Activate: clean old caches ───────────────────────────────
self.addEventListener('activate', e => {
    e.waitUntil(
        caches.keys()
            .then(keys => Promise.all(keys.filter(k => k !== APP && k !== LIBS).map(k => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

// ── Fetch ────────────────────────────────────────────────────
self.addEventListener('fetch', e => {
    const req = e.request;
    if (req.method !== 'GET') return;

    const url = new URL(req.url);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return;   // chrome-extension:, data:, …

    // 1) Allow-listed third-party libraries/fonts: network-first, cache = offline fallback.
    if (url.origin !== self.location.origin) {
        if (!isCacheableLibrary(req.url)) return;                        // not ours to touch
        e.respondWith(
            fetch(req).then(res => {
                if (res && res.status === 200 && res.type !== 'opaque') {
                    const clone = res.clone();
                    caches.open(LIBS).then(c => c.put(req, clone));
                }
                return res;
            }).catch(() => caches.match(req).then(hit => hit || new Response('', { status: 503 })))
        );
        return;
    }

    // 2) Same-origin page loads: network-first so updates/security fixes land at once.
    if (req.mode === 'navigate') {
        e.respondWith(
            fetch(req).then(res => {
                if (res && res.status === 200) {
                    const clone = res.clone();
                    caches.open(APP).then(c => c.put('./index.html', clone));
                }
                return res;
            }).catch(() => caches.match('./index.html').then(hit => hit || new Response('Offline', { status: 503 })))
        );
        return;
    }

    // 3) Other same-origin files (js/, icons/, manifest): cache-first, fill on miss.
    e.respondWith(
        caches.match(req).then(hit => {
            if (hit) return hit;
            return fetch(req).then(res => {
                if (res && res.status === 200 && res.type === 'basic') {
                    const clone = res.clone();
                    caches.open(APP).then(c => c.put(req, clone));
                }
                return res;
            }).catch(() => {
                if (req.destination === 'image')
                    return caches.match('./icons/android/mipmap-xxxhdpi/ic_launcher.png');
                return new Response('', { status: 503 });
            });
        })
    );
});

self.addEventListener('message', e => {
    const d = e.data || {};
    if (d.type === 'CHECK_OFFLINE') {
        caches.has(LIBS).then(has => {
            if (e.source) e.source.postMessage({ type: 'OFFLINE_STATUS', ready: has });
        });
    }
    if (d.type === 'SKIP_WAITING') self.skipWaiting();

    if (d.type === 'LOCAL_NOTIFY') {
        const { title, body, tag, icon } = d;
        self.registration.showNotification(title || 'Alone Management', {
            body: body || '',
            icon: icon || './icons/android/mipmap-xxxhdpi/ic_launcher.png',
            badge: './icons/android/mipmap-xxhdpi/ic_launcher.png',
            tag: tag || 'alone-local',
            renotify: true,
            vibrate: [200, 100, 200]
        });
    }
});

self.addEventListener('push', e => {
    let data = {};
    try { data = e.data ? e.data.json() : {}; } catch (_) { data = {}; }
    e.waitUntil(
        self.registration.showNotification(String(data.title || 'Alone Management'), {
            body: String(data.body || ''),
            icon: './icons/android/mipmap-xxxhdpi/ic_launcher.png',
            badge: './icons/android/mipmap-xxhdpi/ic_launcher.png',
            tag: String(data.tag || 'alone-push')
        })
    );
});

self.addEventListener('notificationclick', e => {
    e.notification.close();
    e.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
            for (const c of list) {
                if (c.url.startsWith(self.location.origin) && 'focus' in c) return c.focus();
            }
            if (clients.openWindow) return clients.openWindow('./');
        })
    );
});

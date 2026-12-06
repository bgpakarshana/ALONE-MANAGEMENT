// ============================================================
// ALONE MANAGEMENT PRO - Electron Main Process (Windows / Linux / macOS)
//
// Why a loopback server instead of loadFile()?
//   * Firebase Auth refuses to run on file:// origins, and service workers
//     (offline cache) are not available there either. Serving the packaged
//     files from http://localhost:<fixed port> fixes both.
//   * The port is FIXED on purpose: localStorage / IndexedDB are per-origin
//     (scheme+host+port), so a random port would make the user's encrypted
//     data "disappear" on every launch. A single-instance lock guarantees
//     the port is ours; if something else holds it we fail loudly instead
//     of silently switching origin.  Override with ALONE_PORT=<n> if needed
//     (but keep it the same every time).
//
// Security hardening:
//  - sandbox + contextIsolation, no node integration, no <webview>
//  - server binds to 127.0.0.1 only, GET/HEAD only, strict allow-list of
//    files (nothing else in the install folder is ever reachable),
//    path-traversal safe
//  - CSP is read from the <meta> tag in index.html (single source of truth)
//    and sent as a real HTTP header, plus nosniff / frame-deny / no-referrer
//  - navigation locked to our own origin; window.open only allows the
//    Firebase/Google sign-in popup (sandboxed child window) — every other
//    https link goes to the user's real browser, everything else is dropped
//  - all permission requests/checks denied
// ============================================================

const { app, BrowserWindow, shell, Menu, session, dialog } = require('electron');
const path = require('path');
const fs = require('fs');
const http = require('http');
const { URL } = require('url');

const HOST = '127.0.0.1';
const PORT = parseInt(process.env.ALONE_PORT, 10) || 47821;
const ORIGIN = `http://localhost:${PORT}`;
const ROOT = __dirname;

// Exactly what ships in the app (mirrors package.json "build.files").
const ALLOWED_FILES = new Set(['index.html', 'manifest.json', 'sw.js', 'icon.jpg', 'privacy-policy.html', 'account-deletion.html']);
const ALLOWED_DIRS = ['js/', 'icons/'];
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
};

// Hosts allowed to open as an in-app popup (Firebase / Google sign-in).
const AUTH_POPUP_HOSTS = [/^accounts\.google\.com$/, /^apis\.google\.com$/, /\.firebaseapp\.com$/];

let mainWindow = null;
let server = null;
let CSP = '';

function loadCsp() {
  // Single source of truth: the <meta http-equiv="Content-Security-Policy"> in index.html
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const m = html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i);
  if (!m) throw new Error('CSP <meta> tag not found in index.html');
  return m[1].replace(/\s+/g, ' ').trim();
}

function isHttpsUrl(target) {
  try { return new URL(target).protocol === 'https:'; } catch (_) { return false; }
}
function isAuthPopupUrl(target) {
  try {
    const u = new URL(target);
    return u.protocol === 'https:' && AUTH_POPUP_HOSTS.some(rx => rx.test(u.hostname));
  } catch (_) { return false; }
}

function resolveRequestPath(reqUrl) {
  let pathname;
  try { pathname = decodeURIComponent(new URL(reqUrl, ORIGIN).pathname); } catch (_) { return null; }
  if (pathname.includes('\0') || pathname.includes('\\')) return null;
  let rel = pathname.replace(/^\/+/, '');
  if (rel === '') rel = 'index.html';
  const normalized = path.posix.normalize(rel);
  if (normalized.startsWith('..') || path.posix.isAbsolute(normalized)) return null;
  const ok = ALLOWED_FILES.has(normalized) || ALLOWED_DIRS.some(d => normalized.startsWith(d));
  if (!ok) return null;
  const abs = path.join(ROOT, normalized);
  if (!abs.startsWith(ROOT + path.sep)) return null;
  return abs;
}

function startServer() {
  return new Promise((resolve, reject) => {
    server = http.createServer((req, res) => {
      const baseHeaders = {
        'Content-Security-Policy': CSP,
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'no-referrer',
        // allow-popups: the Firebase Google sign-in popup must keep its opener
        'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
        'Cross-Origin-Resource-Policy': 'same-origin',
        'Cache-Control': 'no-cache',
      };
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.writeHead(405, { ...baseHeaders, Allow: 'GET, HEAD' });
        return res.end();
      }
      const file = resolveRequestPath(req.url);
      if (!file) { res.writeHead(404, baseHeaders); return res.end('Not found'); }
      fs.readFile(file, (err, data) => {
        if (err) { res.writeHead(404, baseHeaders); return res.end('Not found'); }
        const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
        res.writeHead(200, { ...baseHeaders, 'Content-Type': type, 'Content-Length': data.length });
        res.end(req.method === 'HEAD' ? undefined : data);
      });
    });
    server.once('error', reject);
    server.listen(PORT, HOST, () => resolve());
  });
}

function createWindow() {
  const icon = path.join(ROOT, 'icons', 'linux', 'hicolor', '512x512', 'apps', 'alone-management.png');

  mainWindow = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 390,
    minHeight: 700,
    icon,
    title: 'Alone Management Pro',
    backgroundColor: '#0b0e14',
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true,
      webviewTag: false,
      allowRunningInsecureContent: false,
      experimentalFeatures: false,
    },
  });

  mainWindow.loadURL(ORIGIN + '/index.html');

  const wc = mainWindow.webContents;

  // Never let the window leave our own origin (blocks phishing look-alike navigation).
  const lockNavigation = (event, targetUrl) => {
    let ok = false;
    try { ok = new URL(targetUrl).origin === ORIGIN; } catch (_) {}
    if (!ok) event.preventDefault();
  };
  wc.on('will-navigate', lockNavigation);
  wc.on('will-redirect', lockNavigation);

  Menu.setApplicationMenu(null);
  mainWindow.on('closed', () => { mainWindow = null; });
}

app.on('web-contents-created', (_event, contents) => {
  contents.on('will-attach-webview', (event) => event.preventDefault());

  contents.setWindowOpenHandler(({ url: targetUrl }) => {
    // Firebase / Google sign-in popup → small sandboxed child window
    if (isAuthPopupUrl(targetUrl)) {
      return {
        action: 'allow',
        overrideBrowserWindowOptions: {
          width: 520, height: 680, autoHideMenuBar: true, parent: mainWindow || undefined,
          webPreferences: { nodeIntegration: false, contextIsolation: true, sandbox: true, webSecurity: true },
        },
      };
    }
    // Any other https link → the user's real browser; everything else is dropped.
    if (isHttpsUrl(targetUrl)) shell.openExternal(targetUrl);
    return { action: 'deny' };
  });
});

// One instance only — we own a fixed port and a single local database.
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  app.whenReady().then(async () => {
    // Deny every permission request AND permission check (camera, mic, geolocation, …).
    // (WebAuthn / biometric unlock is not a Chromium "permission", so it is unaffected.)
    session.defaultSession.setPermissionRequestHandler((_wc, _permission, callback) => callback(false));
    session.defaultSession.setPermissionCheckHandler(() => false);

    try {
      CSP = loadCsp();
      await startServer();
    } catch (err) {
      const inUse = err && err.code === 'EADDRINUSE';
      dialog.showErrorBox(
        'Alone Management Pro',
        inUse
          ? `Port ${PORT} is already used by another program.\nClose it and start the app again (or set the ALONE_PORT environment variable — keep the same value every time so your saved data stays visible).`
          : `Could not start the app: ${err && err.message}`
      );
      return app.quit();
    }

    createWindow();
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
  app.on('will-quit', () => { if (server) server.close(); });
}

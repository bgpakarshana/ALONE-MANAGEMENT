#!/usr/bin/env node
// Copies ONLY the files the web app needs into ./www for Capacitor (webDir)
// and static web hosting, then minifies HTML/CSS/JS and strips comments.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { minify: minifyJS } = require('terser');
const { minify: minifyHTML } = require('html-minifier-terser');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'www');
const FILES = ['index.html', 'manifest.json', 'sw.js', 'icon.jpg', 'privacy-policy.html', 'account-deletion.html'];
const DIRS = ['js', 'icons/android', 'icons/ios', 'icons/windows', 'icons/linux'];

async function main() {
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

  // Minify JS files + Service Worker (strips comments, whitespace, mangles locals)
  const jsTargets = [
    ...fs.readdirSync(path.join(out, 'js')).filter(f => f.endsWith('.js')).map(f => path.join('js', f)),
    'sw.js'
  ];
  for (const rel of jsTargets) {
    const full = path.join(out, rel);
    const code = fs.readFileSync(full, 'utf8');
    const res = await minifyJS(code, {
      compress: { passes: 2, pure_funcs: ['console.log', 'console.debug'] },
      mangle: true,
      format: { comments: false }
    });
    if (!res || !res.code) throw new Error('Terser failed on ' + rel);
    new vm.Script(res.code, { filename: rel });
    fs.writeFileSync(full, res.code, 'utf8');
  }

  // Minify HTML + inline <style> blocks and strip HTML comments
  for (const rel of ['index.html', 'privacy-policy.html', 'account-deletion.html']) {
    const full = path.join(out, rel);
    const html = fs.readFileSync(full, 'utf8');
    const min = await minifyHTML(html, {
      removeComments: true,
      collapseWhitespace: true,
      conservativeCollapse: true,
      minifyCSS: true,
      keepClosingSlash: true,
      caseSensitive: true,
      ignoreCustomFragments: [/\{\{[\s\S]*?\}\}/]
    });
    fs.writeFileSync(full, min, 'utf8');
  }

  console.log('www/ ready & minified (' + FILES.length + ' files + ' + DIRS.length + ' folders)');
}

main().catch(err => {
  console.error('prepare-www failed:', err);
  process.exit(1);
});

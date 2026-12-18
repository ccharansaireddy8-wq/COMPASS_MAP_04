import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const guidesDir = path.join(rootDir, 'public', 'guides');
const outFile = path.join(rootDir, 'public', 'CompassMap_SingleFile.html');

function safeInlineScript(code: string): string {
  return code.replace(/<\/script/gi, '<\\/script');
}

function safeInlineStyle(css: string): string {
  return css.replace(/<\/style/gi, '<\\/style');
}

console.log('1/4 Building production Vite bundle...');
execSync('npx vite build', { cwd: rootDir, stdio: 'inherit' });

const indexHtmlPath = path.join(distDir, 'index.html');
let html = fs.readFileSync(indexHtmlPath, 'utf8');

console.log('2/4 Inlining compiled CSS & JS bundles...');
const cssLinkRe = /<link\s+rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/gi;
html = html.replace(cssLinkRe, (_match, href: string) => {
  const relPath = href.replace(/^\//, '');
  const cssPath = path.join(distDir, relPath);
  const css = fs.readFileSync(cssPath, 'utf8');
  return `<style>\n${safeInlineStyle(css)}\n</style>`;
});

let inlinedJs = '';
const jsScriptRe = /<script\b[^>]*\bsrc="([^"]+\.js)"[^>]*><\/script>/gi;
html = html.replace(jsScriptRe, (_match, src: string) => {
  const relPath = src.replace(/^\//, '');
  const jsPath = path.join(distDir, relPath);
  inlinedJs += fs.readFileSync(jsPath, 'utf8') + '\n';
  return '';
});

console.log('3/4 Embedding all sector JSON guides for offline single-file use...');
const embeddedGuides: Record<string, unknown> = {};
if (fs.existsSync(guidesDir)) {
  for (const file of fs.readdirSync(guidesDir).sort()) {
    if (!file.endsWith('.json')) continue;
    const slug = file.slice(0, -'.json'.length);
    const raw = fs.readFileSync(path.join(guidesDir, file), 'utf8');
    embeddedGuides[slug] = JSON.parse(raw);
  }
}

const offlineBootstrap = `<script>
window.__IS_SINGLE_FILE_HTML__ = true;
window.__COMPASSMAP_GUIDES__ = ${safeInlineScript(JSON.stringify(embeddedGuides))};
(function () {
  var origFetch = typeof window.fetch === 'function' ? window.fetch.bind(window) : null;
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url ? input.url : '');
    var m = url.match(/(?:^|\\/)guides\\/([^/?#]+)\\.json(?:$|[?#])/);
    if (m && window.__COMPASSMAP_GUIDES__ && Object.prototype.hasOwnProperty.call(window.__COMPASSMAP_GUIDES__, m[1])) {
      var body = JSON.stringify(window.__COMPASSMAP_GUIDES__[m[1]]);
      return Promise.resolve(new Response(body, {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      }));
    }
    return origFetch ? origFetch(input, init) : Promise.reject(new Error('Offline request unavailable: ' + url));
  };
})();
</script>`;

const appScriptTag = `<script>\n${safeInlineScript(inlinedJs)}\n</script>`;

html = html.replace('</body>', () => `${offlineBootstrap}\n${appScriptTag}\n</body>`);

console.log('4/4 Writing self-contained single HTML file...');
fs.writeFileSync(outFile, html, 'utf8');

const stats = fs.statSync(outFile);
const guideCount = Object.keys(embeddedGuides).length;
console.log(`Done! Created ${path.relative(rootDir, outFile)} (${(stats.size / (1024 * 1024)).toFixed(2)} MB, ${guideCount} embedded sector guides).`);

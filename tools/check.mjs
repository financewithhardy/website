// Checks the built site in docs/: internal links, leftovers and structured data. Run after build.mjs.
import fs from 'node:fs'; import path from 'node:path';
const R = 'docs', files = fs.readdirSync(R, { recursive: true }).map(String).filter(f => f.endsWith('.html'));
let bad = 0; const fail = (f, m) => { bad++; console.log('PROBLEM', f + ':', m); };
for (const f of files) {
  const h = fs.readFileSync(path.join(R, f), 'utf8');
  if (/href="#(?!main|at-)/.test(h) || h.includes('<!--view:')) fail(f, 'unconverted link or marker');
  for (const [, i] of h.matchAll(/href="#(at-[\w-]+)"/g)) if (!h.includes(`id="${i}"`)) fail(f, 'link to a missing part of the page: ' + i);
  if (/>undefined<|>NaN<|undefined%|NaN%/.test(h)) fail(f, 'missing value in the page');
  for (const [, u] of h.matchAll(/(?:href|src)="([^"#:]+)"/g)) {
    let t = u.startsWith('/') ? path.join(R, u) : path.join(R, path.dirname(f), u);
    if (fs.existsSync(t) && fs.statSync(t).isDirectory()) t = path.join(t, 'index.html');
    if (!fs.existsSync(t)) fail(f, 'broken link ' + u);
  }
  for (const [, j] of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) try { JSON.parse(j) } catch { fail(f, 'bad structured data') }
}
console.log(`Checked ${files.length} pages, ${bad} problems`); process.exit(bad ? 1 : 0);

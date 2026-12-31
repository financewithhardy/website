// Turns src/index.html + src/posts.js into a complete static website in docs/.
// Run: node build.mjs     Settings: site.json
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const C = JSON.parse(fs.readFileSync('site.json', 'utf8'));
const URL_ = (C.url || '').replace(/\/$/, '');
const OUT = 'docs';
const NAME = 'Finance with Hardy';
const AUTHOR = 'Hardik Grover';
const tpl = fs.readFileSync('src/index.html', 'utf8');
const app = tpl.match(/<script src="posts\.js"><\/script>\s*<script>([\s\S]*?)<\/script>/)[1];
const w = {};
vm.runInNewContext(fs.readFileSync('src/posts.js', 'utf8'), { window: w });
const S = w.SITE;
S.status = C.status || '';
const MK = fs.existsSync('src/markets.js') ? fs.readFileSync('src/markets.js', 'utf8') : '';
vm.runInNewContext(MK, { window: w });

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const json = o => JSON.stringify(o).replace(/</g, '\\u003c');

// Checks: stop the build on a mistake instead of publishing it.
const seen = new Set();
for (const p of S.posts) {
  if (seen.has(p.slug) || !/^[a-z0-9-]+$/.test(p.slug)) throw Error('Bad or repeated slug: ' + p.slug);
  seen.add(p.slug);
  if (!S.sections[p.section]) throw Error(p.slug + ': unknown section');
  const used = new Set();
  for (const t of [p.signal, ...p.body.map(b => b.p || '')])
    for (const m of t.matchAll(/\[(\d+)\]/g)) {
      if (!p.sources[m[1] - 1]) throw Error(p.slug + ': no source ' + m[0]);
      used.add(+m[1]);
    }
  p.sources.forEach((s, i) => { if (!used.has(i + 1)) throw Error(p.slug + ': source never cited: ' + s.t); });
}

// Page addresses
const dir = { home: '' };
for (const s of Object.keys(S.sections)) dir[s] = s + '/';
for (const p of S.posts) dir[p.slug] = 'articles/' + p.slug + '/';
for (const x of ['about', 'disclaimer', 'search']) dir[x] = x + '/';

// Runs the site's own rendering code against a small stand-in for the browser.
const render = hash => {
  const els = {};
  const el = i => els[i] ??= { innerHTML: '', textContent: '', hidden: false, value: '', addEventListener() {}, querySelector: () => null };
  const document = { getElementById: el, querySelectorAll: () => [], title: '' };
  vm.runInNewContext(app, { window: { SITE: S, MARKETS: w.MARKETS }, document, location: { hash: hash === 'home' ? '' : '#' + hash }, addEventListener() {}, scrollTo() {} });
  return { els, title: document.title };
};

const put = (f, t) => {
  const p = path.join(OUT, f);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, t);
};

const page = (hash, root, notFound) => {
  const { els, title } = render(hash);
  const p = S.posts.find(x => x.slug === hash), s = S.sections[hash];
  const view = p ? 'art' : hash === 'markets' || hash === 'industry' ? hash : s || hash === 'search' ? 'list' : hash;
  let h = tpl.replace(/<!--view:(\w+)-->([\s\S]*?)<!--\/view:\1-->/g, (m, v, b) => v === view ? b.replace(/(id="v-\w+"[^>]*?) hidden>/, '$1>') : '');
  for (const [id, e] of Object.entries(els)) {
    const t = e.innerHTML || esc(e.textContent);
    if (id === 'today' || !t) continue;
    h = h.replace(new RegExp(`(<(\\w+)[^>]*\\bid="${id}"[^>]*>)(</\\2>)`), (m, a, b, c) => a + t + c);
  }
  if (s) h = h.replace(/<label class="sr"[\s\S]*?<\/label>/, '').replace(/<p class="m" id="cnt"[^>]*><\/p>/, '');
  if (notFound) h = h.replace(/<div id="v-about"[\s\S]*?<\/div>/, '<div class="w pg"><h1>Page not found</h1><p>The page may have moved. The <a href="#home">front page</a> has our latest articles.</p></div>');
  else h = h.replace(`<li><a href="#${p ? p.section : hash}">`, m => m.replace('>', '>').replace('">', '" aria-current="page">'));
  if (C.contact) h = h.replace('Contact address: to be added before launch.', () => `Contact: <a href="mailto:${esc(C.contact)}">${esc(C.contact)}</a>`);
  h = h.replace(/href="#([\w-]+)"/g, (m, x) => x in dir ? `href="${(root + dir[x]) || './'}"` : m);
  h = h.replace(/url\(fonts\//g, `url(${root}fonts/`);

  const desc = p ? p.dek : s ? s.about : 'World finance explained in plain English, with what may happen next.';
  const img = p && fs.existsSync(`assets/share-${p.slug}.png`) ? `share-${p.slug}.png` : 'share.png';
  const u = URL_ + '/' + dir[hash];
  const T = notFound ? 'Page not found | ' + NAME : title;
  const head = [
    `<title>${esc(T)}</title>`,
    `<meta name="description" content="${esc(desc)}">`,
    `<link rel="icon" href="${root}icon.svg" type="image/svg+xml">`
  ];
  if (notFound) head.push('<meta name="robots" content="noindex">');
  else {
    head.push(`<meta property="og:site_name" content="${NAME}">`,
      `<meta property="og:type" content="${p ? 'article' : 'website'}">`,
      `<meta property="og:title" content="${esc(p ? p.title : T)}">`,
      `<meta property="og:description" content="${esc(desc)}">`,
      '<meta name="twitter:card" content="summary_large_image">');
    if (URL_) head.push(`<link rel="canonical" href="${u}">`,
      `<meta property="og:url" content="${u}">`,
      `<meta property="og:image" content="${URL_}/${img}">`,
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      `<link rel="alternate" type="application/rss+xml" title="${NAME}" href="${URL_}/feed.xml">`);
    if (p) head.push(`<meta property="article:published_time" content="${p.date}">`,
      `<script type="application/ld+json">${json({
        '@context': 'https://schema.org', '@type': 'NewsArticle', headline: p.title, description: p.dek,
        datePublished: p.date, dateModified: p.updated || p.date, articleSection: S.sections[p.section].name,
        author: { '@type': 'Person', name: AUTHOR, ...(URL_ ? { url: `${URL_}/about/` } : {}) }, publisher: { '@type': 'Organization', name: NAME },
        ...(URL_ ? { url: u, image: `${URL_}/${img}` } : {})
      })}</script>`);
  }
  h = h.replace(/<title>[\s\S]*?<meta name="description"[^>]*>/, () => head.join('\n'));

  let js = "document.getElementById('today').textContent=new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});";
  js += '\n' + app.match(/\/\*fest\*\/([\s\S]*?)\/\*\/fest\*\//)[1];
  if (hash === 'home' || hash === 'markets') js += "\ndocument.querySelectorAll('[data-until]').forEach(x=>{if(Date.now()>new Date(x.dataset.until+'T23:59'))x.textContent='Date to come'});";
  if (hash === 'home' && w.MARKETS) js += '\n' + app.match(/\/\*pulse\*\/([\s\S]*?)\/\*\/pulse\*\//)[1];
  if (hash === 'markets') js += '\n' + app.match(/\/\*charts\*\/([\s\S]*?)\/\*\/charts\*\//)[1];
  h = h.replace('<script src="markets.js"></script>\n', hash === 'home' && w.MARKETS ? m => m : '');
  if (hash === 'search') {
    const idx = S.posts.map(p => [p.title, p.dek, S.sections[p.section].name, ...p.body.map(b => (b.h || '') + ' ' + (b.p || '')), ...p.scenarios.map(s => s.t + ' ' + s.p)].join(' ').toLowerCase());
    js += `
const X=${json(idx)},I=[...document.querySelectorAll('#items>article')],q=document.getElementById('q'),c=document.getElementById('cnt');
const go=()=>{const w=q.value.trim().toLowerCase().split(/\\s+/).filter(Boolean);let n=0;
I.forEach((a,i)=>{const k=w.every(t=>X[i].includes(t));a.hidden=!k;n+=k});
c.textContent=w.length?(n?n+(n===1?' article':' articles')+' found':'No articles found. Try a shorter or different word.'):'All '+n+' articles'};
q.addEventListener('input',go);go();`;
  }
  h = h.replace(/<script src="posts\.js"><\/script>\s*<script>[\s\S]*?<\/script>/, () => `<script>\n${js}\n</script>`);
  put(notFound ? '404.html' : dir[hash] + 'index.html', h);
};

fs.rmSync(OUT, { recursive: true, force: true });
for (const k of Object.keys(dir)) page(k, '../'.repeat(dir[k].split('/').length - 1));
page('about', URL_ ? new URL(URL_ + '/').pathname : '', true);
fs.cpSync('src/fonts', OUT + '/fonts', { recursive: true });
for (const f of fs.readdirSync('assets')) fs.copyFileSync('assets/' + f, OUT + '/' + f);
if (w.MARKETS) put('markets.js', MK);
put('.nojekyll', '');
if (URL_) {
  put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.entries(dir).filter(([k]) => k !== 'search').map(([k, d]) => {
    const p = S.posts.find(x => x.slug === k) || S.posts[0];
    return `<url><loc>${URL_}/${d}</loc><lastmod>${p.updated || p.date}</lastmod></url>`;
  }).join('\n')}\n</urlset>\n`);
  put('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${URL_}/sitemap.xml\n`);
  put('feed.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${NAME}</title><link>${URL_}/</link><description>World finance, and what may happen next</description>\n${S.posts.slice(0, 20).map(p => `<item><title>${esc(p.title)}</title><link>${URL_}/${dir[p.slug]}</link><guid>${URL_}/${dir[p.slug]}</guid><pubDate>${new Date(p.date + 'T06:00:00Z').toUTCString()}</pubDate><description>${esc(p.dek)}</description></item>`).join('\n')}\n</channel></rss>\n`);
  const host = new URL(URL_).hostname;
  if (!host.endsWith('.github.io')) put('CNAME', host + '\n');
}
console.log(`Built ${Object.keys(dir).length + 1} pages${URL_ ? ' for ' + URL_ : ' (no web address set yet)'}`);
if (!C.contact) console.log('NOTE: no contact email in site.json yet. Do not go live without it.');

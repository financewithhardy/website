"""Draws the 1200x630 preview images that LinkedIn and other sites show. Run from the website's top folder.
Needs Python Playwright and a Chrome or Chromium browser. Without them, skip this: the site falls back to share.png."""
import html, json, os, shutil, subprocess, tempfile
from playwright.sync_api import sync_playwright
W = os.getcwd()
JS = 'global.window={};require(process.argv[1]);const S=window.SITE;console.log(JSON.stringify(S.posts.map(p=>({s:p.slug,t:p.title,k:S.sections[p.section].name}))))'
posts = json.loads(subprocess.check_output(['node', '-e', JS, W + '/src/posts.js']))
CSS = '''@font-face{font-family:F;src:url(file://ROOT/src/fonts/frank-ruhl-libre.woff2);font-weight:300 900}@font-face{font-family:U;src:url(file://ROOT/src/fonts/libre-franklin.woff2);font-weight:100 900}
body{margin:0;width:1200px;height:630px;background:#7a1230;color:#fff;display:flex;flex-direction:column;justify-content:space-between;padding:64px 72px;box-sizing:border-box;font-family:F}
h1{font-size:92px;line-height:1.04;font-weight:900;margin:0;letter-spacing:-.015em;word-spacing:.08em;text-wrap:balance}p{font:600 30px U;color:#ffd54a;margin:0}
b{font-size:40px;font-weight:900;border-top:4px double #fff;padding-top:22px;word-spacing:.1em}'''.replace('ROOT', W)
rows = [('share', 'World finance in plain English', 'What is happening, and what may happen next')]
rows += [('share-' + x['s'], x['k'], x['t'].replace("'", '\u2019')) for x in posts]
todo = [r for r in rows if not os.path.exists(f'assets/{r[0]}.png')]
exe = next((shutil.which(n) for n in ('google-chrome', 'chromium', 'chromium-browser') if shutil.which(n)), None)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=exe, args=['--no-sandbox', '--allow-file-access-from-files'])
    g = b.new_page(viewport={'width': 1200, 'height': 630})
    f = tempfile.mktemp(suffix='.html')
    for n, k, t in todo:
        open(f, 'w').write(f'<!DOCTYPE html><meta charset=utf-8><style>{CSS}</style><p>{html.escape(k)}</p><h1>{html.escape(t)}</h1><b>Finance with Hardy</b>')
        g.goto('file://' + f); g.wait_for_timeout(200); g.screenshot(path=f'assets/{n}.png')
print('Made', len(todo), 'image(s)')

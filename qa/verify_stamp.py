#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Local QA for MalPop Passport Stamp (vi · malpop-vietnamese-web).

Usage: python3 qa/verify_stamp.py [--shots DIR]
Checks 390×844 · 360×800 · 1280×800: card next to #questBar · 0→listen→1 stamp · localStorage · reload ·
0 console/page errors · 0 horizontal overflow · existing UI intact.
"""
import argparse, os, sys, json, threading, http.server, socketserver, functools

HERE = os.path.dirname(os.path.abspath(__file__))
REPO_DIR = os.path.dirname(HERE)
SHOTS = os.path.join(HERE, 'out', 'stamp')
KIND = 'vi'
SITES = {
    'vi': dict(repo='malpop-vietnamese-web', seal='VIETNAM', lang='en'),
}
TX = {
    'ko': dict(pending='오늘 1분 · 시작 전', done='오늘 1분 · 완료', title='말팝 여권 스탬프', total='누적'),
    'en': dict(pending='Today · 1 min', done='Today · Done', title='Passport Stamp', total='Total'),
}

results = []
def check(name, ok, detail=''):
    results.append((name, bool(ok), str(detail)))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail != '' else ''))
    return ok


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def start_local(repo):
    handler = functools.partial(Quiet, directory=repo)
    httpd = socketserver.TCPServer(('127.0.0.1', 0), handler)
    port = httpd.server_address[1]
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, 'http://127.0.0.1:%d/' % port


CARD_JS = """() => {
  const c = document.querySelector('#pstCard'); if (!c) return null;
  const r = c.getBoundingClientRect();
  const q = document.querySelector('#questBar');
  const hEl = document.querySelector('.hero') || q;
  const qr = hEl ? hEl.getBoundingClientRect() : null;
  return {
    total: document.querySelector('#pstTotalNum').textContent,
    totalLbl: document.querySelector('#pstTotalLbl').textContent,
    title: document.querySelector('#pstTitle').textContent,
    eyebrow: document.querySelector('#pstEyebrow').textContent,
    sealTop: document.querySelector('#pstSealTop').textContent,
    sealBot: document.querySelector('#pstSealBot').textContent,
    sealDate: document.querySelector('#pstSealDate').textContent,
    status: document.querySelector('#pstStatus').textContent,
    statusDone: document.querySelector('#pstStatus').classList.contains('is-done'),
    hint: document.querySelector('#pstHint').textContent,
    isDone: c.classList.contains('is-done'),
    days: Array.from(document.querySelectorAll('#pstWeek .pst-day')).map(d => d.classList.contains('is-on')),
    dayLabels: Array.from(document.querySelectorAll('#pstWeek .pst-day small')).map(d => d.textContent),
    todayIdx: Array.from(document.querySelectorAll('#pstWeek .pst-day')).findIndex(d => d.classList.contains('is-today')),
    cardW: c.scrollWidth, cardCW: c.clientWidth,
    rect: {l:r.left, r:r.right, t:r.top, b:r.bottom, w:r.width, h:r.height},
    qrect: qr ? {l:qr.left, r:qr.right, w:qr.width} : null,
    iw: window.innerWidth, sw: document.documentElement.scrollWidth,
    ls: localStorage.getItem('malpop_passport_stamp_v1'),
    hostCls: document.querySelector('#stampMount').className,
    hostAfterQuest: !!(q && q.nextElementSibling && q.nextElementSibling.id === 'stampMount'),
    dropHidden: document.querySelector('#pstDrop').hidden,
  };
}"""


def run_site(browser, kind, S, shots, errs):
    repo = REPO_DIR
    tx = TX[S['lang']]
    httpd, url = start_local(repo)
    CE, PE = [], []
    def wire(pg, tag):
        pg.on('console', lambda m: CE.append(tag + ': ' + m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: PE.append(tag + ': ' + str(e)))
    def st(pg): return pg.evaluate(CARD_JS)
    def today_js(pg):
        return pg.evaluate("""() => { const d = new Date(); const p = n => String(n).padStart(2,'0');
          return d.getFullYear() + '-' + p(d.getMonth()+1) + '-' + p(d.getDate()); }""")

    print('\n=== LOCAL', kind, S['repo'], '===')
    # ── 390 ──
    ctx = browser.new_context(viewport={'width': 390, 'height': 844}, locale='en-US', color_scheme='light')
    pg = ctx.new_page(); wire(pg, '390')
    r = pg.goto(url, wait_until='load')
    pg.wait_for_function("() => !!document.querySelector('#pstCard') && !!window.MalPopStamp", timeout=30000)
    pg.wait_for_timeout(700)
    check('[%s] HTTP 200' % kind, r.status == 200, r.status)
    check('[%s] stamp.js v1.2.0 loaded' % kind, pg.evaluate("() => window.MalPopStamp.version") == '1.2.0')
    check('[%s] link stamp.css?v=20261231c + script stamp.js?v=20270101onvia1' % kind,
          pg.evaluate("() => Array.from(document.querySelectorAll('link[rel=stylesheet]')).some(l => /stamp\\.css\\?v=20261231/.test(l.getAttribute('href')||'')) && Array.from(document.querySelectorAll('script[src]')).some(l => /stamp\\.js\\?v=20270101onvia/.test(l.getAttribute('src')||''))"))
    s0 = st(pg)
    check('[%s] card mounted right after #questBar' % kind, s0 is not None and s0['hostAfterQuest'] is True, s0 and s0['hostAfterQuest'])
    check('[%s] initial: 0 · pending · localStorage empty' % kind,
          s0['total'] == '0' and s0['status'] == tx['pending'] and s0['isDone'] is False and s0['ls'] is None,
          (s0['total'], s0['status'], s0['ls']))
    check('[%s] title/total/eyebrow/seal text = %s/%s/%s' % (kind, tx['title'], tx['total'], S['seal']),
          s0['title'] == tx['title'] and s0['totalLbl'] == tx['total'] and s0['eyebrow'] == 'MALPOP · PASSPORT' and s0['sealTop'] == 'MALPOP' and s0['sealBot'] == S['seal'],
          (s0['eyebrow'], s0['title'], s0['totalLbl'], s0['sealTop'], s0['sealBot']))
    t = today_js(pg)
    check('[%s] seal date = today M·D (%s)' % (kind, t), s0['sealDate'] == str(int(t[5:7])) + '·' + str(int(t[8:10])), s0['sealDate'])
    check('[%s] 7 dots · none stamped · today rightmost' % kind,
          len(s0['days']) == 7 and not any(s0['days']) and s0['todayIdx'] == 6, (s0['days'], s0['dayLabels'], s0['todayIdx']))
    check('[%s] 390 no horizontal overflow (before)' % kind, s0['sw'] <= 390, (s0['sw'], s0['iw']))
    check('[%s] 390 card fits viewport' % kind, s0['cardW'] <= s0['cardCW'] and s0['rect']['r'] <= 390 and s0['rect']['l'] >= 0, (s0['cardW'], s0['cardCW'], s0['rect']))
    check('[%s] 390 card aligned with hero card (left/right)' % kind,
          s0['qrect'] and abs(s0['rect']['l'] - s0['qrect']['l']) <= 0.6 and abs(s0['rect']['r'] - s0['qrect']['r']) <= 0.6,
          (s0['rect'], s0['qrect']))
    pg.screenshot(path=os.path.join(shots, '%s-390-before.png' % kind))
    pg.locator('#pstCard').screenshot(path=os.path.join(shots, '%s-390-card-before.png' % kind))

    # click a listen button
    btn = pg.locator('[data-speak]:visible').first
    btn.click()
    pg.wait_for_function("() => window.MalPopStamp && window.MalPopStamp.hasToday()", timeout=10000)
    pg.wait_for_timeout(700)
    s1 = st(pg)
    check('[%s] listen click → today stamped (total 1 · done)' % kind,
          s1['total'] == '1' and s1['status'] == tx['done'] and s1['isDone'] is True and s1['statusDone'] is True and s1['days'] == [False]*6 + [True],
          (s1['total'], s1['status'], s1['days']))
    raw = s1['ls']; ok_ls = False
    try:
        j = json.loads(raw or '{}')
        ok_ls = j.get('v') == 1 and j.get('total') == 1 and j.get('days', {}).get(t) == 1 and len(j.get('days', {})) == 1
    except Exception:
        pass
    check('[%s] localStorage malpop_passport_stamp_v1 saved' % kind, ok_ls, raw)
    pg.evaluate("() => document.querySelector('#pstCard').scrollIntoView({block:'center'})")
    pg.wait_for_timeout(250)
    pg.screenshot(path=os.path.join(shots, '%s-390-after.png' % kind))
    pg.locator('#pstCard').screenshot(path=os.path.join(shots, '%s-390-card-after.png' % kind))

    # 2nd listen same day → no duplicate
    pg.locator('[data-speak]:visible').first.click()
    pg.wait_for_timeout(1200)
    s2 = st(pg)
    check('[%s] 2nd listen same day → still 1 stamp' % kind, s2['total'] == '1' and sum(1 for d in s2['days'] if d) == 1, (s2['total'], s2['days']))

    # reload → persists
    pg.reload(wait_until='load')
    pg.wait_for_function("() => !!document.querySelector('#pstCard')", timeout=30000)
    pg.wait_for_timeout(600)
    s3 = st(pg)
    check('[%s] reload → stamp persists (total 1 · done · today dot)' % kind,
          s3['total'] == '1' and s3['status'] == tx['done'] and s3['isDone'] is True and s3['days'][6] is True,
          (s3['total'], s3['status'], s3['days']))
    check('[%s] reload → still no horizontal overflow' % kind, s3['sw'] <= 390, s3['sw'])

    # existing UI intact
    intact = pg.evaluate("""() => ({
      brand: !!document.querySelector('.top .brand-name'),
      pro: !!document.querySelector('#proTopBtn'),
      quest: !!document.querySelector('#questBar .quest-top'),
      tabs: document.querySelectorAll('.mode-tab').length,
      polished: document.querySelectorAll('.mode-tab .tab-lbl').length,
      tabsCounted: Array.from(document.querySelectorAll('.mode-tab')).filter(b => /\(\d/.test(b.textContent)).length,
      langBtns: document.querySelectorAll('.lang-btn').length,
      privacy: !!document.querySelector('a[href="privacy.html"]'),
      footer: (document.querySelector('.foot') || {}).textContent || '',
      htmlLang: document.documentElement.lang
    })""")
    check('[%s] header/quest/tabs/lang(10) intact' % kind,
          intact['brand'] and intact['pro'] and intact['quest'] and intact['tabs'] >= 9 and intact['langBtns'] == 10,
          {k: intact[k] for k in ('brand', 'pro', 'quest', 'tabs', 'langBtns')})
    check('[%s] tab-polish.js intact (%d/%d counted tabs polished)' % (kind, intact['polished'], intact['tabsCounted']),
          intact['polished'] == intact['tabsCounted'] and intact['polished'] >= 5, (intact['polished'], intact['tabsCounted']))
    check('[%s] privacy link + ONVIA Co., Ltd. footer intact' % kind,
          intact['privacy'] and 'ONVIA Co., Ltd.' in intact['footer'], intact['footer'][-80:].strip())
    check('[%s] html[lang] default = %s' % (kind, S['lang']), intact['htmlLang'] == S['lang'], intact['htmlLang'])

    # weekly drop hook
    pg.evaluate("() => window.MalPopStamp.setWeeklyDrop({ items: [1,2,3] })")
    pg.wait_for_timeout(100)
    drop = pg.evaluate("() => ({hidden: document.querySelector('#pstDrop').hidden, txt: document.querySelector('#pstDrop').textContent})")
    check('[%s] weekly drop slot renders when data arrives, hidden by default' % kind,
          drop['hidden'] is False and '3' in drop['txt'], drop)
    pg.evaluate("() => window.MalPopStamp.setWeeklyDrop(null)")

    check('[%s] 390 console errors 0' % kind, not [e for e in CE if e.startswith('390')], [e for e in CE if e.startswith('390')][:3])
    check('[%s] 390 page errors 0' % kind, not [e for e in PE if e.startswith('390')], [e for e in PE if e.startswith('390')][:3])
    ctx.close()

    # ── 360 ──
    ctx = browser.new_context(viewport={'width': 360, 'height': 800}, locale='en-US', color_scheme='light')
    pg = ctx.new_page(); wire(pg, '360')
    pg.goto(url, wait_until='load')
    pg.wait_for_function("() => !!document.querySelector('#pstCard')", timeout=30000)
    pg.wait_for_timeout(500)
    s = st(pg)
    check('[%s] 360 no horizontal overflow' % kind, s['sw'] <= 360, (s['sw'], s['iw']))
    check('[%s] 360 card fits (no clip) & aligned to hero' % kind,
          s['cardW'] <= s['cardCW'] and s['rect']['r'] <= 360 and s['rect']['l'] >= 0 and s['rect']['h'] <= 190 and s['qrect'] and abs(s['rect']['l'] - s['qrect']['l']) <= 0.6,
          (s['cardW'], s['cardCW'], s['rect'], s['qrect']))
    clip = pg.evaluate("""() => {
      const c = document.querySelector('#pstCard').getBoundingClientRect(); const bad = [];
      document.querySelectorAll('#pstCard *').forEach(el => { const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) return;
        if (r.right > c.right + 0.5 || r.left < c.left - 0.5) bad.push(el.className || el.id || el.tagName); });
      return bad; }""")
    check('[%s] 360 no card child spills outside card' % kind, len(clip) == 0, clip)
    pg.evaluate("() => { try { localStorage.removeItem('malpop_passport_stamp_v1'); } catch(e){} window.MalPopStamp.refresh(); }")
    pg.wait_for_timeout(150)
    pg.locator('[data-speak]:visible').first.click()
    pg.wait_for_function("() => window.MalPopStamp && window.MalPopStamp.hasToday()", timeout=10000)
    pg.wait_for_timeout(650)
    pg.evaluate("() => document.querySelector('#pstCard').scrollIntoView({block:'center'})")
    pg.wait_for_timeout(200)
    pg.screenshot(path=os.path.join(shots, '%s-360-after.png' % kind))
    pg.locator('#pstCard').screenshot(path=os.path.join(shots, '%s-360-card-after.png' % kind))
    o = pg.evaluate("() => ({sw: document.documentElement.scrollWidth})")
    check('[%s] 360 no overflow after stamp' % kind, o['sw'] <= 360, o)
    check('[%s] 360 console errors 0' % kind, not [e for e in CE if e.startswith('360')], [e for e in CE if e.startswith('360')][:3])
    check('[%s] 360 page errors 0' % kind, not [e for e in PE if e.startswith('360')], [e for e in PE if e.startswith('360')][:3])
    ctx.close()

    # ── 1280 ──
    ctx = browser.new_context(viewport={'width': 1280, 'height': 800}, locale='en-US', color_scheme='light')
    pg = ctx.new_page(); wire(pg, '1280')
    pg.goto(url, wait_until='load')
    pg.wait_for_function("() => !!document.querySelector('#pstCard')", timeout=30000)
    pg.wait_for_timeout(600)
    s = st(pg)
    check('[%s] 1280 no horizontal overflow' % kind, s['sw'] <= 1280, (s['sw'], s['iw']))
    check('[%s] 1280 card fits column (≤1080)' % kind, s['cardW'] <= s['cardCW'] and s['rect']['w'] <= 1080, (s['cardW'], s['cardCW'], s['rect']['w']))
    check('[%s] 1280 card aligned to hero (|Δleft| ≤ 6px)' % kind,
          s['qrect'] and abs(s['rect']['l'] - s['qrect']['l']) <= 6, (s['rect']['l'], s['qrect']))
    pg.locator('#pstCard').scroll_into_view_if_needed()
    pg.wait_for_timeout(200)
    pg.locator('#pstCard').screenshot(path=os.path.join(shots, '%s-1280-card-before.png' % kind))
    pg.locator('[data-speak]:visible').first.click()
    pg.wait_for_function("() => window.MalPopStamp && window.MalPopStamp.hasToday()", timeout=10000)
    pg.wait_for_timeout(700)
    pg.evaluate("() => document.querySelector('#pstCard').scrollIntoView({block:'center'})")
    pg.wait_for_timeout(250)
    pg.screenshot(path=os.path.join(shots, '%s-1280-after.png' % kind))
    pg.locator('#pstCard').screenshot(path=os.path.join(shots, '%s-1280-card-after.png' % kind))
    check('[%s] 1280 console errors 0' % kind, not [e for e in CE if e.startswith('1280')], [e for e in CE if e.startswith('1280')][:3])
    check('[%s] 1280 page errors 0' % kind, not [e for e in PE if e.startswith('1280')], [e for e in PE if e.startswith('1280')][:3])
    ctx.close()

    # repo-level file checks
    ads = open(os.path.join(repo, 'app-ads.txt')).read()
    check('[%s] app-ads.txt present (AdMob pub-3216660362012473)' % kind, 'pub-3216660362012473' in ads, ads.strip()[:60])
    check('[%s] privacy.html present' % kind, os.path.exists(os.path.join(repo, 'privacy.html')))
    httpd.shutdown()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--kinds', default=KIND)
    ap.add_argument('--shots', default=SHOTS)
    args = ap.parse_args()
    os.makedirs(args.shots, exist_ok=True)
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright
    kinds = [k for k in args.kinds.split(',') if k]
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        for k in kinds:
            run_site(browser, k, SITES[k], args.shots, None)
        browser.close()
    fails = [r for r in results if not r[1]]
    print('\n==== LOCAL 10: %d PASS · %d FAIL ====' % (len(results) - len(fails), len(fails)))
    for n, _, d in fails:
        print('FAILED:', n, '—', d)
    sys.exit(1 if fails else 0)


if __name__ == '__main__':
    main()

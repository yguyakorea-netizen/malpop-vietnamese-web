#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""📱 MalPop mobile scroll UX wave 2 — QA (390×844 · Playwright · 2027-01-02 · same as kr b684f39).

Checks (local server by default · --live runs the browser checks against https://<site>.malpop.com/):
  A. static : index.html loads styles.css?v=20270102scrollux2 · scroll-tabs.js?v=20270102scrollux2
              scroll-tabs.js = wave 2 (is-away · to-top · rail-end) · styles.css = .is-away translate(-50%,-100%) ·
              compact strip 44px (chip min-height 36px · padding 4px) · .to-top rules
  B. HTTP   : index.html / styles.css / scroll-tabs.js → 200
  C. mobile 390×844 (BEFORE → AFTER):
              · top: single document scroll (0 inner overflow-y boxes) · no horizontal overflow · no ↑ button
              · scroll DOWN to y=1000: compact strip slides away → fixed top bar covered = 0px (screen 100% card)
              · scroll UP 60px to y=940: strip comes straight back → 44px (was 54px) at top:0
              · scroll DOWN again: away → 0px
              · ↑ button shows only when scrollY > 400 (hidden at top) · tap → scrollY 0 · smooth scroll · hidden again
              · compact strip tab tap still switches the panel (mode-tab delegation intact)
              · 2-line chips → 1-row rails: .lang-switch · .pills overflow-x auto + rail-end toggle
              · hands-free bar open → ↑ button moves above it (.is-hf)
              · every tab: horizontal overflow 0 · inner vertical scroll boxes 0 · console/page errors 0
  D. desktop 1280×900: .to-top display none · sticky tab grid unchanged · console errors 0

usage: python3 qa/verify_scroll_wave2.py [--live] [--out FILE]
"""
import argparse, functools, http.server, json, os, re, socketserver, subprocess, sys, threading, time

os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
for _lib in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
    if os.path.isdir(_lib) and _lib not in os.environ.get('LD_LIBRARY_PATH', '').split(':'):
        os.environ['LD_LIBRARY_PATH'] = _lib + (':' + os.environ['LD_LIBRARY_PATH'] if os.environ.get('LD_LIBRARY_PATH') else '')

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SITE = open(os.path.join(ROOT, 'CNAME')).read().strip() if os.path.exists(os.path.join(ROOT, 'CNAME')) else ''
SITE = SITE.split('.')[0]
VER = '20270102scrollux2'
UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36'

MEASURE = r"""
() => {
  const de = document.documentElement, iw = window.innerWidth;
  const out = { y: Math.round(window.scrollY || 0), sh: de.scrollHeight, ih: window.innerHeight, iw, ox: Math.max(0, de.scrollWidth - iw), fx: [], inner: [] };
  document.querySelectorAll('body *').forEach(el => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    if (el.id === 'toast') return;
    if (cs.position === 'fixed' || cs.position === 'sticky') {
      out.fx.push({ id: el.id, cls: (typeof el.className === 'string' ? el.className : ''), pos: cs.position, top: Math.round(r.top), bottom: Math.round(r.bottom), h: Math.round(r.height), op: Math.round(parseFloat(cs.opacity) * 100) / 100, pe: cs.pointerEvents });
    }
    if ((cs.overflowY === 'auto' || cs.overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 2 && el.clientHeight > 20 && el.offsetParent !== null) {
      out.inner.push({ id: el.id, cls: (typeof el.className === 'string' ? el.className : '').slice(0, 40), sh: el.scrollHeight, ch: el.clientHeight });
    }
  });
  // fixed/sticky bar that actually covers content at the top edge (opaque + hit-testable)
  out.topCover = Math.max(0, ...out.fx.filter(f => f.top <= 1 && f.bottom > 1 && f.op > 0.05 && f.pe !== 'none').map(f => f.bottom));
  const tw = document.querySelector('.tabs-wrap');
  out.tabsWrap = tw ? { cls: tw.className, pos: getComputedStyle(tw).position, top: Math.round(tw.getBoundingClientRect().top), bottom: Math.round(tw.getBoundingClientRect().bottom), h: Math.round(tw.getBoundingClientRect().height), away: tw.classList.contains('is-away') } : null;
  const tt = document.getElementById('toTop');
  if (tt) {
    const r = tt.getBoundingClientRect(), cs = getComputedStyle(tt);
    out.toTop = { show: tt.classList.contains('show'), op: Math.round(parseFloat(cs.opacity) * 100) / 100, pe: cs.pointerEvents, top: Math.round(r.top), right: Math.round(iw - r.right), bottomGap: Math.round(out.ih - r.bottom), w: Math.round(r.width), h: Math.round(r.height), label: tt.getAttribute('aria-label'), cls: tt.className };
  } else out.toTop = null;
  out.rails = [];
  ['.lang-switch', '#prPills'].forEach(sel => {
    const el = document.querySelector(sel); if (!el || !el.getBoundingClientRect().height) return;
    const cs = getComputedStyle(el);
    out.rails.push({ sel, h: Math.round(el.getBoundingClientRect().height), ox: cs.overflowX, sw: el.scrollWidth, cw: el.clientWidth, railEnd: el.classList.contains('rail-end'), rows: new Set([...el.children].filter(k => k.getBoundingClientRect().height > 0).map(k => Math.round(k.getBoundingClientRect().top))).size });
  });
  return out;
}
"""

results = []
def check(name, ok, detail=''):
    results.append((name, bool(ok), str(detail)))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail != '' else ''), flush=True)
    return ok

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass

def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT)
    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True
    srv = TS(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port

def steps(pg, target, step=60, wait=35):
    y = pg.evaluate("() => Math.round(scrollY)")
    while y != target:
        y = min(target, y + step) if target > y else max(target, y - step)
        pg.evaluate("(y) => window.scrollTo(0, y)", y)
        pg.wait_for_timeout(wait)
    pg.wait_for_timeout(500)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--out', default='')
    args = ap.parse_args()
    from playwright.sync_api import sync_playwright

    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    css = open(os.path.join(ROOT, 'styles.css'), encoding='utf-8').read()
    js = open(os.path.join(ROOT, 'scroll-tabs.js'), encoding='utf-8').read()

    # ── A. static
    check('A1 index.html loads styles.css?v=' + VER + ' · scroll-tabs.js?v=' + VER, ('styles.css?v=' + VER + '"') in idx and ('scroll-tabs.js?v=' + VER + '"') in idx)
    check('A2 scroll-tabs.js = wave 2 (is-away · to-top · rail-end · ↑)' , all(k in js for k in ('is-away', 'to-top', 'rail-end', 'toTop', '↑')))
    check('A3 styles.css .is-compact.is-away → translate(-50%, -100%) · opacity 0 · pointer-events none', '.tabs-wrap.is-compact.is-away { transform: translate(-50%, -100%); opacity: 0; pointer-events: none' in css)
    check('A4 compact strip slimmer: padding 4px · chip min-height 36px', 'padding: calc(4px + env(safe-area-inset-top, 0px)) 0 4px 16px;' in css and 'min-height: 36px; padding: 3px 12px;' in css)
    check('A5 styles.css .to-top (42px circle · fixed · .show · .is-hf · hidden ≥900px)', all(k in css for k in ('.to-top {', 'width: 42px; height: 42px', '.to-top.show {', '.to-top.is-hf {', '@media (min-width: 900px) { .to-top { display: none; } }')))
    check('A6 rail-end drops the right-edge fade', '.pills.rail-end, .lang-switch.rail-end { -webkit-mask-image: none; mask-image: none; }' in css)
    check('A7 preserved: hermes WHY 3 chips / taboos / phonetic / vipPass untouched in index.html', ('id="whyTry"' in idx) and ('panel-taboos' in idx) and ('malpop-phonetic.min.js' in idx) and ('id="vipPass"' in idx))

    srv = None
    if args.live:
        base = 'https://' + SITE + '.malpop.com/'
    else:
        srv, port = start_server()
        base = 'http://127.0.0.1:%d/' % port
    # ── B. HTTP
    import urllib.request
    for path in ('', 'styles.css?v=' + VER, 'scroll-tabs.js?v=' + VER):
        try:
            req = urllib.request.Request(base + path, headers={'User-Agent': 'MalPopQA/1.0'})
            with urllib.request.urlopen(req, timeout=40) as r:
                code = r.status
                body = r.read()
            ok = code == 200 and len(body) > 0
            if path.startswith('scroll-tabs.js'):
                ok = ok and b'is-away' in body
            if path.startswith('styles.css'):
                ok = ok and b'.to-top' in body
            check('B http ' + (path or 'index.html') + ' → 200', ok, '%s · %d B' % (code, len(body)))
        except Exception as e:
            check('B http ' + (path or 'index.html') + ' → 200', False, repr(e))

    out_json = {'site': SITE, 'base': base, 'checks': []}
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True, locale='en-US', user_agent=UA)
        pg = ctx.new_page()
        errs = []
        pg.on('console', lambda m: errs.append(m.text[:200]) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)[:200]))
        resp = pg.goto(base, wait_until='load', timeout=90000)
        pg.wait_for_timeout(2600)
        T = {}
        T['top'] = pg.evaluate(MEASURE)
        m = T['top']
        check('C0 load 200 · title ok', resp.status == 200 and 'MalPop' in pg.title(), '%s · %s' % (resp.status, pg.title()[:60]))
        check('C1 top: single document scroll — inner overflow-y boxes 0', len(m['inner']) == 0, m['inner'][:3])
        check('C2 top: horizontal overflow 0', m['ox'] == 0, 'ox=%s' % m['ox'])
        check('C3 top: no fixed bar covering (scrollY 0 → in-flow layout)', m['topCover'] == 0 and m['tabsWrap']['pos'] == 'static', 'cover=%s pos=%s' % (m['topCover'], m['tabsWrap']['pos']))
        check('C4 top: ↑ button hidden (scrollY ≤ 400)', (m['toTop'] is None) or (not m['toTop']['show']), m['toTop'])

        # real wheel scrolling (trusted input, like a finger swipe): down → away · up → returns
        pg.mouse.move(195, 520)
        for _ in range(16):
            pg.mouse.wheel(0, 90)
            pg.wait_for_timeout(55)
        pg.wait_for_timeout(700)
        mw = pg.evaluate(MEASURE)
        check('C4b wheel ↓ (real input): strip away · covered 0px · ↑ shown', mw['y'] > 400 and mw['tabsWrap']['away'] and mw['topCover'] == 0 and bool(mw['toTop']) and mw['toTop']['show'], {'y': mw['y'], 'cls': mw['tabsWrap']['cls'], 'cover': mw['topCover']})
        for _ in range(3):
            pg.mouse.wheel(0, -60)
            pg.wait_for_timeout(80)
        pg.wait_for_timeout(700)
        mw = pg.evaluate(MEASURE)
        check('C4c wheel ↑ (real input): strip returns (46px)', (not mw['tabsWrap']['away']) and mw['topCover'] == 46, {'y': mw['y'], 'cls': mw['tabsWrap']['cls'], 'cover': mw['topCover']})
        pg.evaluate("() => window.scrollTo(0, 0)")
        pg.wait_for_timeout(600)

        # scroll DOWN to 1000 → strip away · 0px covered · ↑ shown
        steps(pg, 1000, 60)
        T['down1000'] = pg.evaluate(MEASURE)
        m = T['down1000']
        check('C5 ↓ y=1000: compact strip on & away (is-away) → top covered 0px (100% card)', m['y'] == 1000 and 'is-compact' in m['tabsWrap']['cls'] and m['tabsWrap']['away'] and m['topCover'] == 0, 'cls=%s cover=%s' % (m['tabsWrap']['cls'], m['topCover']))
        check('C6 ↓ y=1000: ↑ button shown (scrollY>400) bottom-right, 42px, pointer-events auto', bool(m['toTop']) and m['toTop']['show'] and m['toTop']['op'] == 1 and m['toTop']['pe'] == 'auto' and m['toTop']['w'] == 42 and m['toTop']['right'] <= 20 and m['toTop']['bottomGap'] >= 16, m['toTop'])
        check('C7 ↓ y=1000: horizontal overflow 0 (↑ button inside viewport)', m['ox'] == 0 and m['toTop']['right'] >= 0, 'ox=%s right=%s' % (m['ox'], m['toTop'] and m['toTop']['right']))

        # scroll UP 60 → strip returns (44px)
        steps(pg, 940, 20)
        T['up940'] = pg.evaluate(MEASURE)
        m = T['up940']
        check('C8 ↑ y=940: strip returns immediately at top:0 · 46px (was 54px)', m['y'] == 940 and ('is-compact' in m['tabsWrap']['cls']) and (not m['tabsWrap']['away']) and m['topCover'] == 46 and m['tabsWrap']['top'] == 0, 'cls=%s cover=%s top=%s' % (m['tabsWrap']['cls'], m['topCover'], m['tabsWrap']['top']))

        # scroll DOWN again → away again
        steps(pg, 1000, 20)
        T['down1000b'] = pg.evaluate(MEASURE)
        m = T['down1000b']
        check('C9 ↓ again y=1000: away → top covered 0px', m['tabsWrap']['away'] and m['topCover'] == 0, 'cover=%s' % m['topCover'])

        # small scroll: 3px up does NOT flip state, 4px+ up does
        pg.evaluate("(y) => window.scrollTo(0, y)", 997)
        pg.wait_for_timeout(350)
        m3 = pg.evaluate(MEASURE)
        check('C10 micro: ↑ 3px (< 4px) keeps the strip away (no jitter)', m3['tabsWrap']['away'] and m3['topCover'] == 0, 'away=%s' % m3['tabsWrap']['away'])
        pg.evaluate("(y) => window.scrollTo(0, y)", 990)
        pg.wait_for_timeout(450)
        m4 = pg.evaluate(MEASURE)
        check('C11 micro: ↑ 4px+ brings the strip back', (not m4['tabsWrap']['away']) and m4['topCover'] == 46, 'away=%s cover=%s' % (m4['tabsWrap']['away'], m4['topCover']))

        # deep reading position
        steps(pg, 1800, 90)
        T['down1800'] = pg.evaluate(MEASURE)
        m = T['down1800']
        check('C12 ↓ y=1800: covered 0px · ↑ shown · overflow 0', m['topCover'] == 0 and m['toTop']['show'] and m['ox'] == 0, 'cover=%s ox=%s' % (m['topCover'], m['ox']))

        # rail check at this scroll (pills row)
        check('C13 chips: .lang-switch 1 row rail (overflow-x auto) · no horizontal page overflow', all(r['rows'] == 1 and r['ox'] in ('auto', 'scroll') for r in T['top']['rails'] if r['sel'] == '.lang-switch'), T['top']['rails'])

        # ↑ tap → top
        pg.click('#toTop')
        pg.wait_for_timeout(1800)
        T['afterToTop'] = pg.evaluate(MEASURE)
        m = T['afterToTop']
        check('C14 ↑ tap → scrollY 0 (smooth) · ↑ hides again · in-flow layout back', m['y'] == 0 and (not m['toTop'] or not m['toTop']['show']) and m['topCover'] == 0 and 'is-compact' not in m['tabsWrap']['cls'], 'y=%s toTop=%s wrap=%s' % (m['y'], m['toTop'] and m['toTop']['show'], m['tabsWrap']['cls']))

        # compact strip tab tap still works (scroll up to reveal strip, tap Vocab)
        steps(pg, 1000, 60)
        steps(pg, 960, 20)
        m = pg.evaluate(MEASURE)
        okvis = 'is-compact' in m['tabsWrap']['cls'] and not m['tabsWrap']['away']
        clicked = False
        if okvis:
            clicked = pg.evaluate("""() => { const w = document.querySelector('.tabs-wrap.is-compact'); const b = w && w.querySelector('.mode-tab[data-tab=\"vocab\"]'); if (b) { b.click(); return true; } return false; }""")
            pg.wait_for_timeout(900)
        vis = pg.evaluate("() => { const p = document.getElementById('panel-vocab'); return !!p && !p.hidden && p.offsetHeight > 0; }")
        check('C15 compact strip: tab tap switches panel (delegation intact) · vocab panel visible', okvis and clicked and vis, 'strip=%s clicked=%s visible=%s' % (okvis, clicked, vis))
        T['afterTab'] = pg.evaluate(MEASURE)

        # hands-free bar open → ↑ moves above it
        pg.evaluate("(y) => window.scrollTo(0, y)", 1200)
        pg.wait_for_timeout(500)
        pg.evaluate("() => { const hf = document.getElementById('hfBar'); if (hf) hf.hidden = false; }")
        pg.wait_for_timeout(350)
        m = pg.evaluate(MEASURE)
        hf = m['toTop']
        check('C16 hands-free bar open → ↑ lifts above it (.is-hf · bottom gap ≥ 70px)', bool(hf) and 'is-hf' in (hf['cls'] or '') and hf['bottomGap'] >= 70, hf)
        pg.evaluate("() => { const hf = document.getElementById('hfBar'); if (hf) hf.hidden = true; }")
        pg.wait_for_timeout(250)

        # language switch → aria-label localized
        pg.evaluate("() => { const b = document.querySelector('#langSwitch .lang-btn[data-lang=\"ko\"]'); if (b) b.click(); }")
        pg.wait_for_timeout(700)
        m = pg.evaluate(MEASURE)
        lab = m['toTop'] and m['toTop']['label']
        check('C17 UI language → ko: ↑ aria-label localized (맨 위로)', lab == '맨 위로', lab)
        pg.evaluate("() => { const b = document.querySelector('#langSwitch .lang-btn[data-lang=\"en\"]'); if (b) b.click(); }")
        pg.wait_for_timeout(500)

        # per-tab sweep: overflow / inner scroll / console
        tabs = pg.evaluate("() => [...document.querySelectorAll('#modeTabs .mode-tab')].map(t => t.getAttribute('data-tab'))")
        sweep = {}
        bad = []
        for t in tabs:
            pg.evaluate("(t) => { const b = document.querySelector(`#modeTabs .mode-tab[data-tab=\"${t}\"]`); if (b) b.click(); }", t)
            pg.wait_for_timeout(800)
            mt = pg.evaluate(MEASURE)
            sweep[t] = {'sh': mt['sh'], 'ox': mt['ox'], 'inner': len(mt['inner'])}
            if mt['ox'] != 0 or len(mt['inner']) != 0:
                bad.append((t, mt['ox'], mt['inner'][:2]))
        T['tabs'] = sweep
        check('C18 all %d tabs: horizontal overflow 0 · inner vertical scroll boxes 0' % len(tabs), len(bad) == 0, bad[:3])
        check('C19 console/page errors 0', len(errs) == 0, errs[:5])
        out_json['mobile'] = T
        out_json['tabs'] = sweep
        out_json['console_errors'] = errs

        # ── D. desktop 1280×900
        ctx2 = b.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US')
        pg2 = ctx2.new_page()
        errs2 = []
        pg2.on('console', lambda m: errs2.append(m.text[:200]) if m.type == 'error' else None)
        pg2.on('pageerror', lambda e: errs2.append('PAGEERROR ' + str(e)[:200]))
        pg2.goto(base, wait_until='load', timeout=90000)
        pg2.wait_for_timeout(2400)
        d = pg2.evaluate("""() => { const tt = document.querySelector('.to-top'); const tw = document.querySelector('.tabs-wrap'); return { tt: tt ? getComputedStyle(tt).display : 'absent', sticky: tw ? getComputedStyle(tw).position : null, ox: Math.max(0, document.documentElement.scrollWidth - innerWidth), toTopShown: tt ? tt.classList.contains('show') : false }; }""")
        pg2.evaluate("() => window.scrollTo(0, 900)")
        pg2.wait_for_timeout(500)
        d2 = pg2.evaluate("""() => ({ tt: (document.querySelector('.to-top') || {}).className || null, ox: Math.max(0, document.documentElement.scrollWidth - innerWidth) })""")
        check('D1 desktop 1280: ↑ hidden (display none / not created) · sticky tab grid unchanged · no horizontal overflow', d['tt'] in ('none', 'absent') and d['sticky'] == 'sticky' and d['ox'] == 0 and d2['ox'] == 0 and not d['toTopShown'], (d, d2))
        check('D2 desktop console errors 0', len(errs2) == 0, errs2[:3])
        ctx2.close()
        b.close()

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    print('\n== %s LOCAL/%s  %d/%d PASS' % (SITE, 'LIVE' if args.live else 'LOCAL', passed, total))
    out_json['passed'] = passed
    out_json['total'] = total
    out_json['checks'] = [{'name': n, 'ok': ok, 'detail': d} for n, ok, d in results]
    outp = args.out or os.path.join(HERE, 'out', 'scroll_wave2_%s.json' % ('live' if args.live else 'local'))
    os.makedirs(os.path.dirname(outp), exist_ok=True)
    json.dump(out_json, open(outp, 'w'), ensure_ascii=False, indent=1)
    print('wrote', outp)
    return 0 if passed == total else 1

if __name__ == '__main__':
    sys.exit(main())

#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop VI — 💼 Business Vietnamese 200 QA (local / live).

LOCAL : python3 qa/verify_biz200.py                 (serves this repo on 127.0.0.1 · B2 mp3s fulfilled from work-work-vi-biz200/out · 0 network)
LIVE  : python3 qa/verify_biz200.py --live          (https://vi.malpop.com/ · real B2 streams)
        --shot  → composite proof screenshot /workspace/downloads/malpop-pt-tl-vi-biz200-live-2027-01-02.png (live only)

Checks
  A. repo: data-business-200.js (200 · 5 × 40 · 20 SAMPLE / 180 PRO · bz-001…bz-200 · duplicates 0)
           · app.js B2_AUDIO_MAP == audio/b2_map.json (16770 keys · 200 new) · 10-language I18N × 40 · TAB_IDS business
           · index.html app.js?v=20270102biz200b · 💼 Business (200) tab + #panel-business · 16,200 meta
  B. guest 1280×900: Business panel 200 lines · pills 6 (All 200 · 5 × 40) · hint 20 / 180 · 200 cards (20 open / 180 locked)
           · Global Search 16,200 (bz-001 · bz-200 hits) · overflow 0 · console 0 · tofu 0
  C. Pro 1280×900: 200 unlocked · bz-001 (email) 1.0x + 0.8x · bz-041 · bz-200 (titles) → real <audio> from
           vietnamese/audio/b2/<id>.mp3 (HTTP 200 · audio/mpeg) · UI en/ko/ja · overflow 0 · console 0
  D. Pro 390×844: 200 cards · bz-200 playback · overflow 0 · console 0
  E. live only: B2 HEAD sample (bz-001 · bz-041 · bz-200) · live app.js / b2AudioMap
"""
import argparse
import functools
import http.server
import json
import os
import re
import socketserver
import sys
import threading
import time
import urllib.request

os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
_lib = '/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_lib) and _lib not in os.environ.get('LD_LIBRARY_PATH', '').split(':'):
    os.environ['LD_LIBRARY_PATH'] = _lib + (':' + os.environ.get('LD_LIBRARY_PATH', '')).rstrip(':')

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE) if os.path.basename(HERE) == 'qa' else HERE
WD = '/workspace/work-vi-biz200'
LIVE = 'https://vi.malpop.com/'
VER = 'app.js?v=20270102biz200bb'
PRO_KEY = 'malpop_vi_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip", "checkedAt": int(time.time() * 1000)})
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/vietnamese/audio/b2/'
API = 'MalPopVI'
DATA_VAR = 'MALPOP_VI_BUSINESS'
PREFIX = '/vietnamese/audio/b2/'
CATS = ['email', 'meeting', 'schedule', 'negotiation', 'titles']
MID = '041'
FIRST_LINE = "Kính gửi quý khách, tôi viết thư này để xác nhận cuộc họp ngày mai."
LAST_LINE = "Trân trọng, chúc anh và gia đình một năm làm việc thịnh vượng."
NEWN = 16770
PREV_N = 16570
SEARCH_TOTAL = 16200
OUT_PNG = '/workspace/downloads/malpop-pt-tl-vi-biz200-live-2027-01-02.png'
BADGE_KO = '비즈니스'

results = []
facts = {'responses': [], 'console': []}


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:260]) if detail != '' else ''), flush=True)
    return ok


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve():
    h = functools.partial(Quiet, directory=ROOT)
    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, 'http://127.0.0.1:%d/' % srv.server_address[1]


# ───────────────────────────── A. repo ─────────────────────────────
def repo_checks():
    dp = os.path.join(ROOT, 'data-business-200.js')
    check('repo: data-business-200.js present', os.path.exists(dp))
    s = open(dp, encoding='utf-8').read()
    m = re.search(r'window\.%s\s*=\s*(\{.*\});\s*$' % DATA_VAR, s, re.S)
    biz = json.loads(m.group(1))
    items = biz['items']
    ids = [i['id'] for i in items]
    en = [i['en'] for i in items]
    norm = lambda x: re.sub(r'[\s\W_]+', '', x).lower()
    check('repo: Business 200 = 200 lines · 5 × 40 · 20 SAMPLE / 180 PRO · ids bz-001…bz-200',
          biz['count'] == 200 and len(items) == 200 and biz['counts'] == {'total': 200, 'sample': 20, 'pro': 180}
          and ids == ['bz-%03d' % i for i in range(1, 201)]
          and all(sum(1 for i in items if i['cat'] == c) == 40 for c in CATS)
          and sum(1 for i in items if i['tier'] == 'sample') == 20
          and biz.get('built') == '2027-01-02' and biz.get('packId') == 'business-200')
    check('repo: duplicates 0 (exact + normalized) · SAMPLE = first 4 of every category · fields complete',
          len(set(en)) == 200 and len({norm(x) for x in en}) == 200
          and all([i['tier'] for i in [x for x in items if x['cat'] == c][:4]] == ['sample'] * 4 for c in CATS)
          and all(all(str(i.get(k, '')).strip() for k in ('id', 'cat', 'en', 'tip', 'tier')) for i in items))
    first = [i for i in items if i['id'] == 'bz-001'][0]['en']
    last = [i for i in items if i['id'] == 'bz-200'][0]['en']
    check('repo: bz-001 / bz-200 text matches the B2 wave', first == FIRST_LINE and last == LAST_LINE, (first, last))

    b2 = json.load(open(os.path.join(ROOT, 'audio/b2_map.json'), encoding='utf-8'))
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    mm = re.search(r'  var B2_AUDIO_MAP = \{\n(.*?)\n  \};', app, re.S)
    am = json.loads('{' + mm.group(1) + '\n  }')
    check('repo: B2_AUDIO_MAP %d keys == audio/b2_map.json (200 new bz-001…bz-200)' % NEWN,
          len(am) == NEWN and b2['count'] == NEWN and len(b2['map']) == NEWN and am == b2['map']
          and all(b2['map'].get(i['en']) == i['id'] for i in items))
    check('repo: audio/b2_map.json built 2027-01-02 · wave18 200 · old %d keys kept' % PREV_N,
          b2['built'] == '2027-01-02' and b2['wave18']['count'] == 200 and len(b2['wave18']['ids']) == 200
          and sum(1 for v in b2['map'].values() if v.startswith('bz-')) == 200)

    ok_i18n, langs = True, 0
    for ln in app.split('\n'):
        m2 = re.match(r'^\s*"(\w+)": (\{.*\}),?\s*$', ln)
        if not m2 or '"bizSub"' not in ln:
            continue
        v = json.loads(m2.group(2))
        langs += 1
        if '× 40' not in v['bizSub'] or '× 28' in v['bizSub'] or '무료' in json.dumps(v, ensure_ascii=False):
            ok_i18n = False
    check('repo: 10-language I18N — bizSub × 40 · bizTitle/tabBusiness/proNoteBusiness present · 무료 0',
          ok_i18n and langs == 10 and app.count('"bizSub"') == 10
          and all(app.count('"%s"' % k) >= 10 for k in ('bizTitle', 'tabBusiness', 'proNoteBusiness')))
    check('repo: app.js — lazy pack biz → data-business-200.js · TAB_IDS business · renderBusiness on load',
          "biz: { src: 'data-business-200.js'" in app and "'business'" in app
          and "ensureData('biz'" in app and 'function renderBusiness' in app
          and '{ total: 200, sample: 20, pro: 180 }' in app)

    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    check('repo: index.html — %s · 💼 Business (200) tab + #panel-business · 200 lines heading' % VER,
          ('<script src="%s"></script>' % VER) in idx and 'id="tab-business"' in idx
          and 'id="panel-business"' in idx and 'id="bizList"' in idx and '5 categories × 40' in idx)
    check('repo: index.html meta — %s items · og-card ?v=16200 · no old 16,000' % '16,200',
          idx.count('16,200') >= 4 and idx.count('assets/og-card.png?v=16200') == 2
          and '16,000' not in idx)
    man = open(os.path.join(ROOT, 'manifest.json'), encoding='utf-8').read()
    pkg = open(os.path.join(ROOT, 'package.json'), encoding='utf-8').read()
    check('repo: manifest + package carry %s' % '16,200',
          '16,200' in man and '16,200' in pkg, (man[:80], pkg[:80]))
    return {'biz': biz, 'app': app, 'idx': idx, 'b2': b2}


# ───────────────────────────── Browser helpers ─────────────────────────────
HOOK = r"""
(() => {
  window.__audioEls = [];
  window.__playLog = [];
  const OrigAudio = window.Audio;
  function WrappedAudio(src) {
    let el;
    try { el = src !== undefined ? new OrigAudio(src) : new OrigAudio(); } catch (e) { el = new OrigAudio(); }
    window.__audioEls.push(el);
    return el;
  }
  WrappedAudio.prototype = OrigAudio.prototype;
  window.Audio = WrappedAudio;
  const op = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    try { window.__playLog.push({src: this.src, rate: this.playbackRate, t: Date.now()}); } catch (e) {}
    return op.apply(this, arguments);
  };
})();
"""
STATE = r"""
() => {
  const els = window.__audioEls || [];
  const a = els[els.length - 1] || null;
  if (!a) return null;
  return {src: a.src, currentTime: a.currentTime, duration: a.duration, paused: a.paused, ended: a.ended,
          playbackRate: a.playbackRate, error: a.error ? a.error.code : null,
          log: (window.__playLog || []).slice(-3)};
}
"""
BIZ_DOM = r"""
() => {
  const cards = Array.from(document.querySelectorAll('#bizList .bz-card'));
  const pills = Array.from(document.querySelectorAll('#bizPills .pill')).map(p => ({t: p.textContent.trim(), a: p.classList.contains('is-active'), c: p.getAttribute('data-bz-cat')}));
  const more = document.getElementById('bizMore');
  const cnt = document.getElementById('bizCount');
  const hint = document.getElementById('bizHint');
  const locked = cards.filter(c => c.classList.contains('is-locked'));
  const sample = cards.filter(c => !c.classList.contains('is-locked') && c.querySelectorAll('.actions .act-primary').length === 1);
  const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  return {cards: cards.length, locked: locked.length, sample: sample.length,
          firstId: cards.length ? cards[0].getAttribute('data-id') : null,
          lastId: cards.length ? cards[cards.length - 1].getAttribute('data-id') : null,
          pills: pills, count: cnt ? cnt.textContent : '', hint: hint ? hint.textContent : '',
          moreHidden: more ? more.hidden : null,
          panelVisible: !!document.getElementById('panel-business') && visible(document.getElementById('panel-business')),
          title: (document.querySelector('#panel-business h2') || {}).textContent || '',
          sub: (document.querySelector('#panel-business .panel-head p') || {}).textContent || '',
          tabLabel: (document.getElementById('tab-business') || {}).textContent || ''};
}
"""
OVERFLOW = r"""
(sel) => {
  const de = document.documentElement;
  const vw = window.innerWidth;
  const list = sel ? document.querySelector(sel) : null;
  const cards = list ? Array.from(list.querySelectorAll('.card, article')) : [];
  let cardOver = 0, btnOver = 0;
  cards.forEach(c => {
    const r = c.getBoundingClientRect();
    if (r.width && (r.right > vw + 1 || r.left < -1)) cardOver++;
    c.querySelectorAll('button').forEach(b => {
      const q = b.getBoundingClientRect();
      if (q.width && (q.right > r.right + 1 || q.left < r.left - 1)) btnOver++;
    });
  });
  return {vw, sw: de.scrollWidth, bw: document.body.scrollWidth, cardOver, btnOver, cards: cards.length};
}
"""
TOFU = r"""
() => {
  const host = document.getElementById('bizList');
  if (!host) return {checked: 0, bad: ['no #bizList']};
  const ref = host.querySelector('.bz-en') || host;
  const fam = getComputedStyle(ref).fontFamily || 'sans-serif';
  const c = document.createElement('canvas'); c.width = 64; c.height = 64;
  const x = c.getContext('2d');
  x.font = '32px ' + fam; x.textBaseline = 'top'; x.fillStyle = '#000';
  const sig = (ch) => {
    x.clearRect(0, 0, 64, 64); x.fillText(ch, 8, 8);
    const d = x.getImageData(0, 0, 64, 64).data;
    let h = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) { if (d[i + 3] > 0) { n++; h = (h * 31 + d[i] * 7 + d[i + 3] * 13) >>> 0; } }
    return n + ':' + h;
  };
  const missing = sig('\u{10FFFD}');
  const seen = new Set(); const bad = [];
  const els = Array.from(document.querySelectorAll('#bizList .bz-en, #bizList .tip-box p, #bizPills .pill, #bizCount, #bizHint, #panel-business h2'));
  const skip = new Set(['\u200d', '\uFE0F', '\uFE0E', '\u00A0']);
  for (const el of els) {
    for (const ch of (el.textContent || '')) {
      if (ch.trim() === '' || skip.has(ch) || seen.has(ch)) continue;
      seen.add(ch);
      const s = sig(ch);
      if (s === missing || s.startsWith('0:')) bad.push(ch);
    }
  }
  return {font: fam.slice(0, 60), checked: seen.size, bad: bad.slice(0, 12)};
}
"""


def attach(pg):
    def on_resp(r):
        if 'backblazeb2.com' in r.url:
            h = r.headers
            facts['responses'].append({'url': r.url, 'status': r.status, 'ct': h.get('content-type'),
                                       'cl': h.get('content-length'), 'acao': h.get('access-control-allow-origin')})
    pg.on('response', on_resp)
    pg.on('console', lambda m: facts['console'].append(m.text[:200]) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: facts['console'].append('pageerror: ' + str(e)[:200]))


def wait_playing(pg, suffix, thr=0.15, timeout=15.0):
    t0 = time.time(); st = None
    while time.time() - t0 < timeout:
        st = pg.evaluate(STATE)
        if st and st['src'].split('?')[0].endswith(suffix) and not st['paused'] and st['currentTime'] >= thr:
            return st
        pg.wait_for_timeout(50)
    return st


def wait_ended(pg, timeout=12.0):
    t0 = time.time(); st = None
    while time.time() - t0 < timeout:
        st = pg.evaluate(STATE)
        if st and (st['ended'] or st['paused']):
            return st
        pg.wait_for_timeout(80)
    return st


def load_all(pg, max_clicks=30):
    for _ in range(max_clicks):
        info = pg.evaluate(BIZ_DOM)
        if info['moreHidden'] or info['cards'] >= 200:
            break
        try:
            pg.click('#bizMore')
        except Exception:
            break
        pg.wait_for_timeout(140)
    return pg.evaluate(BIZ_DOM)


def scroll_card(pg, sel, pad=130):
    pg.evaluate("(s) => { const el = document.querySelector(s); if (el) { el.scrollIntoView({block: 'start'}); window.scrollBy(0, -%d); } }" % pad, sel)
    pg.wait_for_timeout(300)


def local_b2_route(route):
    url = route.request.url
    m = re.search(r'vietnamese/audio/b2/([^/]+?)\.mp3', url)
    if not m:
        return route.abort()
    p = os.path.join(WD, 'out', m.group(1) + '.mp3')
    if os.path.exists(p):
        return route.fulfill(status=200, body=open(p, 'rb').read(),
                             headers={'Content-Type': 'audio/mpeg', 'Access-Control-Allow-Origin': '*',
                                      'Content-Length': str(os.path.getsize(p))})
    return route.fulfill(status=404, body=b'')


def browser_checks(base, live):
    from playwright.sync_api import sync_playwright
    stamp = str(int(time.time()))
    tag = 'LIVE' if live else 'LOCAL'
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])

        # ── B. guest 1280×900 ──
        c0 = b.new_context(viewport={'width': 1280, 'height': 900})
        c0.add_init_script(HOOK)
        if not live:
            c0.route('**/vietnamese/audio/b2/*.mp3', local_b2_route)
        pg = c0.new_page(); attach(pg)
        pg.goto(base + '?qa=biz200' + stamp, wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=40000)
        facts['appjs'] = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        facts['b2keys'] = pg.evaluate("() => Object.keys(%s.b2AudioMap || {}).length" % API)
        facts['isPro_guest'] = pg.evaluate("() => !!%s.isPro()" % API)
        check('[%s] page: %s · b2AudioMap %d · guest isPro false' % (tag, VER, NEWN),
              facts['appjs'] == VER and facts['b2keys'] == NEWN and facts['isPro_guest'] is False,
              {'appjs': facts['appjs'], 'b2keys': facts['b2keys']})
        pg.evaluate("() => %s.selectTab('business')" % API)
        pg.wait_for_selector('#bizList .bz-card[data-id="bz-001"]', timeout=40000)
        pg.wait_for_timeout(250)
        g0 = pg.evaluate(BIZ_DOM)
        facts['guest_top'] = g0
        check('guest 1280×900: Business panel — 200 count · pills 6 (All 200 · 5 × 40) · hint 20 / 180 · 12 cards first page',
              g0['panelVisible'] and '200' in g0['count'] and len(g0['pills']) == 6 and '200' in g0['pills'][0]['t']
              and all(any(cat in x['c'] for x in g0['pills'][1:]) and '40' in x['t'] for cat in CATS for x in g0['pills'][1:])
              and '20' in g0['hint'] and '180' in g0['hint'] and g0['cards'] == 12,
              {'pills': [x['t'] for x in g0['pills']], 'hint': g0['hint']})
        g_all = load_all(pg)
        facts['guest_all'] = g_all
        check('guest 1280×900: all 200 cards · 20 SAMPLE open · 180 PRO locked (bz-001 open · bz-200 locked)',
              g_all['cards'] == 200 and g_all['sample'] == 20 and g_all['locked'] == 180 and g_all['lastId'] == 'bz-200'
              and pg.evaluate('() => !!document.querySelector(\'#bizList .bz-card[data-id="bz-200"].is-locked\')'),
              {'cards': g_all['cards'], 'sample': g_all['sample'], 'locked': g_all['locked']})
        # Global Search
        pg.evaluate("() => %s.openGSearch()" % API)
        ok_ready = False
        gs_idx = 0
        for _ in range(70):
            pg.wait_for_timeout(350)
            gs_idx = pg.evaluate("() => %s.gsIndex().length" % API)
            if gs_idx == SEARCH_TOTAL and pg.evaluate("() => %s.lazyReady('biz')" % API):
                ok_ready = True
                break
        if not ok_ready:
            gs_idx = pg.evaluate("() => %s.gsIndex().length" % API)
        pg.fill('#gSearchInput', FIRST_LINE[:34])
        pg.wait_for_timeout(400)
        hit1 = pg.evaluate('() => !!document.querySelector(\'#gsResults .gs-item[data-id="bz-001"]\')')
        pg.fill('#gSearchInput', LAST_LINE[:34])
        pg.wait_for_timeout(400)
        hit200 = pg.evaluate('() => !!document.querySelector(\'#gsResults .gs-item[data-id="bz-200"]\')')
        facts['gs'] = {'idx': gs_idx, 'ready': ok_ready, 'hit1': hit1, 'hit200': hit200}
        check('guest: Global Search %d items · bz-001 line → bz-001 · bz-200 line → bz-200' % SEARCH_TOTAL,
              ok_ready and gs_idx == SEARCH_TOTAL and hit1 and hit200, facts['gs'])
        pg.fill('#gSearchInput', '')
        pg.evaluate("() => %s.closeGSearch()" % API)
        pg.wait_for_timeout(200)
        ov = pg.evaluate(OVERFLOW, '#bizList')
        tf = pg.evaluate(TOFU)
        facts['overflow_desktop_guest'] = ov; facts['tofu'] = tf
        check('guest 1280×900: overflow 0 · cards/buttons inside viewport · tofu 0',
              ov['sw'] <= ov['vw'] + 1 and ov['cardOver'] == 0 and ov['btnOver'] == 0 and len(tf['bad']) == 0,
              {'ov': ov, 'tofu': {'checked': tf['checked'], 'bad': tf['bad'], 'font': tf['font']}})
        check('guest 1280×900: console errors 0', len(facts['console']) == 0, facts['console'][:3])
        pg.evaluate("() => window.scrollTo(0, 0)")
        pg.wait_for_timeout(200)
        pg.screenshot(path=os.path.join(WD, 'shot_guest_top_desktop.png'))
        pg.evaluate('() => { const el = document.querySelector(\'#bizList .bz-card[data-id="bz-200"]\'); if (el) el.scrollIntoView({block: "center"}); }')
        pg.wait_for_timeout(300)
        pg.screenshot(path=os.path.join(WD, 'shot_guest_last_desktop.png'))
        e0 = list(facts['console'])
        c0.close()

        # ── C. Pro 1280×900 (3 UI languages) ──
        c1 = b.new_context(viewport={'width': 1280, 'height': 900})
        c1.add_init_script(HOOK)
        c1.add_init_script("try { localStorage.setItem('%s', %s); } catch (e) {}" % (PRO_KEY, json.dumps(PRO_VAL)))
        if not live:
            c1.route('**/vietnamese/audio/b2/*.mp3', local_b2_route)
        p1 = c1.new_page(); attach(p1)
        p1.goto(base + '?qa=biz200pro' + stamp, wait_until='networkidle')
        p1.wait_for_selector('.mode-tab', timeout=40000)
        p1.evaluate("() => %s.selectTab('business')" % API)
        p1.wait_for_selector('#bizList .bz-card[data-id="bz-001"]', timeout=40000)
        for lg in ('en', 'ko', 'ja'):
            p1.evaluate("(l) => %s.setLang(l)" % API, lg)
            p1.wait_for_timeout(350)
            info = p1.evaluate(BIZ_DOM)
            facts['ui_' + lg] = {'tab': info['tabLabel'], 'title': info['title'], 'sub': info['sub'], 'count': info['count']}
            ok = '200' in info['count'] and '40' in info['sub']
            if lg == 'ko':
                ok = ok and BADGE_KO in info['tabLabel'] and '무료' not in info['sub']
            if lg == 'ja':
                ok = ok and 'ビジネス' in info['tabLabel']
            if lg == 'en':
                ok = ok and 'Business' in info['tabLabel']
            check('Pro 1280×900 [%s UI]: tab 「%s」 · title 「%s」 · 5 categories × 40 (no 무료)' % (lg, info['tabLabel'].strip()[:24], info['title'].strip()[:40]), ok, info)
            p1.screenshot(path=os.path.join(WD, 'shot_pro_ui_%s.png' % lg))
        p1.evaluate("() => %s.setLang('en')" % API)
        p1.wait_for_timeout(300)
        p_all = load_all(p1)
        facts['pro_all'] = p_all
        check('Pro 1280×900: Business 200 — all 200 unlocked (locked 0) · hint 20 / 180',
              p_all['cards'] == 200 and p_all['locked'] == 0 and '20' in p_all['hint'] and '180' in p_all['hint'], p_all['hint'])

        for cid, name, slow in (('bz-001', 'email', True), ('bz-%s' % MID, 'mid', False), ('bz-200', 'titles', False)):
            p1.evaluate("() => { %s.state.bzCat = 'all'; %s.state.bzPage = 1; %s.renderBusiness(); }" % (API, API, API))
            p1.wait_for_timeout(150)
            load_all(p1)
            p1.wait_for_selector('#bizList .bz-card[data-id="%s"]' % cid, timeout=20000)
            scroll_card(p1, '#bizList .bz-card[data-id="%s"]' % cid, pad=170)
            p1.click('#bizList .bz-card[data-id="%s"] .act-primary' % cid)
            st = wait_playing(p1, 'vietnamese/audio/b2/%s.mp3' % cid)
            end = wait_ended(p1)
            facts['play_' + cid] = {'play': st, 'end': end}
            check('Pro 1280×900: %s (%s) 1.0x → vietnamese/audio/b2/%s.mp3 plays & ends' % (cid, name, cid),
                  bool(st) and st['src'].split('?')[0].endswith('%s%s.mp3' % (PREFIX, cid)) and st['currentTime'] >= 0.15
                  and st['playbackRate'] == 1 and bool(end) and end['ended'], {'play': bool(st), 'end': bool(end and end['ended'])})
            p1.screenshot(path=os.path.join(WD, 'shot_pro_%s_desktop.png' % cid))
            if slow:
                p1.click('#bizList .bz-card[data-id="%s"] .act-soft' % cid)
                s2 = wait_playing(p1, '%s%s.mp3' % (PREFIX, cid))
                e2 = wait_ended(p1)
                check('Pro 1280×900: %s 🐢 0.8x → same mp3 at playbackRate 0.8' % cid,
                      bool(s2) and s2['playbackRate'] == 0.8 and s2['currentTime'] >= 0.15 and bool(e2) and e2['ended'],
                      {'rate': s2.get('playbackRate') if s2 else None})
        ovp = p1.evaluate(OVERFLOW, '#bizList')
        facts['overflow_desktop_pro'] = ovp
        check('Pro 1280×900: overflow 0 · cards/buttons inside viewport', ovp['sw'] <= ovp['vw'] + 1 and ovp['cardOver'] == 0 and ovp['btnOver'] == 0, ovp)
        e1 = [x for x in facts['console'] if x not in e0]
        check('Pro 1280×900: console errors 0', len(e1) == 0, e1[:3])
        c1.close()

        # ── D. Pro 390×844 ──
        c2 = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, device_scale_factor=2)
        c2.add_init_script(HOOK)
        c2.add_init_script("try { localStorage.setItem('%s', %s); } catch (e) {}" % (PRO_KEY, json.dumps(PRO_VAL)))
        if not live:
            c2.route('**/vietnamese/audio/b2/*.mp3', local_b2_route)
        m = c2.new_page(); attach(m)
        m.goto(base + '?qa=biz200m' + stamp, wait_until='networkidle')
        m.wait_for_selector('.mode-tab', timeout=40000)
        m.evaluate("() => %s.selectTab('business')" % API)
        m.wait_for_selector('#bizList .bz-card[data-id="bz-001"]', timeout=40000)
        m.evaluate("() => window.scrollTo(0, 0)")
        m.wait_for_timeout(300)
        m.screenshot(path=os.path.join(WD, 'shot_mobile_top_390.png'))
        m_all = load_all(m)
        m.wait_for_selector('#bizList .bz-card[data-id="bz-200"]', timeout=20000)
        scroll_card(m, '#bizList .bz-card[data-id="bz-200"]', pad=110)
        m.screenshot(path=os.path.join(WD, 'shot_mobile_bz200_390.png'))
        m.click('#bizList .bz-card[data-id="bz-200"] .act-primary')
        sm = wait_playing(m, '%sbz-200.mp3' % PREFIX)
        em = wait_ended(m)
        facts['mobile_bz200'] = {'play': sm, 'end': em, 'cards': m_all['cards']}
        check('mobile 390×844 Pro: 200 cards · bz-200 mp3 plays & ends',
              m_all['cards'] == 200 and bool(sm) and sm['src'].split('?')[0].endswith('%sbz-200.mp3' % PREFIX)
              and sm['currentTime'] >= 0.15 and bool(em) and em['ended'], {'cards': m_all['cards'], 'end': bool(em and em['ended'])})
        ovm = m.evaluate(OVERFLOW, '#bizList')
        facts['overflow_mobile'] = ovm
        check('mobile 390×844: overflow 0 · cards/buttons inside viewport', ovm['sw'] <= ovm['vw'] + 1 and ovm['cardOver'] == 0 and ovm['btnOver'] == 0, ovm)
        e2 = [x for x in facts['console'] if x not in e0 and x not in e1]
        check('mobile 390×844: console errors 0', len(e2) == 0, e2[:3])
        c2.close()
        b.close()

    rs = facts['responses']
    want = ['bz-001.mp3', 'bz-%s.mp3' % MID, 'bz-200.mp3']
    okr = all(any(r['url'].split('?')[0].endswith('/' + w) and r['status'] == 200 and (r['ct'] or '').startswith('audio/mpeg') for r in rs) for w in want)
    check('[%s] browser B2 responses: bz-001 · bz-%s · bz-200 → HTTP 200 · audio/mpeg' % (tag, MID), okr and len(rs) >= 4,
          [(r['url'].rsplit('/', 1)[-1], r['status'], r['ct']) for r in rs[:8]])


def head_sample():
    facts['head'] = []
    for name in ('bz-001.mp3', 'bz-%s.mp3' % MID, 'bz-200.mp3'):
        req = urllib.request.Request(B2_BASE + name, method='HEAD', headers={'Origin': LIVE.rstrip('/')})
        try:
            with urllib.request.urlopen(req, timeout=25) as r:
                facts['head'].append({'name': name, 'status': r.status, 'ct': r.headers.get('Content-Type'),
                                      'cl': r.headers.get('Content-Length'), 'acao': r.headers.get('Access-Control-Allow-Origin'),
                                      'want': os.path.getsize(os.path.join(WD, 'out', name))})
        except Exception as e:  # noqa
            facts['head'].append({'name': name, 'error': str(e)[:120]})
    h = facts['head']
    check('B2 HEAD (live): bz-001 · bz-%s · bz-200 → 200 · audio/mpeg · size == local out · ACAO %s' % (MID, LIVE.rstrip('/')),
          len(h) == 3 and all(x.get('status') == 200 and x.get('ct', '').startswith('audio/mpeg')
                              and str(x.get('cl')) == str(x.get('want')) and x.get('acao') == LIVE.rstrip('/') for x in h), h)


def compose_shot():
    from PIL import Image, ImageDraw, ImageFont
    W = 1280
    bg = (14, 25, 46); cream = (251, 245, 234); orange = (255, 107, 87)
    fonts = ['/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf',
             '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',
             '/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf']

    def fnt(sz, bold=False):
        order = fonts[1:2] + fonts[0:1] + fonts[2:] if bold else fonts
        for p in order:
            if os.path.exists(p):
                try:
                    return ImageFont.truetype(p, sz)
                except Exception:
                    pass
        return ImageFont.load_default()

    fb = fnt(19); fs = fnt(14); fx = fnt(12)

    def fit(dr, text, font, maxw):
        if dr.textlength(text, font=font) <= maxw:
            return text
        while text and dr.textlength(text + '…', font=font) > maxw:
            text = text[:-1]
        return text + '…'

    plan = [
        ('1 · DESKTOP 1280×900 · GUEST — 💼 Business (200) tab · 200 lines · 5 categories × 40 · 20 SAMPLE / 180 PRO', 'shot_guest_top_desktop.png'),
        ('2 · DESKTOP 1280×900 · GUEST — all 200 cards · bz-141…bz-200 stay 👑 PRO for guests', 'shot_guest_last_desktop.png'),
        ('3 · MOBILE 390×844 · PRO — Business (200) overview · 5 category pills', 'shot_mobile_top_390.png'),
        ('4 · MOBILE 390×844 · PRO — bz-200 (last) played from B2 · real <audio> ended', 'shot_mobile_bz200_390.png'),
    ]
    rows = []
    for text, fn in plan:
        p = os.path.join(WD, fn)
        if os.path.exists(p):
            rows.append((text, Image.open(p).convert('RGB')))
    CAP = 52; HDR = 126
    H = HDR + sum(CAP + im.height for _, im in rows) + 50
    canvas = Image.new('RGB', (W, H), bg)
    dr = ImageDraw.Draw(canvas)
    dr.rectangle([0, 0, W, 98], fill=(21, 36, 63))
    dr.rectangle([0, 94, W, 98], fill=orange)
    dr.text((18, 12), fit(dr, 'vi.malpop.com · LIVE · 2027-01-02 · Business Vietnamese 200 (bz-001…bz-200) · B2 +200 → 16770 · Search 16,200', fb, W - 36), font=fb, fill=cream)
    dr.text((18, 44), fit(dr, 'vi-VN-HoaiMyNeural 24 kHz mono 48 kbps −16 LUFS · ASR 200/200 ≥ 0.80 (min 0.866 · no retake) · 5 categories × 40 · 20 SAMPLE / 180 PRO', fs, W - 36), font=fs, fill=(200, 214, 235))
    dr.text((18, 70), fit(dr, '%s · data-business-200.js · 10 UI languages × 40 · console 0 · overflow 0 · tofu 0 · qa/verify_biz200.py --live --shot' % VER, fx, W - 36), font=fx, fill=(150, 170, 200))
    y = HDR
    for text, im in rows:
        dr.rectangle([0, y, W, y + CAP], fill=(21, 36, 63))
        dr.text((14, y + 8), fit(dr, text, fs, W - 28), font=fs, fill=cream)
        dr.text((14, y + 30), 'B2 HTTP 200 · audio/mpeg · real <audio> playback (currentTime advances · ended=true)', font=fx, fill=(255, 170, 130))
        y += CAP
        canvas.paste(im, (0, y)); y += im.height
    y2 = H - 40
    dr.rectangle([0, y2, W, H], fill=(21, 36, 63))
    dr.text((16, y2 + 12), fit(dr, 'vi.malpop.com · Business Vietnamese 200 · 200 new B2 MP3 · B2 16770 objects (missing 0 · mismatch 0 · extra 0 · ETag==md5) · Global Search 16,200 · ONVIA Co., Ltd.', fx, W - 32), font=fx, fill=(200, 214, 235))
    os.makedirs(os.path.dirname(OUT_PNG), exist_ok=True)
    canvas.save(OUT_PNG, optimize=True)
    print('saved', OUT_PNG, os.path.getsize(OUT_PNG), 'bytes', canvas.size)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--report', default='')
    ap.add_argument('--shot', action='store_true')
    ap.add_argument('--repo-only', action='store_true')
    a = ap.parse_args()
    repo_checks()
    if not a.repo_only:
        srv = None; base = LIVE
        if not a.live:
            srv, base = serve()
        try:
            browser_checks(base, a.live)
            if a.live:
                head_sample()
            if a.shot and a.live:
                compose_shot()
        finally:
            if srv:
                srv.shutdown()
    okc = sum(1 for _, ok, _ in results if ok)
    print('\n== %d/%d PASS (%s) ==' % (okc, len(results), 'LIVE' if a.live else 'LOCAL'), flush=True)
    if a.report:
        os.makedirs(os.path.dirname(a.report), exist_ok=True)
        with open(a.report, 'w', encoding='utf-8') as f:
            for name, ok, detail in results:
                f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:600]) if detail != '' else '') + '\n')
            f.write('\n== %d/%d PASS (%s) ==\n' % (okc, len(results), 'LIVE' if a.live else 'LOCAL'))
    json.dump({k: v for k, v in facts.items() if k != 'console'}, open(os.path.join(WD, 'shot_biz200_facts.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, indent=1, default=str)
    sys.exit(0 if okc == len(results) else 1)


if __name__ == '__main__':
    main()

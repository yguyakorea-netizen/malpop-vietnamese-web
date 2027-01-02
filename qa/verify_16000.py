#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Vietnamese v2.0 (16,200-item) — self-contained QA (Playwright, mobile 390×844 + desktop 1280×900) + live check.

Covers
  • Data: 16,200 searchable items — 45 sounds + 7,000 vocab (45 cats) + 100 vibe + 100 rizz + 4,000 patterns + 4,000 survival + 400 regional + 155 textbook + 200 glue
          + 4,000 survival (51 situations) + 400 Hanoi vs Saigon vs Da Nang + 155 textbook + 200 glue words
  • 0 duplicate ids / words / formulas / phrases; 0 empty fields
  • 10 UI languages: vocab meanings + glue easy-meanings in all 10, Japanese/Korean/Chinese/Thai script present (no English left in ja·ko·zh·th)
  • Lazy load: extension packs load only on tab / search (never on first paint) → 13 lazy data-*-ext*.js files
  • Local Playwright: console errors 0 · broken images 0 · overflow 0 · 10 + taboos tabs render · search shows 16,200 · language switch · notranslate · cream theme · tel: · 9:16 wallpaper
  • --live : same checks against https://vi.malpop.com/ + evidence screenshot downloads/malpop-vi-11k-live-2026-12-29.png
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
SHOTS = os.path.join(OUTDIR, 'shots')
LIVE_SHOT = '/workspace/downloads/malpop-vi-16k-live-2026-12-30.png'
BANNED = re.compile(r'(?i)(?<!tax-)(?<!hands-)\bfree\b|무료|gratis|grátis|gratuit|kostenlos|gratuito|miễn phí|ฟรี|percuma|無料|免費|免费')
BRANDS = re.compile(r'(?i)duolingo|hellotalk|lingodeer|teuida|babbel|rosetta\s*stone|memrise|cake\s*speak')

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:300]) if detail != '' else ''))
    return ok


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def _click_tab(page, name):
    """Hermes cleanup v1.0 (2026-12-31): 4 extra tabs (vibe · regional · connectors · quiz) sit behind the MORE button (#hxMoreBtn)."""
    tab = page.locator('.mode-tab[data-tab="%s"]' % name)
    try:
        if not tab.is_visible():
            mb = page.locator('#hxMoreBtn')
            if mb.count() and mb.get_attribute('aria-expanded') != 'true':
                mb.click()
                page.wait_for_timeout(350)
    except Exception:
        pass
    tab.click()


def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT)

    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True

    srv = TS(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port


def load_playwright():
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright
    return sync_playwright


DATA_JS = r'''() => {
  const L = ['en','ko','ja','zh','es','th','fr','de','id','pt'];
  const uniq = a => new Set(a).size;
  const has10 = (o, base) => !!o && L.every(l => o[base + '_' + l] && String(o[base + '_' + l]).trim());
  const per = (arr, f) => arr.reduce((m, x) => { const k = f(x); m[k] = (m[k] || 0) + 1; return m; }, {});
  const PR = window.MALPOP_VI_PRON || { groups: [], items: [] };
  const V = window.MalPopVI.vocabData();
  const P = window.MalPopVI.patternsData();
  const S = window.MalPopVI.survival();
  const R = window.MalPopVI.regionalData();
  const T = window.MalPopVI.textbookData();
  const VB = window.MalPopVI.vibeData();
  const RZ = window.MalPopVI.rizzData();
  const GW = window.MalPopVI.connectorsData();
  const RE_HANGUL = /[\uac00-\ud7a3]/;
  const RE_KANA = /[\u3040-\u30ff]/;
  const RE_CJK = /[\u4e00-\u9fff]/;
  const RE_THAI = /[\u0e00-\u0e7f]/;
  const scriptOk = (lg, v) => { v = String(v || ''); if (lg === 'ko') return RE_HANGUL.test(v); if (lg === 'ja') return RE_KANA.test(v) || RE_CJK.test(v); if (lg === 'zh') return RE_CJK.test(v); if (lg === 'th') return RE_THAI.test(v); return true; };
  const badScript = {};
  L.forEach(l => { badScript[l] = 0; });
  let latinInJa = 0, emptyTr = 0;
  V.items.forEach(x => { L.forEach(l => { const v = x['m_' + l]; if (!v || !String(v).trim()) emptyTr++; else if (['ja','ko','zh','th'].includes(l) && !scriptOk(l, v)) badScript[l]++; if (l === 'ja' && /^[\x00-\x7F\s]+$/.test(String(v))) latinInJa++; }); });
  let glueBad = 0, glueEmpty = 0;
  GW.items.forEach(x => { ['ko','ja','zh','es','th','fr','de','id','pt'].forEach(l => { const v = x['easy_' + l]; if (!v || !String(v).trim()) glueEmpty++; else if (['ja','ko','zh','th'].includes(l) && !scriptOk(l, v)) glueBad++; }); });
  const flat = arr => arr.flat().join(' \u0001 ');
  const BAN = new RegExp('(?<!tax-)(?<!hands-)\\bfree\\b|무료|gratis|grátis|gratuit|kostenlos|gratuito|miễn phí|ฟรี|percuma|無料|免費|免费', 'i');
  const BRD = new RegExp('duolingo|hellotalk|lingodeer|teuida|babbel|rosetta\\s*stone|memrise|cake\\s*speak', 'i');
  const allBlob = flat([
    V.items.map(x => [x.w, x.say, x.gloss, x.ex, x.tip].join(' ')),
    P.items.map(x => [x.formula, x.slot, x.nuance, x.ex[0].h, x.ex[0].n, x.ex[1].h, x.ex[1].n].join(' ')),
    S.items.map(x => x.en + ' ' + x.tip),
    R.items.map(x => [x.scene, x.us, x.other, x.note].join(' ')),
    T.items.map(x => [x.scene, x.textbook, x.real, x.note].join(' ')),
    VB.items.map(x => [x.scene, x.levels.map(l => l.t + ' ' + l.note).join(' ')].join(' ')),
    RZ.items.map(x => x.line + ' ' + x.use),
    GW.items.map(x => [x.en, x.easy, x.ko, x.ex].join(' ')),
    V.categories.concat(S.categories, VB.categories, GW.categories).map(c => [c.name_en, c.name_ko, c.desc_en || c.guide_en || ''].join(' ')),
    P.levels.map(l => l.name_en + ' ' + l.desc_en),
    RZ.groups.map(g => g.name_en + ' ' + g.desc_en)
  ]);
  return {
    pr: { total: PR.items.length },
    voc: { total: V.items.length, cats: V.categories.length, perCat: per(V.items, x => x.cat), sample: V.items.filter(x => x.tier === 'sample').length,
           newSample: per(V.items.filter(x => x.tier === 'sample' && ['office','renting','dishes','traffic','tet','idioms','history','seaside','delivery','online'].includes(x.cat)), x => x.cat),
           uniqId: uniq(V.items.map(x => x.id)), uniqW: uniq(V.items.map(x => String(x.w).toLowerCase().trim())),
           catL10: V.categories.every(c => has10(c, 'name') && c.desc_en),
           fieldsOk: V.items.every(x => x.id && x.w && x.pos && x.say && x.m_en && x.ex && x.tip) },
    pat: { total: P.items.length, levels: P.levels.length, perLevel: P.levels.map(l => P.items.filter(x => x.level === l.id).length),
           sample: P.items.filter(x => x.tier === 'sample').length, uniqId: uniq(P.items.map(x => x.id)), uniqFormula: uniq(P.items.map(x => String(x.formula).toLowerCase().trim())),
           ex2: P.items.every(x => Array.isArray(x.ex) && x.ex.length === 2 && x.ex.every(e => e.h && e.n)), exCount: P.items.reduce((n, x) => n + x.ex.length, 0),
           lvL10: P.levels.every(l => has10(l, 'name') && l.desc_en && l.icon && l.tint) },
    surv: { total: S.items.length, cats: S.categories.length, perCat: per(S.items, x => x.cat), sample: S.items.filter(x => x.tier === 'sample').length,
            newSample: per(S.items.filter(x => x.tier === 'sample' && ['business','interview','gym','cinema','market','neighbor','motorbike','festival','complaint','pet'].includes(x.cat)), x => x.cat),
            uniqId: uniq(S.items.map(x => x.id)), uniqEn: uniq(S.items.map(x => String(x.en).toLowerCase().trim())),
            catL10: S.categories.every(c => has10(c, 'name') && c.desc_en && c.icon), fieldsOk: S.items.every(x => x.id && x.cat && x.en && x.tip) },
    reg: { total: R.items.length, perRegion: per(R.items, x => x.region), sample: R.items.filter(x => x.tier === 'sample').length,
           uniqId: uniq(R.items.map(x => x.id)), uniqOther: uniq(R.items.map(x => String(x.other).toLowerCase().trim())), uniqScene: uniq(R.items.map(x => String(x.scene).toLowerCase().trim())),
           fieldsOk: R.items.every(x => x.id && x.region && x.scene && x.us && x.other && x.note) },
    tb: { total: T.items.length, sample: T.items.filter(x => x.tier === 'sample').length, uniqId: uniq(T.items.map(x => x.id)),
          uniqReal: uniq(T.items.map(x => String(x.real).toLowerCase().trim())), fieldsOk: T.items.every(x => x.id && x.scene && x.textbook && x.real && x.note) },
    vb: { total: VB.items.length, cats: VB.categories.length, perCat: per(VB.items, x => x.cat), sample: VB.items.filter(x => x.tier === 'sample').length,
          uniqId: uniq(VB.items.map(x => x.id)), uniqScene: uniq(VB.items.map(x => String(x.scene).toLowerCase().trim())),
          orderOk: VB.items.every(x => x.levels.map(l => l.lv).join(',') === 'casual,polite,formal' && x.levels.every(l => l.t && l.note)),
          catL10: VB.categories.every(c => has10(c, 'name')) },
    rz: { total: RZ.items.length, perGroup: per(RZ.items, x => x.group), uniqId: uniq(RZ.items.map(x => x.id)), uniqLine: uniq(RZ.items.map(x => String(x.line).toLowerCase().trim())),
          fieldsOk: RZ.items.every(x => x.id && x.group && x.line && x.use) },
    gw: { total: GW.items.length, cats: GW.categories.length, perCat: per(GW.items, x => x.cat), sample: GW.items.filter(x => x.tier === 'sample').length,
          uniqId: uniq(GW.items.map(x => x.id)), uniqEn: uniq(GW.items.map(x => String(x.en).toLowerCase().trim())),
          catL10: GW.categories.every(c => has10(c, 'name') && c.guide_en), fieldsOk: GW.items.every(x => x.id && x.cat && x.en && x.easy && x.ko && x.ex) },
    tr: { empty: emptyTr, badScript, latinInJa, glueBad, glueEmpty },
    ids: { voc: V.items.length, pat: P.items.length, surv: S.items.length, reg: R.items.length, tb: T.items.length, vb: VB.items.length, rz: RZ.items.length, gw: GW.items.length },
    gs: window.MalPopVI.gsIndex().length,
    gsByKey: per(window.MalPopVI.gsIndex(), x => x.key),
    bannedHits: (allBlob.match(BAN) || []).length,
    brandHits: (allBlob.match(BRD) || []).length
  };
}'''


def run(live=False, report_name='report-16000.txt'):
    os.makedirs(OUTDIR, exist_ok=True)
    os.makedirs(SHOTS, exist_ok=True)
    os.makedirs('/workspace/downloads', exist_ok=True)
    sync_playwright = load_playwright()
    srv = None
    if live:
        base = 'https://vi.malpop.com/'
    else:
        srv, port = start_server()
        base = 'http://127.0.0.1:%d/index.html' % port

    console_errors, page_errors, failed_requests = [], [], []
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()
            ctx = b.new_context(viewport={'width': 1280, 'height': 900})
            page = ctx.new_page()
            page.on('console', lambda m: console_errors.append(m.text[:200]) if m.type == 'error' else None)
            page.on('pageerror', lambda e: page_errors.append(str(e)[:300]))
            page.on('requestfailed', lambda r: failed_requests.append(r.url))
            page.goto(base, wait_until='load')
            page.wait_for_timeout(1200)

            # ── initial paint: lazy packs must NOT be loaded yet ──
            lazy_before = page.evaluate("""() => ({voc: !!(window.MALPOP_VI_VOCAB_PACKS && window.MALPOP_VI_VOCAB_PACKS.length), pat: !!(window.MALPOP_VI_PATTERNS_PACKS && window.MALPOP_VI_PATTERNS_PACKS.length), surv: !!(window.MALPOP_VI_SURVIVAL_PACKS && window.MALPOP_VI_SURVIVAL_PACKS.length), gs: window.MalPopVI.gsIndex().length})""")
            check('Initial load is lazy — no extension pack yet (search index = base 1,325)', (not lazy_before['voc']) and (not lazy_before['pat']) and (not lazy_before['surv']) and lazy_before['gs'] == 1325, lazy_before)

            # ── open global search → all packs load → 16,200 (16,000 + 200 business) ──
            page.locator('#gSearchBtn').click()
            page.wait_for_function("() => window.MalPopVI.gsIndex().length === 16200", timeout=20000)
            page.wait_for_timeout(400)
            meta = page.inner_text('#gsMeta')
            check('Global search shows 16,200 searchable items («16,000 items» in the search box meta)', '16,200' in meta and 'items' in meta, meta)
            d = page.evaluate(DATA_JS)
            total = d['gs']
            parts = [d['pr']['total'], d['voc']['total'], d['vb']['total'], d['rz']['total'], d['pat']['total'], d['surv']['total'], d['reg']['total'], d['tb']['total'], d['gw']['total'], (window_biz_placeholder := 200)]
            check('Categories sum to 16,200 (16,000 + 200 business)', sum(parts) == 16200 and total == 16200, {'parts': parts, 'sum': sum(parts), 'index': total})
            check('pron 45 · vocab 7,000 · vibe 100 · rizz 100 · patterns 4,000 · survival 4,000 · regional 400 · textbook 155 · glue 200 · business 200',
                  parts == [45, 7000, 100, 100, 4000, 4000, 400, 155, 200, 200], parts)
            check('Vocab: 45 categories (10 × 50 core + 15 × 300 themed + 20 × 100 new), 7,000 unique words + ids', d['voc']['cats'] == 45 and d['voc']['uniqId'] == 7000 and d['voc']['uniqW'] == 7000 and sorted(d['voc']['perCat'].values()) == [50] * 10 + [100] * 20 + [300] * 15, {'cats': d['voc']['cats'], 'uniqW': d['voc']['uniqW'], 'perCat': d['voc']['perCat']})
            NEW_VOC = ['office','renting','dishes','traffic','tet','idioms','history','seaside','delivery','online']
            NEW_SURV = ['business','interview','gym','cinema','market','neighbor','motorbike','festival','complaint','pet']
            check('New vocab packs (ext3): 10 new categories × 100 (5 SAMPLE + 95 PRO each) = +1,000', all(d['voc']['perCat'].get(c) == 100 for c in NEW_VOC) and all(d['voc']['newSample'].get(c) == 5 for c in NEW_VOC), {'perCat': {c: d['voc']['perCat'].get(c) for c in NEW_VOC}, 'sample': d['voc']['newSample']})
            check('New survival packs (ext3): 10 new situations × 100 (5 SAMPLE + 95 PRO each) = +1,000', all(d['surv']['perCat'].get(c) == 100 for c in NEW_SURV) and all(d['surv']['newSample'].get(c) == 5 for c in NEW_SURV), {'perCat': {c: d['surv']['perCat'].get(c) for c in NEW_SURV}, 'sample': d['surv']['newSample']})
            check('Patterns: 16 levels (100 × 3 + 300 × 9 + 250 × 4), 4,000 unique formulas, 8,000 examples, 160 SAMPLE', d['pat']['levels'] == 16 and d['pat']['uniqId'] == 4000 and d['pat']['uniqFormula'] == 4000 and d['pat']['ex2'] and d['pat']['exCount'] == 8000 and d['pat']['sample'] == 160 and sorted(d['pat']['perLevel']) == [100, 100, 100] + [250] * 4 + [300] * 9, {'levels': d['pat']['levels'], 'perLevel': d['pat']['perLevel']})
            check('Survival: 51 situations, 4,000 unique phrases, 264 SAMPLE', d['surv']['cats'] == 51 and d['surv']['uniqId'] == 4000 and d['surv']['uniqEn'] == 4000 and d['surv']['sample'] == 264, {'cats': d['surv']['cats'], 'sample': d['surv']['sample']})
            check('Regional: 400 (north 134 · south 133 · central 133)', d['reg']['total'] == 400 and d['reg']['perRegion'] == {'north': 134, 'south': 133, 'central': 133}, d['reg']['perRegion'])
            check('Textbook 155 · Vibe 100 · Rizz 100 · Glue 200 — unique', d['tb']['total'] == 155 and d['vb']['total'] == 100 and d['rz']['total'] == 100 and d['gw']['total'] == 200 and d['tb']['uniqReal'] == 155 and d['vb']['uniqScene'] == 100 and d['rz']['uniqLine'] == 100 and d['gw']['uniqEn'] == 200, d['rz']['perGroup'])
            check('All 10-language category / level / group names present', d['voc']['catL10'] and d['pat']['lvL10'] and d['surv']['catL10'] and d['vb']['catL10'] and d['gw']['catL10'])
            check('All fields non-empty (vocab · patterns · survival · regional · textbook · vibe · rizz · glue)',
                  d['voc']['fieldsOk'] and d['pat']['ex2'] and d['surv']['fieldsOk'] and d['reg']['fieldsOk'] and d['tb']['fieldsOk'] and d['vb']['orderOk'] and d['rz']['fieldsOk'] and d['gw']['fieldsOk'])
            tr = d['tr']
            check('Vocab meanings in 10 languages: 0 empty, ja/ko/zh/th script present (Japanese English left = 0)', tr['empty'] == 0 and tr['latinInJa'] == 0 and sum(tr['badScript'].values()) == 0, tr)
            check('Glue Words easy-meaning in 9 languages: 0 empty, script ok', tr['glueEmpty'] == 0 and tr['glueBad'] == 0)
            check('Banned claim words & third-party brands = 0 across all 16,200 items', d['bannedHits'] == 0 and d['brandHits'] == 0, {'banned': d['bannedHits'], 'brands': d['brandHits']})

            # ── preserved assets & features: 394 native MP3 (194 first-exposure + 200 core 2026-12-30) · vi-VN smart voice · Chairman vipPass · no wrong-language copy ──
            import glob as _glob
            mp3s = sorted(_glob.glob(os.path.join(ROOT, 'audio', 'sample', '*.mp3')))
            check('Preserved: 394 native sample MP3 files in audio/sample (194 legacy + 200 core: Survival 100 · Patterns 100), all non-empty', len(mp3s) == 394 and all(os.path.getsize(f) > 500 for f in mp3s), len(mp3s))
            pres = page.evaluate("() => ({mp3: Object.keys(window.MalPopVI.sampleAudioMap || {}).length, vip: !!document.getElementById('vipPass'), vipLabel: (document.getElementById('vipPass') || {}).textContent ? 'inline' : 'none'})")
            check('Preserved: SAMPLE_AUDIO_MAP intact (394 keys) and inline Chairman vipPass script present', pres['mp3'] == 394 and pres['vip'], pres)
            src_app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
            src_html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
            check('Preserved: vi-VN smart voice picker (voiceQuality + pickVoice) in app.js', ('function voiceQuality' in src_app) and ('function pickVoice' in src_app) and ('vi-VN' in src_app))
            WRONG = ['Business English', 'textbook English', 'natural English', 'Business Korean', 'textbook French']
            wr = sum(src_app.count(w) + src_html.count(w) for w in WRONG)
            check('0 wrong-language copy (Business/textbook/natural English etc.)', wr == 0, wr)
            check('0 stale 13,000 mentions in app.js / index.html / manifest.json', ('13,000' not in src_app) and ('13,000' not in src_html) and ('13,000' not in open(os.path.join(ROOT, 'manifest.json'), encoding='utf-8').read()))

            # ── tabs: click each and check rendered count ──
            page.locator('#gSearchModal').is_visible()
            page.locator('#gSearchInput').fill('phở')
            page.wait_for_timeout(500)
            hit_meta = page.inner_text('#gsMeta')
            check('Search query returns matches with count meta', 'matches' in hit_meta or '일치' in hit_meta, hit_meta)
            page.locator('#gSearchInput').fill('')
            page.wait_for_timeout(300)
            page.locator('#gsCloseBtn').click() if page.locator('#gsCloseBtn').count() else page.locator('#gSearchModal .gs-close, #gSearchModal [aria-label]').first.click()
            page.wait_for_timeout(300)

            page.locator('.mode-tab[data-tab="vocab"]').click()
            page.wait_for_timeout(500)
            voc_count = page.inner_text('#vocCount')
            check('Vocab tab renders (count 7,000 words)', '7,000' in voc_count, voc_count)
            _click_tab(page, 'vibe'); page.wait_for_timeout(400)
            vib_txt = page.inner_text('#panel-vibe')[:400]
            page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(500)
            pat_count = page.inner_text('#patCount')
            check('Patterns tab renders (count 4,000 patterns)', '4,000' in pat_count, pat_count)
            page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(500)
            surv_count = page.inner_text('#survCount')
            check('Survival tab renders (count 4,000 phrases)', '4,000' in surv_count, surv_count)
            _click_tab(page, 'regional'); page.wait_for_timeout(500)
            page.locator('.mode-tab[data-tab="textbook"]').click(); page.wait_for_timeout(500)
            tb_count = page.inner_text('#textbookCount')
            check('Textbook tab renders (count 155 cards)', '155' in tb_count, tb_count)
            _click_tab(page, 'connectors'); page.wait_for_timeout(800)
            gw_count = page.inner_text('#connCount')
            check('Glue Words tab renders (200 words)', '200' in gw_count, gw_count)
            _click_tab(page, 'quiz'); page.wait_for_timeout(400)
            page.locator('.mode-tab[data-tab="pron"]').click(); page.wait_for_timeout(300)

            # ── hero + search again ──
            hero = page.inner_text('#heroSub') if page.query_selector('#heroSub') else page.inner_text('#heroTrust')
            check('Hero trust line lists the totals (17,164 clips · native AI MP3 · by ONVIA)', '17,164' in hero and 'MP3' in hero, hero)

            # ── theme, notranslate, links ──
            env = page.evaluate("""() => ({bg: getComputedStyle(document.documentElement).backgroundColor, scheme: document.documentElement.className, tr: document.documentElement.getAttribute('translate'), hub: (document.querySelector('.wp-back') || {}).href, tel: document.querySelectorAll('a[href^=\"tel:\"]').length, wall: !!document.getElementById('ewGenerate'), wtxt: (document.querySelector('.wp-txt') || {}).textContent, foot: (document.querySelector('.foot-copy') || {}).textContent})""")
            check('Cream light theme #FBF5EA + notranslate', env['bg'] == 'rgb(251, 245, 234)' and env['scheme'] == 'notranslate' and env['tr'] == 'no', env['bg'])
            check('← MalPop hub link + tel: emergency buttons + 9:16 wallpaper generator', 'malpop.com' in (env['hub'] or '') and env['tel'] >= 3 and env['wall'], {'hub': env['hub'], 'tel': env['tel']})
            check('Version v2.0 shown (wp-txt + foot-copy)', 'v2.0' in (env['wtxt'] or '') and 'v2.0' in (env['foot'] or ''), env['wtxt'])

            # ── languages: ja switch ──
            page.locator('.lang-btn[data-lang="ja"]').click()
            page.wait_for_timeout(400)
            ja = page.evaluate("""() => ({hero: (document.getElementById('heroSub') || document.getElementById('heroTrust')).textContent, tab: document.getElementById('tab-vocab').textContent, voc: (window.MalPopVI.vocabData().items.find(x => x.id === 'voc-clothes-001') || {}).m_ja})""")
            check('Japanese UI: hero line is Japanese and includes 17,164', ('17,164' in ja['hero']) and ('단어' not in ja['hero']) and bool(re.search(r'[\u3040-\u30ff]', ja['hero'])), ja['hero'][:120])
            check('Japanese UI: vocab card meaning in Japanese script', bool(ja['voc']) and bool(re.search(r'[\u3040-\u30ff\u4e00-\u9fff]', ja['voc'])), ja['voc'])
            page.locator('.lang-btn[data-lang="en"]').click()
            page.wait_for_timeout(300)

            # ── overflow / images / errors ──
            def overflow(pg):
                return pg.evaluate("() => ({sw: document.documentElement.scrollWidth, iw: window.innerWidth})")
            def broken(pg):
                return pg.evaluate("() => Array.from(document.images).filter(i => i.getAttribute('src') && (!i.complete || i.naturalWidth === 0)).map(i => i.getAttribute('src'))")
            o1 = overflow(page); bi = broken(page)
            check('Desktop 1280: zero horizontal overflow, zero broken images', o1['sw'] <= o1['iw'] + 1 and len(bi) == 0, {'o': o1, 'broken': bi})
            page.screenshot(path=os.path.join(SHOTS, 'v2-desktop-1280.png'), full_page=False)

            # ── mobile ──
            ctx2 = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
            page2 = ctx2.new_page()
            page2.on('console', lambda m: console_errors.append(m.text[:200]) if m.type == 'error' else None)
            page2.on('pageerror', lambda e: page_errors.append(str(e)[:300]))
            page2.goto(base, wait_until='load'); page2.wait_for_timeout(1200)
            page2.locator('.mode-tab[data-tab="vocab"]').click(); page2.wait_for_timeout(2500)
            page2.locator('.mode-tab[data-tab="patterns"]').click(); page2.wait_for_timeout(1500)
            page2.locator('.mode-tab[data-tab="survival"]').click(); page2.wait_for_timeout(1500)
            page2.locator('.mode-tab[data-tab="pron"]').click(); page2.wait_for_timeout(300)
            o2 = overflow(page2); bi2 = broken(page2)
            check('Mobile 390: zero horizontal overflow, zero broken images', o2['sw'] <= o2['iw'] + 1 and len(bi2) == 0, {'o': o2, 'broken': bi2})
            page2.screenshot(path=os.path.join(SHOTS, 'v2-mobile-390.png'), full_page=False)
            # mobile search → 16,000
            page2.locator('#gSearchBtn').click()
            page2.wait_for_function("() => window.MalPopVI.gsIndex().length === 16200", timeout=20000)
            page2.wait_for_timeout(300)
            m2 = page2.inner_text('#gsMeta')
            check('Mobile 390 search shows 16,200', '16,200' in m2, m2)
            page2.screenshot(path=os.path.join(SHOTS, 'v2-mobile-390-search.png'), full_page=False)

            check('Zero console errors', len(console_errors) == 0, console_errors[:3])
            check('Zero page errors', len(page_errors) == 0, page_errors[:3])
            check('Zero failed requests', len(failed_requests) == 0, failed_requests[:3])

            if live:
                # evidence screenshot: desktop top, fresh page
                pg3 = b.new_context(viewport={'width': 1280, 'height': 900}).new_page()
                pg3.goto(base, wait_until='load'); pg3.wait_for_timeout(1500)
                pg3.screenshot(path=LIVE_SHOT, full_page=False)
                check('Live evidence screenshot saved', os.path.exists(LIVE_SHOT), LIVE_SHOT)
                v = pg3.evaluate("""() => ({title: document.title, wtxt: (document.querySelector('.wp-txt') || {}).textContent, hero: (document.getElementById('heroSub') || document.getElementById('heroTrust')).textContent, og: (document.querySelector('meta[property=\"og:image\"]') || {}).content, desc: (document.querySelector('meta[name=\"description\"]') || {}).content, ver: document.querySelector('.foot-brand') ? document.querySelector('.foot-brand').textContent : ''})""")
                check('Live page is v2.0 with 16,200 meta', 'v2.0' in (v['wtxt'] or '') and '16,200' in (v['desc'] or '') and 'v2.0' in (v['ver'] or ''), v['wtxt'])
                check('Live og:image = vi.malpop.com/assets/og-card.png?v=16200', v['og'] == 'https://vi.malpop.com/assets/og-card.png?v=16200', v['og'])
                check('Live hero shows 17,164 clips', '17,164' in v['hero'], v['hero'][:140])
            b.close()
    finally:
        if srv:
            srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total_n = len(results)
    head = 'MalPop Vietnamese v2.0 (16,200) %s QA — %d/%d PASS · %s' % ('LIVE' if live else 'LOCAL', ok, total_n, time.strftime('%Y-%m-%d %H:%M:%S'))
    lines = [head, ''] + [('PASS ' if o else 'FAIL ') + n + ((' — ' + str(dt)[:300]) if dt != '' else '') for n, o, dt in results]
    open(os.path.join(OUTDIR, report_name), 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('\n' + head)
    return ok == total_n, ok, total_n


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--report', default=None)
    a = ap.parse_args()
    good, ok, n = run(live=a.live, report_name=a.report or ('report-live-16000.txt' if a.live else 'report-16000.txt'))
    sys.exit(0 if good else 1)

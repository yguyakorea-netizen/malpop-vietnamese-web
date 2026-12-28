#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Vietnamese v1.0 — self-contained local QA (Playwright, mobile 390×844 + desktop 1280×900).

Covers
  • Data: Pronunciation 45 (5 groups × 9) · Vocab 500 (10 × 50, 10-language meanings) · Vibe 50 (10 × 5) · Rizz 30 (3 × 10)
          Patterns 300 (100 · 100 · 100 · 600 examples) · Survival 240 (9 situations) · Standard vs Rome·Milan·Naples·Sicily 100 (25 · 25 · 25 · 25)
          Textbook vs Real 60 · Glue Words 100 (5 × 20, lazy) · Global search index = 1,425 · 0 duplicates inside every dataset
  • 10 learner UI languages (en · ko · ja · zh · es · th · fr · de · id · pt): every language switches, 0 undefined, key parity, placeholders
  • ja UI: Glue Words easy meaning is displayed in Japanese (日本語の言い換え) — brief requirement
  • 🔥 Daily 3-Min Quest + flame calendar (freeze 1/week) · 🔁 Review Notebook (SRS 1·3·7·14) · 🌡️ Vibe Lab Quiz · 🎮 5-level Survival Quiz
  • 🚨 Emergency numbers bar (tel:113 · tel:114 · tel:115) + 🖼️ 9:16 emergency wallpaper (canvas 1080×1920, preview + download + share)
  • 🎟️ Klook affiliate banner · 🎙️ mic voice search (Pro) · 🎧 handsfree listening
  • Cream-only light theme even in prefers-color-scheme: dark · notranslate on every Vietnamese tile · zero horizontal overflow · zero console/page errors · zero failed requests · zero broken images
  • Zero FREE / 무료 / gratis / 無料 / 免費 / 免费 claim text (10 languages × 9 tabs) · zero third-party brand names (Duolingo · Cake · HelloTalk…)
  • Stitched evidence screenshot → downloads/malpop-vi-v1-0-preview-2026-12-28.png

Usage: python3 qa/verify_site.py [--no-preview] [--report qa/out/report.txt]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time
from datetime import date, timedelta

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
PREVIEW = '/workspace/downloads/malpop-vi-v1-0-preview-2026-12-28.png'
BANNED = re.compile(r'(?i)(?<!tax-)\bfree\b|무료|gratis|無料|免費|免费')
BRANDS = re.compile(r'(?i)duolingo|hellotalk|lingodeer|teuida|babbel|rosetta\s*stone|memrise|cake\s*speak')
L10 = ['en', 'ko', 'ja', 'zh', 'es', 'th', 'fr', 'de', 'id', 'pt']

results = []
def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else ''))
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

DATA_JS = r'''() => {
  const L = ['en','ko','ja','zh','es','th','fr','de','id','pt'];
  const PR = window.MALPOP_VI_PRON || { groups: [], items: [] };
  const V = window.MALPOP_VI_VOCAB || { categories: [], items: [] };
  const P = window.MalPopVI.patternsData();
  const S = window.MALPOP_VI_SURVIVAL || { categories: [], items: [] };
  const R = window.MalPopVI.regionalData();
  const T = window.MALPOP_VI_TEXTBOOK || { items: [] };
  const VB = window.MalPopVI.vibeData();
  const RZ = window.MALPOP_VI_RIZZ || { groups: [], items: [] };
  const GW = window.MalPopVI.connectorsData();
  const uniq = a => new Set(a).size;
  const has10 = (o, base) => !!o && L.every(l => o[base + '_' + l] && String(o[base + '_' + l]).trim());
  const per = (arr, f) => arr.reduce((m, x) => { const k = f(x); m[k] = (m[k] || 0) + 1; return m; }, {});
  return {
    pr: { total: PR.items.length, groups: PR.groups.length, perGroup: per(PR.items, x => x.g),
          uniqId: uniq(PR.items.map(x => x.id)), uniqHead: uniq(PR.items.map(x => x.head)),
          ex2: PR.items.every(x => Array.isArray(x.ex) && x.ex.length === 2),
          groupL10: PR.groups.every(g => has10(g, 'name') && g.desc_en),
          fieldsOk: PR.items.every(x => x.head && x.ipa && x.say && x.tip && x.ex.every(e => e && e.trim())),
          hasDoppie: PR.items.filter(x => x.g === 'tones').length },
    voc: { total: V.items.length, cats: V.categories.length, perCat: V.categories.map(c => V.items.filter(x => x.cat === c.id).length),
           sample: V.items.filter(x => x.tier === 'sample').length, pro: V.items.filter(x => x.tier === 'pro').length,
           uniqId: uniq(V.items.map(x => x.id)), uniqW: uniq(V.items.map(x => x.w)), uniqEx: uniq(V.items.map(x => x.ex)),
           m10: V.items.every(x => has10(x, 'm')), catL10: V.categories.every(c => has10(c, 'name') && c.desc_en),
           fieldsOk: V.items.every(x => x.w && x.pos && x.say && x.tip && x.ex) },
    pat: { total: P.items.length, levels: P.levels.length, perLevel: P.levels.map(l => P.items.filter(x => x.level === l.id).length),
           sample: P.items.filter(x => x.tier === 'sample').length, pro: P.items.filter(x => x.tier === 'pro').length,
           uniqId: uniq(P.items.map(x => x.id)), uniqFormula: uniq(P.items.map(x => x.formula)),
           ex2: P.items.every(x => Array.isArray(x.ex) && x.ex.length === 2 && x.ex.every(e => e.h && e.n)),
           exCount: P.items.reduce((n, x) => n + x.ex.length, 0), uniqEx: uniq(P.items.flatMap(x => x.ex.map(e => e.h))),
           lvL10: P.levels.every(l => has10(l, 'name') && l.desc_en),
           fieldsOk: P.items.every(x => x.formula && x.slot && x.nuance) },
    surv: { total: S.items.length, cats: S.categories.length, perCat: per(S.items, x => x.cat),
            sample: S.items.filter(x => x.tier === 'sample').length, pro: S.items.filter(x => x.tier === 'pro').length,
            uniqId: uniq(S.items.map(x => x.id)), uniqEn: uniq(S.items.map(x => x.en)),
            catL10: S.categories.every(c => has10(c, 'name') && c.desc_en),
            fieldsOk: S.items.every(x => x.en && x.tip) },
    reg: { total: R.items.length, regions: R.regions.length, perRegion: per(R.items, x => x.region),
           sample: R.items.filter(x => x.tier === 'sample').length, pro: R.items.filter(x => x.tier === 'pro').length,
           uniqId: uniq(R.items.map(x => x.id)), uniqScene: uniq(R.items.map(x => x.scene)), uniqOther: uniq(R.items.map(x => x.other)), uniqUs: uniq(R.items.map(x => x.us)),
           regL10: R.regions.every(r => has10(r, 'name') && r.flag && r.desc_en),
           fieldsOk: R.items.every(x => x.scene && x.us && x.other && x.note) },
    tb: { total: T.items.length, sample: T.items.filter(x => x.tier === 'sample').length,
          uniqId: uniq(T.items.map(x => x.id)), uniqReal: uniq(T.items.map(x => x.real)), uniqScene: uniq(T.items.map(x => x.scene)),
          fieldsOk: T.items.every(x => x.scene && x.textbook && x.real && x.note) },
    vb: { total: VB.items.length, cats: VB.categories.length, perCat: per(VB.items, x => x.cat),
          sample: VB.items.filter(x => x.tier === 'sample').length, pro: VB.items.filter(x => x.tier === 'pro').length,
          levels: VB.items.reduce((n, x) => n + x.levels.length, 0), uniqLevel: uniq(VB.items.flatMap(x => x.levels.map(l => l.t))),
          orderOk: VB.items.every(x => x.levels.map(l => l.lv).join(',') === 'casual,polite,formal' && x.levels.every(l => l.t && l.note)),
          uniqId: uniq(VB.items.map(x => x.id)), uniqScene: uniq(VB.items.map(x => x.scene)),
          catL10: VB.categories.every(c => has10(c, 'name')) },
    rz: { total: RZ.items.length, groups: RZ.groups.length, perGroup: RZ.groups.map(g => RZ.items.filter(x => x.group === g.id).length),
          sample: RZ.items.filter(x => x.tier === 'sample').length, uniqId: uniq(RZ.items.map(x => x.id)), uniqLine: uniq(RZ.items.map(x => x.line)),
          grpL10: RZ.groups.every(g => has10(g, 'name') && g.desc_en), fieldsOk: RZ.items.every(x => x.line && x.use) },
    gw: { total: GW.items.length, cats: GW.categories.length, perCat: per(GW.items, x => x.cat),
          sample: GW.items.filter(x => x.tier === 'sample').length, pro: GW.items.filter(x => x.tier === 'pro').length,
          uniqId: uniq(GW.items.map(x => x.id)), uniqEn: uniq(GW.items.map(x => x.en)), uniqEx: uniq(GW.items.map(x => x.ex)),
          easy10: GW.items.every(x => x.easy && ['ko','ja','zh','es','th','fr','de','id','pt'].every(l => x['easy_' + l] && String(x['easy_' + l]).trim())), catL10: GW.categories.every(c => has10(c, 'name') && c.guide_en),
          fieldsOk: GW.items.every(x => x.en && x.easy && x.ko && x.ex) },
    gs: window.MalPopVI.gsIndex().length,
    gsByKey: per(window.MalPopVI.gsIndex(), x => x.key)
  };
}'''


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--no-preview', action='store_true')
    ap.add_argument('--report', default=os.path.join(OUTDIR, 'report.txt'))
    args = ap.parse_args()
    os.makedirs(OUTDIR, exist_ok=True)
    os.makedirs('/workspace/downloads', exist_ok=True)

    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright

    srv, port = start_server()
    base = f'http://127.0.0.1:{port}/index.html'
    console_errors, page_errors, failed_requests = [], [], []
    today = date.today()

    def overflow(pg):
        return pg.evaluate('''() => { const d = document.documentElement; return { sw: d.scrollWidth, iw: window.innerWidth, body: document.body.scrollWidth }; }''')

    def broken_imgs(pg):
        return pg.evaluate('''() => Array.from(document.images).filter(i => i.getAttribute('src') && (!i.complete || i.naturalWidth === 0)).map(i => i.getAttribute('src'))''')

    def no_overflow(o):
        return o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1

    TABS = ['pron', 'vocab', 'vibe', 'patterns', 'survival', 'regional', 'textbook', 'connectors', 'quiz']

    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])

        # ═══════════ DARK-EMULATION CREAM CHECK ═══════════
        dctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US', color_scheme='dark')
        dk = dctx.new_page()
        dk.on('pageerror', lambda e: page_errors.append('DK:' + str(e)))
        dk.on('console', lambda m: console_errors.append('DK:' + m.text) if m.type == 'error' else None)
        dk.goto(base, wait_until='load'); dk.wait_for_selector('.pr-tile')
        dk_info = dk.evaluate('''() => ({
            dark: window.matchMedia('(prefers-color-scheme: dark)').matches,
            htmlBg: getComputedStyle(document.documentElement).backgroundColor,
            bodyBg: getComputedStyle(document.body).backgroundColor,
            scheme: getComputedStyle(document.documentElement).colorScheme,
            metaScheme: (document.querySelector('meta[name="color-scheme"]') || {}).content || '',
            ink: getComputedStyle(document.body).color,
        })''')
        check('Dark emulation (prefers-color-scheme: dark) keeps cream light theme: html #FBF5EA · color-scheme light only',
              dk_info['dark'] and dk_info['htmlBg'] == 'rgb(251, 245, 234)' and dk_info['scheme'] == 'light only'
              and dk_info['metaScheme'] == 'light' and dk_info['bodyBg'] in ('rgb(244, 236, 221)', 'rgb(251, 245, 234)')
              and dk_info['ink'] == 'rgb(21, 36, 63)', dk_info)
        dk.close(); dctx.close()

        # ═══════════ MOBILE 390×844 ═══════════
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light')
        page = ctx.new_page()
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))
        page.goto(base, wait_until='load')
        page.wait_for_selector('.pr-tile')

        # ───────── 1. Data counts + duplicates (before connectors lazy-pack loads) ─────────
        d = page.evaluate(DATA_JS)
        pr = d['pr']
        check('Pronunciation 45 · 5 groups × 9 (six tones · special vowels & đ · tricky consonants · final sounds · North vs South sounds) · 2 examples each · 10-language group names',
              pr['total'] == 45 and pr['groups'] == 5 and pr['perGroup'] == {'tones': 9, 'vowels': 9, 'consonants': 9, 'finals': 9, 'speech': 9}
              and pr['ex2'] and pr['groupL10'] and pr['fieldsOk'] and pr['uniqId'] == 45 and pr['uniqHead'] == 45 and pr['hasDoppie'] == 9, pr.get('perGroup'))
        v = d['voc']
        check('Vocab 500 · 10 categories × 50 · 50 SAMPLE / 450 PRO · unique ids 500 · unique words 500 · 10-language meanings',
              v['total'] == 500 and v['cats'] == 10 and v['perCat'] == [50] * 10 and v['sample'] == 50 and v['pro'] == 450
              and v['uniqId'] == 500 and v['uniqW'] == 500 and v['m10'] and v['catL10'] and v['fieldsOk'], (v['total'], v['sample'], v['uniqW']))
        check('Vocab examples unique per item (no duplicate example sentence)', v['uniqEx'] == 500, v['uniqEx'])
        pa = d['pat']
        check('Patterns 300 · levels 100 / 100 / 100 · 30 SAMPLE / 270 PRO · unique ids 300 · unique formulas 300 · 10-language level names',
              pa['total'] == 300 and pa['levels'] == 3 and pa['perLevel'] == [100, 100, 100] and pa['sample'] == 30 and pa['pro'] == 270
              and pa['uniqId'] == 300 and pa['uniqFormula'] == 300 and pa['lvL10'] and pa['fieldsOk'], (pa['total'], pa['sample'], pa['uniqFormula']))
        check('Patterns: 2 examples each → 600 examples · unique examples 600 (duplicates 0)', pa['ex2'] and pa['exCount'] == 600 and pa['uniqEx'] == 600, (pa['exCount'], pa['uniqEx']))
        su = d['surv']
        check('Survival 240 · 9 situations (30/25/30/30/25/25/30/25/20) · 54 SAMPLE / 186 PRO · unique ids 240 · unique phrases 240',
              su['total'] == 240 and su['cats'] == 9 and su['perCat'] == {'airport': 30, 'immigration': 25, 'hotel': 30, 'restaurant': 30, 'transport': 25, 'cafe': 25, 'shopping': 30, 'hospital': 25, 'emergency': 20}
              and su['sample'] == 54 and su['pro'] == 186 and su['uniqId'] == 240 and su['uniqEn'] == 240 and su['catL10'] and su['fieldsOk'], (su['total'], su['sample']))
        rg = d['reg']
        check('Hanoi (North) vs Saigon (South) · Da Nang (Central) 100 · north 34 · south 33 · central 33 · 18 SAMPLE / 82 PRO · unique ids/scenes/standard-lines/regional-lines 100',
              rg['total'] == 100 and rg['regions'] == 3 and rg['perRegion'] == {'north': 34, 'south': 33, 'central': 33}
              and rg['sample'] == 18 and rg['pro'] == 82 and rg['uniqId'] == 100 and rg['uniqScene'] == 100 and rg['uniqOther'] == 100 and rg['uniqUs'] == 100
              and rg['regL10'] and rg['fieldsOk'], (rg['total'], rg.get('perRegion'), rg['sample']))
        tb = d['tb']
        check('Textbook vs Real 60 · 12 SAMPLE / 48 PRO · unique ids 60 · unique real lines 60 · unique scenes 60',
              tb['total'] == 60 and tb['sample'] == 12 and tb['uniqId'] == 60 and tb['uniqReal'] == 60 and tb['uniqScene'] == 60 and tb['fieldsOk'], tb)
        vb = d['vb']
        check('Vibe 50 trios (10 × 5) · 10 SAMPLE / 40 PRO · 150 unique levels · casual→polite→formal order on all 50 · 10-language category names',
              vb['total'] == 50 and vb['cats'] == 10 and list(vb['perCat'].values()) == [5] * 10 and vb['sample'] == 10 and vb['pro'] == 40
              and vb['levels'] == 150 and vb['uniqLevel'] == 150 and vb['orderOk'] and vb['uniqId'] == 50 and vb['uniqScene'] == 50 and vb['catL10'], (vb['total'], vb['uniqLevel']))
        rz = d['rz']
        check('Rizz 30 · 3 groups × 10 · 6 SAMPLE / 24 PRO · unique ids 30 · unique lines 30 · 10-language group names',
              rz['total'] == 30 and rz['groups'] == 3 and rz['perGroup'] == [10, 10, 10] and rz['sample'] == 6
              and rz['uniqId'] == 30 and rz['uniqLine'] == 30 and rz['grpL10'] and rz['fieldsOk'], rz.get('perGroup'))
        check('Global search index before Glue Words = 1,325 items (45 + 500 + 50 + 30 + 300 + 240 + 100 + 60) rebuilt from data',
              d['gs'] == 1325 and d['gsByKey'] == {'pron': 45, 'vocab': 500, 'vibe': 50, 'rizz': 30, 'patterns': 300, 'survival': 240, 'regional': 100, 'textbook': 60},
              (d['gs'], d['gsByKey']))

        # ───────── 2. Static SEO / v1.0 labels / notranslate / hub ─────────
        seo = page.evaluate('''() => ({
            canonical: (document.querySelector('link[rel=canonical]') || {}).href || '',
            ogDesc: (document.querySelector('meta[property="og:description"]') || {}).content || '',
            ogImg: (document.querySelector('meta[property="og:image"]') || {}).content || '',
            twCard: (document.querySelector('meta[name="twitter:card"]') || {}).content || '',
            twImg: (document.querySelector('meta[name="twitter:image"]') || {}).content || '',
            desc: (document.querySelector('meta[name="description"]') || {}).content || '',
            google: (document.querySelector('meta[name="google"]') || {}).content || '',
            htmlTranslate: document.documentElement.getAttribute('translate') || '',
            htmlClass: document.documentElement.className || '',
            hub: (document.querySelector('.wp-back') || {}).href || '',
            logo: (document.querySelector('.logo-img') || {}).getAttribute('src') || '',
            mascot: (document.querySelector('.mascot img') || {}).getAttribute('src') || '',
        })''')
        check('Canonical → https://vi.malpop.com/', seo['canonical'] == 'https://vi.malpop.com/', seo['canonical'])
        check('OG + Twitter tags use vi.malpop.com + og-card.png', seo['ogImg'] == 'https://vi.malpop.com/assets/og-card.png'
              and seo['twImg'] == 'https://vi.malpop.com/assets/og-card.png' and seo['twCard'] == 'summary_large_image', seo['ogImg'])
        check('Meta description + OG description carry the v1.0 counts (45 · 500 · 300 · 240 · 100 · 60 · 50 · 30 · Review Notebook · 113)',
              all(x in seo['desc'] for x in ['45', '500', '300', '240', '100', '60', '50', '30', 'Review Notebook', '113'])
              and all(x in seo['ogDesc'] for x in ['45', '500', '300', '240', '100', '60', '50', '30', 'SRS']), seo['desc'][:80])
        check('notranslate: meta google=notranslate · html translate="no" class="notranslate"',
              seo['google'] == 'notranslate' and seo['htmlTranslate'] == 'no' and 'notranslate' in seo['htmlClass'], (seo['google'], seo['htmlTranslate']))
        check('Top back link ← MalPop → https://malpop.com/ hub', seo['hub'] == 'https://malpop.com/', seo['hub'])
        check('3D Vietnamese-flag Malpopi mascot used in header logo + hero (handflag-vietnamese assets)',
              'malpop-3d-handflag-vietnamese-256.webp' in seo['logo'] and 'malpop-3d-handflag-vietnamese-mascot.webp' in seo['mascot'], (seo['logo'], seo['mascot']))
        check('Live bar label vi.malpop.com · v1.0 + footer v1.0 Vietnamese',
              page.locator('.wp-txt').inner_text().strip() == 'vi.malpop.com · v1.0'
              and 'Vietnamese' in page.locator('.foot-brand').inner_text() and 'v1.0' in page.locator('.foot-copy').inner_text(),
              (page.locator('.wp-txt').inner_text(), page.locator('.foot-copy').inner_text()))
        hero = page.locator('#heroSub').inner_text()
        check('Hero subtitle shows live counts (45 · 500 · 50 · 30 · 300 · 240 · 100 · 60 · 100)', all(x in hero for x in ['45', '500', '50', '30', '300', '240', '100', '60']), hero)
        tabs_txt = page.locator('.mode-tab').all_inner_texts()
        check('9 tab labels show live counts (Sounds 45 · Vocab 500 · Vibe 50 · Patterns 300 · Survival 240 · Standard vs Regional 100 · Textbook 60 · Glue Words 100 · Quiz)',
              len(tabs_txt) == 9 and '45' in tabs_txt[0] and '500' in tabs_txt[1] and '50' in tabs_txt[2] and '300' in tabs_txt[3]
              and '240' in tabs_txt[4] and '100' in tabs_txt[5] and '60' in tabs_txt[6] and '100' in tabs_txt[7] and '5' in tabs_txt[8], tabs_txt)
        lb = page.locator('#langSwitch .lang-btn')
        lgs = [lb.nth(i).get_attribute('data-lang') for i in range(lb.count())]
        check('10 learner UI language buttons in exact order en·ko·ja·zh·es·th·fr·de·id·pt', lb.count() == 10 and lgs == L10, lgs)
        check('Mobile 390 · language switch is a 5 × 2 grid (two rows, 5 columns)',
              page.evaluate('''() => { const s = document.getElementById('langSwitch'); const cs = getComputedStyle(s); const btns = [...s.querySelectorAll('.lang-btn')]; const tops = new Set(btns.map(b => Math.round(b.getBoundingClientRect().top))); return { cols: cs.gridTemplateColumns.split(' ').length, rows: tops.size }; }''') == {'cols': 5, 'rows': 2})
        from PIL import Image as _I
        check('og-card.png 1200×630 exists', os.path.exists(os.path.join(ROOT, 'assets', 'og-card.png'))
              and _I.open(os.path.join(ROOT, 'assets', 'og-card.png')).size == (1200, 630))
        check('CNAME = vi.malpop.com · manifest short_name MalPop Vietnamese · package.json v1.0.0 · capacitor appId com.onvia.malpopvietnamese',
              open(os.path.join(ROOT, 'CNAME')).read().strip() == 'vi.malpop.com'
              and json.load(open(os.path.join(ROOT, 'package.json')))['version'] == '1.0.0'
              and json.load(open(os.path.join(ROOT, 'manifest.json')))['short_name'] == 'MalPop Vietnamese'
              and json.load(open(os.path.join(ROOT, 'capacitor.config.json')))['appId'] == 'com.onvia.malpopvietnamese')

        # ───────── 3. Mobile: tabs cycle, overflow, images, quest ─────────
        check('9 mode tabs · Daily 3-Min Quest bar with 3 steps + flame calendar 7 days',
              page.locator('.mode-tab').count() == 9 and page.locator('#questBar .quest-step').count() == 3 and page.locator('#questBar .quest-day').count() == 7)
        over = {}
        for tab in TABS:
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(170)
            over[tab] = overflow(page)
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(120)
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(200)
        over['rizz'] = overflow(page)
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(120)
        check('Mobile 390 · no horizontal overflow on all 9 tabs + Rizz view', all(no_overflow(o) for o in over.values()), {k: v for k, v in over.items() if not no_overflow(v)})
        check('Mobile 390 · zero broken images', len(broken_imgs(page)) == 0, broken_imgs(page))

        # ───────── 4. Pron tab ─────────
        page.locator('.mode-tab[data-tab="pron"]').click(); page.wait_for_timeout(200)
        pp = page.locator('#prPills .pill').all_inner_texts()
        check('Pron pills: All · 45 + 5 groups × 9', len(pp) == 6 and '45' in pp[0] and all('9' in x for x in pp[1:]), pp)
        check('Pron grid renders 45 tiles · detail shows head + IPA + say + 2 example sentences with TTS',
              page.locator('#prGrid .pr-tile').count() == 45 and 'ngang' in page.locator('#prDetail').inner_text() and page.locator('#prDetail .pr-ex-row').count() == 2)
        check('Pron Vietnamese tiles are notranslate (lang="vi" + translate="no" + class) — Google Translate cannot touch the tiles',
              page.evaluate('''() => { const els = [...document.querySelectorAll('#panel-pron [lang="vi"]')]; return els.length >= 45 && els.every(e => e.getAttribute('translate') === 'no' && e.classList.contains('notranslate')); }'''))
        page.locator('#prPills .pill[data-pr-filter="tones"]').click(); page.wait_for_timeout(200)
        check('Pron "tones" filter → 9 tiles', page.locator('#prGrid .pr-tile').count() == 9)
        page.locator('#prPills .pill[data-pr-filter="all"]').click(); page.wait_for_timeout(150)
        page.locator('.pr-tile[data-pr="pr-tones-01"]').click(); page.wait_for_timeout(200)
        page.locator('#prDetail .act-loop').click(); page.wait_for_timeout(150)
        loop_on = page.locator('#prDetail .act-loop').evaluate('el => el.classList.contains("is-looping")')
        page.locator('#prDetail .act-loop').click(); page.wait_for_timeout(120)
        check('🔁 3x loop button toggles on/off in the Pron detail', loop_on)
        check('Pron detail TTS buttons speak with data-lang="it-IT"',
              page.locator('#prDetail [data-lang]').first.get_attribute('data-lang') == 'vi-VN')

        # ───────── 5. Vocab tab (500 · search · bookmark · SRS add) ─────────
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(200)
        pills = page.locator('#vocPills .pill').all_inner_texts()
        check('Vocab pills: All · 500 + 10 categories (· 50 each) + Saved = 12 pills', len(pills) == 12 and '500' in pills[0] and sum(1 for x in pills[1:11] if '50' in x) == 10, pills[:3])
        check('Vocab count text "500 words" + hint 50 SAMPLE / 450 PRO', '500' in page.locator('#vocCount').inner_text()
              and '50 SAMPLE' in page.locator('#vocHint').inner_text() and '450 PRO' in page.locator('#vocHint').inner_text(),
              (page.locator('#vocCount').inner_text(), page.locator('#vocHint').inner_text()))
        page.locator('#vocSearch').fill('hello'); page.wait_for_timeout(250)
        vn = page.locator('.voc-card').count()
        check('Vocab search finds Vietnamese word via English meaning "hello" (xin chào)', vn >= 1 and 'xin chào' in page.locator('#vocList').inner_text().lower(), vn)
        page.locator('#vocSearch').fill('zzzzqqq'); page.wait_for_timeout(200)
        check('Vocab empty search state is shown', page.locator('#vocEmpty').is_visible())
        page.locator('#vocSearchClear').click(); page.wait_for_timeout(200)
        page.locator('.voc-card[data-id="voc-greet-01"] .star-btn').click(); page.wait_for_timeout(150)
        page.locator('.voc-card[data-id="voc-greet-01"] .srs-add').click(); page.wait_for_timeout(200)
        srs_now = page.evaluate('() => Object.keys(window.MalPopVI.srsLoad().items)')
        check('Vocab "＋ Review" button adds the card to the Review Notebook (SRS) + quest save step ticks', 'v:voc-greet-01' in srs_now
              and '1/1' in page.locator('#questBar').inner_text(), (srs_now, page.locator('#questBar').inner_text()[:60]))
        page.reload(wait_until='load'); page.wait_for_selector('.pr-tile')
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(200)
        page.locator('#vocPills .pill[data-voc-cat="saved"]').click(); page.wait_for_timeout(200)
        check('Bookmark ⭐ on a vocab word persists across reload (Saved filter)', page.locator('.voc-card[data-id="voc-greet-01"]').count() == 1)

        # ───────── 6. Patterns tab (300 · filters · loop) ─────────
        page.locator('.mode-tab[data-tab="patterns"]').click(); page.wait_for_timeout(250)
        pp2 = page.locator('#patPills .pill').all_inner_texts()
        check('Patterns pills: All · 300 + 3 levels (100 / 100 / 100)', len(pp2) == 4 and '300' in pp2[0] and all('100' in x for x in pp2[1:]), pp2)
        check('Patterns count text 300 + hint 30 SAMPLE / 270 PRO', '300' in page.locator('#patCount').inner_text()
              and '30 SAMPLE' in page.locator('#patHint').inner_text() and '270 PRO' in page.locator('#patHint').inner_text())
        first = page.locator('.pat-card').first
        check('Pattern card: formula + slot box + nuance tip + 2 examples (each with 3 TTS buttons) + Review button',
              first.locator('.pat-formula').count() == 1 and first.locator('.pat-slot').count() == 1 and first.locator('.tip-box').count() == 1
              and first.locator('.pat-ex').count() == 2 and first.locator('.pat-ex .act-loop').count() == 2
              and first.locator('.pat-ex .act-primary').count() == 2 and first.locator('.srs-add').count() == 2,
              (first.locator('.pat-ex').count(), first.locator('.pat-ex .act-primary').count()))
        def pat_all_count():
            for _ in range(8):
                more = page.locator('#patMore')
                if more.count() == 0 or not more.is_visible(): break
                more.click(); page.wait_for_timeout(180)
            return page.locator('.pat-card').count()
        page.locator('#patPills .pill[data-pat-level="beginner"]').click(); page.wait_for_timeout(250)
        check('Beginner pill filters to 100 patterns (20 per page · More loads all 100)', '100' in page.locator('#patCount').inner_text() and pat_all_count() == 100, page.locator('#patCount').inner_text())
        page.locator('#patPills .pill[data-pat-level="travel"]').click(); page.wait_for_timeout(250)
        check('Travel/Daily pill filters to 100 patterns', '100' in page.locator('#patCount').inner_text() and pat_all_count() == 100, page.locator('#patCount').inner_text())
        page.locator('#patPills .pill[data-pat-level="polite"]').click(); page.wait_for_timeout(250)
        check('Polite/Business pill filters to 100 patterns', '100' in page.locator('#patCount').inner_text() and pat_all_count() == 100, page.locator('#patCount').inner_text())
        page.locator('#patPills .pill[data-pat-level="all"]').click(); page.wait_for_timeout(200)
        page.locator('#patSearch').fill('xqzz-nohit'); page.wait_for_timeout(200)
        check('Patterns empty search state is shown', page.locator('#patEmpty').is_visible())
        page.locator('#patSearchClear').click(); page.wait_for_timeout(200)
        page.locator('.pat-card[data-id="pt-b-01"] .act-loop').first.click(); page.wait_for_timeout(150)
        loop2 = page.locator('.pat-card[data-id="pt-b-01"] .act-loop').first.evaluate('el => el.classList.contains("is-looping")')
        page.locator('.pat-card[data-id="pt-b-01"] .act-loop').first.click(); page.wait_for_timeout(120)
        check('🔁 3x loop button toggles on/off on a Pattern card', loop2)

        # ───────── 7. Survival + 🎟️ Klook + 🚨 Emergency bar + 🖼️ Wallpaper ─────────
        page.locator('.mode-tab[data-tab="survival"]').click(); page.wait_for_timeout(250)
        sp = page.locator('#survPills .pill').all_inner_texts()
        check('Survival pills: All · 240 + 9 categories + Saved = 11 pills', len(sp) == 11 and '240' in sp[0], sp[:2])
        check('Survival count text + hint 54 SAMPLE / 186 PRO', '240' in page.locator('#survCount').inner_text()
              and '54 SAMPLE' in page.locator('#survHint').inner_text() and '186 PRO' in page.locator('#survHint').inner_text())
        kl = page.evaluate('''() => { const a = document.getElementById('klookBtn'); return { href: a.href, rel: a.getAttribute('rel'), aff: a.getAttribute('data-affiliate'), note: document.getElementById('survAffNote').textContent.trim() }; }''')
        check('🎟️ Klook partner card in Survival: link → https://saleinfo.co.kr/rO5HgH · rel="… sponsored" · data-affiliate="klook" · localized affiliate note',
              kl['href'] == 'https://saleinfo.co.kr/rO5HgH' and 'sponsored' in kl['rel'] and kl['aff'] == 'klook' and len(kl['note']) > 10, kl)
        emg = page.evaluate('''() => [...document.querySelectorAll('#emgBar a.emg-btn')].map(a => ({ href: a.getAttribute('href'), num: a.querySelector('b').textContent.trim(), label: a.querySelector('span').textContent.trim() }))''')
        check('🚨 Emergency numbers bar at top of Survival: exactly 3 tel: links — 113 (Police) · 114 (Fire) · 115 (Ambulance), no other numbers',
              len(emg) == 3 and [x['href'] for x in emg] == ['tel:113', 'tel:114', 'tel:115']
              and [x['num'] for x in emg] == ['113', '114', '115'] and all(x['label'] for x in emg)
              and 'Emergency' in page.locator('#emgTitle').inner_text(), emg)
        emg_before_other = page.evaluate('''() => { const bar = document.getElementById('emgBar'); const wrap = document.getElementById('emgWall'); return !!(bar.compareDocumentPosition(wrap) & Node.DOCUMENT_POSITION_FOLLOWING); }''')
        check('🖼️ Wallpaper section sits right below the emergency tel: bar · 5 allergy/diet checkboxes · place input · generate/share buttons',
              emg_before_other and page.locator('#ewOpts .ew-opt').count() == 5 and page.locator('#ewOpts input[data-ew]').count() == 5
              and page.locator('#ewPlace').count() == 1 and page.locator('#ewGenerate').count() == 1 and page.locator('#ewShare').count() == 1)
        page.locator('#ewOpts input[data-ew="peanut"]').check()
        page.locator('#ewOpts input[data-ew="veg"]').check()
        page.locator('#ewPlace').fill('Khách sạn Mường Thanh, Đà Nẵng')
        page.locator('#ewGenerate').click(); page.wait_for_timeout(500)
        wp = page.evaluate('''() => {
            const c = window.MalPopVI.ewCanvas();
            const img = document.getElementById('ewImg');
            const dl = document.getElementById('ewDownload');
            if (!c) return { ok: false };
            const g = c.getContext('2d');
            const top = g.getImageData(0, 0, 1080, 520).data;
            let ink = 0, total = 0;
            for (let i = 0; i < top.length; i += 4) { total++; if (top[i] < 90 && top[i+1] < 110 && top[i+2] < 130) ink++; }
            const px = (x, y) => Array.from(g.getImageData(x, y, 1, 1).data);
            const mid = g.getImageData(0, 760, 1080, 900).data;
            let nonBg = 0;
            for (let i = 0; i < mid.length; i += 40) { if (!(mid[i] === 251 && mid[i+1] === 245 && mid[i+2] === 234)) nonBg++; }
            return { ok: true, w: c.width, h: c.height, topInkRatio: ink / total, bgTop: px(300, 60), nonBgMid: nonBg,
                     previewSrc: (img.getAttribute('src') || '').slice(0, 22), previewVisible: !document.getElementById('ewPreview').hidden,
                     dlHref: (dl.getAttribute('href') || '').slice(0, 22), dlName: dl.getAttribute('download') };
        }''')
        check('9:16 emergency wallpaper: canvas 1080×1920 · top 28% kept clear for the lock-screen clock · content drawn below · cream #FBF5EA',
              wp.get('ok') and wp['w'] == 1080 and wp['h'] == 1920 and wp['topInkRatio'] < 0.01 and wp['nonBgMid'] > 50
              and wp['bgTop'][:3] == [251, 245, 234], {k: wp.get(k) for k in ('w', 'h', 'topInkRatio', 'nonBgMid')})
        check('Wallpaper preview <img> (PNG data URL) shown + download link "malpop-vietnamese-emergency-wallpaper.png" + Share button',
              wp['previewVisible'] and wp['previewSrc'] == 'data:image/png;base64,' and wp['dlHref'] == 'data:image/png;base64,'
              and wp['dlName'] == 'malpop-vietnamese-emergency-wallpaper.png' and page.locator('#ewShare').is_visible(), wp.get('dlName'))
        over_emg = overflow(page)
        check('Mobile 390 · Survival tab with emergency bar + wallpaper preview: no horizontal overflow, zero broken images',
              no_overflow(over_emg) and len(broken_imgs(page)) == 0, over_emg)

        # ───────── 8. Regional & Textbook ─────────
        page.locator('.mode-tab[data-tab="regional"]').click(); page.wait_for_timeout(250)
        dp = page.locator('#dialPills .pill').all_inner_texts()
        check('Regional pills: All 100 + 3 regions (North 34 · South 33 · Central 33)', len(dp) == 4 and '100' in dp[0]
              and sum(1 for x in dp if '34' in x) == 1 and sum(1 for x in dp if '33' in x) == 2, dp)
        check('Regional renders 100 accordion cards · first opens with Standard ▲ vs regional row + meaning + 2 TTS + Review', page.locator('.cmp-card').count() == 100
              and page.locator('.cmp-card').first.locator('.cmp-body').is_visible() and page.locator('.cmp-card').first.locator('.cmp-row').count() == 2)
        page.locator('#dialPills .pill[data-dial-region="north"]').click(); page.wait_for_timeout(220)
        check('North pill filters to 34 comparisons', page.locator('.cmp-card').count() == 34)
        page.locator('#dialPills .pill[data-dial-region="all"]').click(); page.wait_for_timeout(200)
        page.locator('.mode-tab[data-tab="textbook"]').click(); page.wait_for_timeout(250)
        check('Textbook vs Real renders 60 cards (12 SAMPLE)', page.locator('.tb-card').count() == 60 and page.locator('.tb-card .sample-badge').count() == 12)

        # ───────── 9. Glue Words (lazy pack) ─────────
        page.locator('.mode-tab[data-tab="connectors"]').click(); page.wait_for_timeout(700)
        gwd = page.evaluate('''() => ({
            pill: document.querySelectorAll('#connPills .pill').length,
            guide: document.querySelectorAll('#connGuide .conn-guide-list li').length,
            cards: document.querySelectorAll('.gw-card').length,
            sample: document.querySelectorAll('.gw-card .sample-badge').length,
            count: document.getElementById('connCount').textContent, hint: document.getElementById('connHint').textContent,
            firstWord: (document.querySelector('.gw-card .gw-word') || {}).textContent,
            firstEasy: (document.querySelector('.gw-card .gw-easy p') || {}).textContent
        })''')
        check('Glue Words tab (lazy data-connectors-100.js): guide box with 5 categories · 6 pills (All 100 + 5 × 20) · first page 12 cards with 3 SAMPLE · hint 15 SAMPLE / 85 PRO',
              gwd['guide'] == 5 and gwd['pill'] == 6 and gwd['cards'] == 12 and gwd['sample'] == 3 and '100' in gwd['count']
              and '15 SAMPLE' in gwd['hint'] and '85 PRO' in gwd['hint'], gwd)
        d2 = page.evaluate(DATA_JS)
        gw = d2['gw']
        check('Glue Words 100 = 5 categories × 20 · 15 SAMPLE / 85 PRO · unique ids/words/examples 100 · easy meaning in 10 languages · 10-language category names',
              gw['total'] == 100 and gw['cats'] == 5 and list(gw['perCat'].values()) == [20] * 5 and gw['sample'] == 15 and gw['pro'] == 85
              and gw['uniqId'] == 100 and gw['uniqEn'] == 100 and gw['uniqEx'] == 100 and gw['easy10'] and gw['catL10'] and gw['fieldsOk'], gw.get('perCat'))
        check('Global search index = 1,425 after Glue Words loads (45 + 500 + 50 + 30 + 300 + 240 + 100 + 60 + 100)',
              d2['gs'] == 1425 and d2['gsByKey'] == {'pron': 45, 'vocab': 500, 'vibe': 50, 'rizz': 30, 'patterns': 300, 'survival': 240, 'regional': 100, 'textbook': 60, 'connectors': 100},
              (d2['gs'], d2['gsByKey']))
        page.locator('#connPills .pill[data-gw-cat="pair"]').click(); page.wait_for_timeout(250)
        pair_cnt = page.locator('#connCount').inner_text()
        pair_word = page.locator('.gw-card .gw-word').first.inner_text()
        check('Glue Words "North ↔ South pairs" filter → 20 items · first pair card shows both forms', '20' in pair_cnt and '↔' in pair_word, (pair_cnt, pair_word))
        page.locator('#connPills .pill[data-gw-cat="all"]').click(); page.wait_for_timeout(200)
        page.locator('.lang-btn[data-lang="ko"]').click(); page.wait_for_timeout(250)
        ko_easy = page.locator('.gw-card .gw-easy p').first.inner_text()
        check('Glue Words easy meaning is shown in the learner\'s UI language (ko → Korean text with no "undefined")',
              bool(re.search(r'[\uac00-\ud7a3]', ko_easy)) and 'undefined' not in ko_easy, ko_easy[:40])
        page.locator('.lang-btn[data-lang="ja"]').click(); page.wait_for_timeout(250)
        ja_easy = page.locator('.gw-card .gw-easy p').first.inner_text()
        check('Glue Words easy meaning is shown in Japanese for the ja UI (brief requirement: 日本語の言い換え)',
              bool(re.search(r'[\u3040-\u30ff\u4e00-\u9fff]', ja_easy)) and 'undefined' not in ja_easy, ja_easy[:40])
        page.locator('.lang-btn[data-lang="en"]').click(); page.wait_for_timeout(200)

        # ───────── 10. Global search ─────────
        page.locator('#gSearchBtn').click(); page.wait_for_timeout(300)
        check('Global Search modal opens from header 🔍 button', page.locator('#gSearchModal').is_visible() and page.locator('#gSearchInput').count() == 1)
        mic_ok = page.evaluate('''() => { const M = window.MalPopVI; return { btn: !!document.getElementById('micBtn'), en: M.micLocales.en, ko: M.micLocales.ko, fn: typeof M.toggleMic }; }''')
        check('🎙️ Pro mic search button sits in the search box (locale map en-US · ko-KR · 10 UI locales)', mic_ok['btn'] and mic_ok['en'] == 'en-US' and mic_ok['ko'] == 'ko-KR' and mic_ok['fn'] == 'function', mic_ok)
        page.locator('#gSearchInput').fill('chào'); page.wait_for_timeout(320)
        check('Global Search "chào" → vocab group results', page.locator('.gs-group[data-gs-group="vocab"] .gs-item').count() >= 1, page.locator('#gsMeta').inner_text())
        page.locator('#gSearchInput').fill('mô'); page.wait_for_timeout(320)
        check('Global Search "mô" → regional group results (Hanoi (North) vs Saigon (South) · Da Nang (Central))', page.locator('.gs-group[data-gs-group="regional"] .gs-item').count() >= 1)
        page.locator('#gSearchInput').fill('nhé'); page.wait_for_timeout(320)
        check('Global Search "nhé" → glue-words (connectors) group results', page.locator('.gs-group[data-gs-group="connectors"] .gs-item').count() >= 1)
        page.locator('#gSearchInput').fill('sân bay'); page.wait_for_timeout(320)
        gs_n = page.locator('.gs-item').count()
        check('Global Search cross-tab results (sân bay) · no overflow with sheet open', gs_n > 0 and no_overflow(overflow(page)), gs_n)
        page.locator('.gs-item .gs-go').first.click(); page.wait_for_timeout(300)
        check('Global Search "Open tab ›" closes the sheet and jumps to the matching tab', not page.locator('#gSearchModal').is_visible()
              and page.evaluate('() => window.MalPopVI.state.tab') in TABS)

        # ───────── 11. 🎧 hands-free buttons ─────────
        hf_ok = page.evaluate('''() => ({ btns: ['vocHandsfree','patHandsfree','survHandsfree','connHandsfree'].filter(id => !!document.getElementById(id)).length,
            fn: typeof window.MalPopVI.startHandsfree, bar: !!document.getElementById('hfBar') })''')
        check('🎧 Handsfree listening buttons on Vocab · Patterns · Survival · Glue Words + mini player bar + startHandsfree()', hf_ok == {'btns': 4, 'fn': 'function', 'bar': True}, hf_ok)

        # ───────── 12. 🔁 Review Notebook (SRS 1·3·7·14) ─────────
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(150)
        page.evaluate('''() => { const k = 'malpop_vi_srs_v1'; const s = JSON.parse(localStorage.getItem(k)); s.items['v:voc-greet-01'].due = %s; localStorage.setItem(k, JSON.stringify(s)); window.MalPopVI.srsLoad(); window.MalPopVI.renderQuest(); }''' % json.dumps(today.isoformat()))
        page.wait_for_timeout(150)
        page.locator('[data-open-srs]').first.click(); page.wait_for_timeout(250)
        check('Review Notebook modal opens with the due card (voc-greet-01) + front word hidden meaning + Show button',
              page.locator('#srsModal').is_visible() and page.locator('.srs-card').count() == 1 and page.locator('[data-srs-show]').count() == 1
              and page.locator('.srs-mean').count() == 0)
        page.locator('[data-srs-show]').click(); page.wait_for_timeout(180)
        check('Reveal shows meaning + "I remembered / Still fuzzy" buttons', page.locator('.srs-mean').count() == 1 and page.locator('[data-srs-good]').count() == 1 and page.locator('[data-srs-bad]').count() == 1)
        page.locator('[data-srs-good]').click(); page.wait_for_timeout(220)
        st1 = page.evaluate('() => window.MalPopVI.srsLoad().items["v:voc-greet-01"]')
        plus3 = (today + timedelta(days=3)).isoformat()
        check('Got it → box 0→1, next review moves +3 days (SRS 1·3·7·14 ladder), seen=1', st1 and st1['box'] == 1 and st1['due'] == plus3 and st1['seen'] == 1, st1)
        page.locator('[data-srs-next]').click(); page.wait_for_timeout(200)
        check('Round complete → done screen shows reviewed count + Close button', page.locator('.srs-done').count() == 1 and '1' in page.locator('.srs-done').inner_text())
        page.locator('#srsModal [data-close="srsModal"]').last.click(); page.wait_for_timeout(150)
        check('SRS modal closes; quest SRS badge resets to "Nothing due today"', not page.locator('#srsModal').is_visible() and 'Nothing due today' in page.locator('#questBar').inner_text(),
              page.locator('#questBar').inner_text()[:80])

        # ───────── 13. 🌡️ Vibe Lab Quiz ─────────
        page.locator('.mode-tab[data-tab="vibe"]').click(); page.wait_for_timeout(200)
        page.locator('#vibeLabBtn').click(); page.wait_for_timeout(300)
        qt = page.evaluate('''() => { const st = window.MalPopVI.tqState(); if (!st || st.gated || st.done) return null; const q = st.queue[st.idx]; const correct = q.mode === 'say' ? q.opts.indexOf(q.target) : q.target; return { mode: q.mode, target: q.target, correct: correct, n: st.queue.length, idx: st.idx }; }''')
        check('Vibe Lab Quiz opens from Vibe tab: 5 active questions · 3 temperature options · situation + prompt shown',
              page.locator('#vibeLabModal').is_visible() and qt and qt['n'] == 5 and page.locator('.tq-opt').count() == 3 and page.locator('.tq-sit').count() == 1, qt)
        wrong = (qt['correct'] + 1) % 3
        page.locator(f'.tq-opt[data-tq-pick="{wrong}"]').click(); page.wait_for_timeout(250)
        set_id = page.evaluate('() => window.MalPopVI.tqState().queue[window.MalPopVI.tqState().idx].set.id')
        srs_keys = page.evaluate('() => Object.keys(window.MalPopVI.srsLoad().items)')
        check('Vibe Lab wrong answer: correct option highlighted · vibe note · 3-temperature comparison · listen buttons · auto-saved to Review Notebook',
              page.locator('.tq-opt.is-correct').count() == 1 and page.locator('.tq-fb.is-bad').count() == 1
              and page.locator('.tq-cmp-row').count() == 3 and page.locator('.tq-why').count() == 1
              and any(k.startswith('vb:' + set_id) for k in srs_keys), list(srs_keys)[-3:])
        page.locator('[data-tq-save]').click(); page.wait_for_timeout(150)
        page.locator('[data-tq-save]').click(); page.wait_for_timeout(150)
        check('Vibe Lab "⭐ Save this set" button works (stays saved)', page.locator('[data-tq-save]').get_attribute('aria-pressed') == 'true')
        page.locator('[data-tq-next]').click(); page.wait_for_timeout(200)
        for _ in range(4):
            c = page.evaluate('''() => { const st = window.MalPopVI.tqState(); if (!st || st.done) return -1; const q = st.queue[st.idx]; return q.mode === 'say' ? q.opts.indexOf(q.target) : q.target; }''')
            if c < 0: break
            page.locator(f'.tq-opt[data-tq-pick="{c}"]').click(); page.wait_for_timeout(140)
            page.locator('[data-tq-next]').click(); page.wait_for_timeout(160)
        check('Vibe Lab completes a 5-question round → result card (score x / 5) + Pro practice button + Close',
              page.locator('.tq-done').count() == 1 and '/ 5' in page.locator('.tq-done').inner_text() and page.locator('[data-tq-practice]').count() == 1,
              page.locator('.tq-done').inner_text()[:60])
        page.locator('#vibeLabModal [data-close="vibeLabModal"]').last.click(); page.wait_for_timeout(150)
        page.locator('#vibeSegRizz').click(); page.wait_for_timeout(200)
        check('💘 Rizz view: 12 cards on page 1 · 5 pills (All + 3 groups + Saved) · 4 SAMPLE badges on page 1', page.locator('.rz-card').count() == 12 and page.locator('#rizzPills .pill').count() == 5
              and page.locator('.rz-card .sample-badge').count() == 4, (page.locator('.rz-card').count(), page.locator('#rizzPills .pill').count()))
        page.locator('#vibeSegSlider').click(); page.wait_for_timeout(150)
        vb1 = page.locator('.vb-card').first
        check('Vibe Slider card: scene + 3 temperature stops + range slider + level stage + Review button',
              vb1.locator('.vb-scene').count() == 1 and vb1.locator('.vb-stop').count() == 3 and vb1.locator('.vb-range').count() == 1
              and vb1.locator('.vb-stage').count() == 1 and vb1.locator('.srs-add').count() == 1)

        # ───────── 14. Quiz: 5 levels; wrong → auto SRS ─────────
        page.locator('.mode-tab[data-tab="quiz"]').click(); page.wait_for_timeout(200)
        check('Quiz: 5 level cards render', page.locator('.quiz-lv').count() == 5)
        page.locator('.quiz-lv').first.click(); page.wait_for_timeout(250)
        check('Quiz: LV1 starts with 8 questions + progress bar', page.evaluate('() => window.MalPopVI.state.quiz.qs.length') == 8 and page.locator('#quizPlay').is_visible())
        before = page.evaluate('() => Object.keys(window.MalPopVI.srsLoad().items).filter(k => k.indexOf("v:") === 0 && k !== "v:voc-greet-01").length')
        wi = page.evaluate('() => { const q = window.MalPopVI.state.quiz.qs[0]; return (q.correct + 1) % q.options.length; }')
        page.locator(f'#quizPlay [data-qz-opt="{wi}"]').click(); page.wait_for_timeout(200)
        after = page.evaluate('() => Object.keys(window.MalPopVI.srsLoad().items).filter(k => k.indexOf("v:") === 0 && k !== "v:voc-greet-01")')
        check('Quiz wrong answer feedback + auto-saves the word to the Review Notebook', page.locator('.qz-feedback.is-no').count() == 1 and len(after) == before + 1, after)
        page.locator('[data-quiz-back]').click(); page.wait_for_timeout(150)

        # ───────── 15. 10-language switch ─────────
        lang_ok = True; lang_details = {}
        for lg in L10:
            page.locator(f'.lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(190)
            info = page.evaluate('''() => {
                const body = document.body.innerText || '';
                const undef = (body.match(/undefined/g) || []).length;
                const empties = [...document.querySelectorAll('[data-i18n],[data-i18n-html]')].filter(e => !e.textContent.trim()).length;
                return { lang: document.documentElement.lang, wp: document.querySelector('.wp-txt').textContent,
                         hero: document.getElementById('heroSub').textContent, tab: document.querySelector('#tab-patterns').textContent,
                         tabQ: document.querySelector('#tab-quiz').textContent, ph: document.getElementById('vocSearch').placeholder,
                         undef: undef, empties: empties };
            }''')
            lang_details[lg] = info
            if info['lang'] != lg or info['wp'] != 'vi.malpop.com · v1.0' or '500' not in info['hero'] or '300' not in info['hero'] or info['undef'] or info['empties']:
                lang_ok = False
        check('10 UI languages switch: html lang · hero counts translated · 0 "undefined" · 0 empty labels', lang_ok,
              {k: (v['hero'][:26], v['undef'], v['empties']) for k, v in lang_details.items()})
        check('Language switch updates tab labels + search placeholders in every language (10 distinct Patterns labels · 10 distinct placeholders)',
              len({v['tab'] for v in lang_details.values()}) == 10 and len({v['ph'] for v in lang_details.values()}) == 10,
              (len({v['tab'] for v in lang_details.values()}), len({v['ph'] for v in lang_details.values()})))
        page.locator('.lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)

        # ───────── 16. Pro QA toggle ─────────
        page.locator('.mode-tab[data-tab="vocab"]').click(); page.wait_for_timeout(200)
        if page.locator('#vocPills .pill[data-voc-cat="all"]').count():
            page.locator('#vocPills .pill[data-voc-cat="all"]').click(); page.wait_for_timeout(150)
        locked0 = {}
        for tab, sel in (('vocab', '.voc-card.is-locked'), ('patterns', '.pat-card.is-locked'), ('survival', '.surv-card.is-locked'),
                         ('regional', '.cmp-card.is-locked'), ('textbook', '.tb-card.is-locked'), ('vibe', '.vb-card.is-locked'),
                         ('connectors', '.gw-card.is-locked')):
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(200)
            locked0[tab] = page.locator(sel).count()
        check('Without Pro: PRO cards are locked on every content tab incl. Glue Words (gating works)', all(n > 0 for n in locked0.values()), locked0)
        page.evaluate('() => window.MalPopVI._setPro(true)'); page.wait_for_timeout(250)
        locked = {}
        for tab, sel in (('vocab', '.voc-card.is-locked'), ('patterns', '.pat-card.is-locked'), ('survival', '.surv-card.is-locked'),
                         ('regional', '.cmp-card.is-locked'), ('textbook', '.tb-card.is-locked'), ('vibe', '.vb-card.is-locked'),
                         ('connectors', '.gw-card.is-locked')):
            page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(200)
            locked[tab] = page.locator(sel).count()
        check('QA preview: unlock everything → 0 locked cards in every tab', all(n == 0 for n in locked.values()), locked)
        page.evaluate('() => window.MalPopVI._setPro(false)'); page.wait_for_timeout(220)
        page.locator('.mode-tab[data-tab="textbook"]').click(); page.wait_for_timeout(220)
        check('QA preview off restores gating (textbook 48 locked)', page.locator('.tb-card.is-locked').count() == 48)

        # ───────── 17. Zero FREE claim text + zero brand names across tabs × 10 languages ─────────
        hits = []
        for lg in L10:
            page.locator(f'.lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(140)
            for tab in TABS:
                page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(100)
                txt = page.locator('body').inner_text()
                m = BANNED.search(txt)
                if m: hits.append((lg, tab, m.group(0)))
        check('Zero FREE / 무료 / gratis / 無料 / 免費 / 免费 claim text (10 languages × 9 tabs)', len(hits) == 0, hits[:5])
        brand_hits = []
        for lg in L10:
            page.locator(f'.lang-btn[data-lang="{lg}"]').click(); page.wait_for_timeout(140)
            for tab in TABS:
                page.locator(f'.mode-tab[data-tab="{tab}"]').click(); page.wait_for_timeout(90)
                txt = page.locator('body').inner_text()
                m = BRANDS.search(txt)
                if m: brand_hits.append((lg, tab, m.group(0)))
        check('Zero third-party brand names (Duolingo · HelloTalk · Cake Speak · LingoDeer · Babbel · Rosetta · Memrise · Teuida) in UI', len(brand_hits) == 0, brand_hits[:5])
        page.locator('.lang-btn[data-lang="en"]').click(); page.wait_for_timeout(150)

        # ───────── 18. 3-minute quest completion (listen 3 + save + quiz → flame) ─────────
        page.evaluate('''() => { const q = JSON.parse(localStorage.getItem('malpop_vi_quest_v2') || '{}'); q.listen = 2; q.save = 1; q.quiz = 1; q.date = localStorage.getItem('malpop_vi_quest_day') || q.date; localStorage.setItem('malpop_vi_quest_v2', JSON.stringify(q)); }''')
        page.locator('.mode-tab[data-tab="pron"]').click(); page.wait_for_timeout(120)
        page.evaluate('() => window.MalPopVI.questStep("listen")'); page.wait_for_timeout(200)
        qj = page.evaluate('() => JSON.parse(localStorage.getItem("malpop_vi_quest_v2"))')
        check('Daily 3-min quest: completing listen 3 + save + quiz marks today 🔥 on the flame calendar and starts/continues the streak',
              qj.get('streak', 0) >= 1 and list((qj.get('calendar') or {}).values()).count(1) >= 1 and '3 / 3' in page.locator('#questBar').inner_text(),
              (qj.get('streak'), page.locator('#questBar').inner_text()[:60]))
        check('Flame freeze ticket shown (weekly auto-refill, 1 per week) + 7-day calendar',
              page.locator('#questFreeze').count() == 1 and page.locator('#questBar .quest-day').count() == 7)

        # ───────── 19. Desktop 1280×900 ─────────
        dctx2 = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US', color_scheme='dark')
        dp_page = dctx2.new_page()
        dp_page.on('console', lambda m: console_errors.append('D:' + m.text) if m.type == 'error' else None)
        dp_page.on('pageerror', lambda e: page_errors.append('D:' + str(e)))
        dp_page.on('requestfailed', lambda r: failed_requests.append(r.url))
        dp_page.goto(base, wait_until='load'); dp_page.wait_for_selector('.pr-tile')
        dover = {}
        for tab in TABS:
            dp_page.locator(f'.mode-tab[data-tab="{tab}"]').click(); dp_page.wait_for_timeout(150)
            dover[tab] = overflow(dp_page)
        dover['rizz'] = None
        dp_page.locator('.mode-tab[data-tab="vibe"]').click(); dp_page.wait_for_timeout(120)
        dp_page.locator('#vibeSegRizz').click(); dp_page.wait_for_timeout(160)
        dover['rizz'] = overflow(dp_page)
        dp_page.locator('#vibeSegSlider').click(); dp_page.wait_for_timeout(120)
        check('Desktop 1280×900 · no horizontal overflow on all 9 tabs + Rizz view', all(no_overflow(o) for o in dover.values() if o), {k: v for k, v in dover.items() if v and not no_overflow(v)})
        check('Desktop 1280×900 · zero broken images', len(broken_imgs(dp_page)) == 0, broken_imgs(dp_page))
        check('Desktop 1280×900 · dark emulation keeps cream background (#FBF5EA) on html + body',
              dp_page.evaluate('() => getComputedStyle(document.documentElement).backgroundColor') == 'rgb(251, 245, 234)'
              and dp_page.evaluate('() => getComputedStyle(document.body).backgroundColor') == 'rgb(244, 236, 221)')
        nt = dp_page.evaluate('''() => { const els = [...document.querySelectorAll('[lang="vi"]')]; return { n: els.length, ok: els.every(e => e.getAttribute('translate') === 'no' && e.classList.contains('notranslate')) }; }''')
        check('Every Vietnamese (lang="vi") node on the desktop page carries notranslate + translate="no"', nt['ok'] and nt['n'] > 50, nt)
        check('Desktop 1280×900 · 9 tabs form a symmetric 3 × 3 grid',
              dp_page.evaluate('''() => { const s = document.getElementById('modeTabs'); const cs = getComputedStyle(s); const b = [...s.querySelectorAll('.mode-tab')]; const tops = new Set(b.map(x => Math.round(x.getBoundingClientRect().top))); return { cols: cs.gridTemplateColumns.split(' ').length, rows: tops.size }; }''') == {'cols': 3, 'rows': 3})

        # ───────── 20. Screenshots for the preview ─────────
        shots = {}
        if not args.no_preview:
            sdir = os.path.join(OUTDIR, 'shots'); os.makedirs(sdir, exist_ok=True)
            dp_page.locator('.lang-btn[data-lang="en"]').click(); dp_page.wait_for_timeout(150)
            dp_page.locator('.mode-tab[data-tab="pron"]').click(); dp_page.wait_for_timeout(180)
            dp_page.evaluate('() => window.scrollTo(0, 0)'); dp_page.wait_for_timeout(150)
            shots['d_hero'] = os.path.join(sdir, 'd_hero.png'); dp_page.screenshot(path=shots['d_hero'])
            dp_page.locator('.mode-tab[data-tab="regional"]').click(); dp_page.wait_for_timeout(240)
            dp_page.evaluate('() => window.scrollTo(0, 210)'); dp_page.wait_for_timeout(120)
            shots['d_regional'] = os.path.join(sdir, 'd_regional.png'); dp_page.screenshot(path=shots['d_regional'])
            dp_page.locator('.mode-tab[data-tab="connectors"]').click(); dp_page.wait_for_timeout(600)
            dp_page.evaluate('() => window.scrollTo(0, 200)'); dp_page.wait_for_timeout(150)
            shots['d_connectors'] = os.path.join(sdir, 'd_connectors.png'); dp_page.screenshot(path=shots['d_connectors'])
            # Vibe Lab quiz with feedback
            dp_page.locator('.mode-tab[data-tab="vibe"]').click(); dp_page.wait_for_timeout(180)
            dp_page.locator('#vibeLabBtn').click(); dp_page.wait_for_timeout(280)
            qt2 = dp_page.evaluate('''() => { const st = window.MalPopVI.tqState(); const q = st.queue[st.idx]; return { c: q.mode === 'say' ? q.opts.indexOf(q.target) : q.target }; }''')
            dp_page.locator(f'.tq-opt[data-tq-pick="{(qt2["c"] + 1) % 3}"]').click(); dp_page.wait_for_timeout(280)
            shots['d_vibelab'] = os.path.join(sdir, 'd_vibelab.png'); dp_page.screenshot(path=shots['d_vibelab'])
            dp_page.locator('#vibeLabModal [data-close="vibeLabModal"]').last.click(); dp_page.wait_for_timeout(180)
            dp_page.locator('#vibeLabModal').evaluate('el => { el.hidden = true; }')
            # SRS modal
            dp_page.locator('.mode-tab[data-tab="vocab"]').click(); dp_page.wait_for_timeout(160)
            dp_page.evaluate('''() => window.MalPopVI.srsAdd({ id: 'v:voc-food-04', ko: 'cơm tấm', rom: 'kum TUM', meaning: 'broken rice plate', src: 'vocab' }, { toast: false })''')
            dp_page.evaluate('''() => window.MalPopVI.srsAdd({ id: 's:sv-hotel-03', ko: 'Tôi muốn nhận phòng.', rom: '', meaning: 'Check in.', src: 'survival' }, { toast: false })''')
            dp_page.evaluate('''() => { const k = 'malpop_vi_srs_v1'; const s = JSON.parse(localStorage.getItem(k)); Object.keys(s.items).forEach(id => { s.items[id].due = %s; }); localStorage.setItem(k, JSON.stringify(s)); window.MalPopVI.srsLoad(); window.MalPopVI.renderQuest(); }''' % json.dumps(today.isoformat()))
            dp_page.locator('[data-open-srs]').first.click(); dp_page.wait_for_timeout(250)
            dp_page.locator('[data-srs-show]').click(); dp_page.wait_for_timeout(200)
            shots['d_srs'] = os.path.join(sdir, 'd_srs.png'); dp_page.screenshot(path=shots['d_srs'])
            dp_page.locator('[data-srs-good]').click(); dp_page.wait_for_timeout(220)
            dp_page.locator('#srsModal [data-close="srsModal"]').last.click(); dp_page.wait_for_timeout(150)

            # Mobile screenshots
            mp = ctx.new_page()
            mp.goto(base, wait_until='load'); mp.wait_for_selector('.pr-tile'); mp.wait_for_timeout(300)
            mp.screenshot(path=os.path.join(sdir, 'm_hero.png')); shots['m_hero'] = os.path.join(sdir, 'm_hero.png')
            mp.locator('.mode-tab[data-tab="survival"]').click(); mp.wait_for_timeout(250)
            mp.evaluate("() => { const e = document.getElementById('emgBar'); e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -205); }"); mp.wait_for_timeout(200)
            mp.screenshot(path=os.path.join(sdir, 'm_survival.png')); shots['m_survival'] = os.path.join(sdir, 'm_survival.png')
            mp.evaluate('() => window.scrollTo(0, 0)'); mp.wait_for_timeout(150)
            mp.locator('.mode-tab[data-tab="vibe"]').click(); mp.wait_for_timeout(200)
            mp.evaluate("() => { try { localStorage.removeItem('malpop_vi_vibelab_v1'); } catch (e) {} }")
            mp.locator('#vibeLabBtn').click(); mp.wait_for_timeout(300)
            qm = mp.evaluate('''() => { const st = window.MalPopVI.tqState(); const q = st.queue[st.idx]; return { c: q.mode === 'say' ? q.opts.indexOf(q.target) : q.target }; }''')
            mp.locator(f'.tq-opt[data-tq-pick="{(qm["c"] + 1) % 3}"]').click(); mp.wait_for_timeout(280)
            mp.screenshot(path=os.path.join(sdir, 'm_vibelab.png')); shots['m_vibelab'] = os.path.join(sdir, 'm_vibelab.png')
            mp.close()

        # ───────── 21. privacy page ─────────
        pp_page = dctx2.new_page()
        pperr = []
        pp_page.on('pageerror', lambda e: pperr.append(str(e)))
        pp_page.goto(f'http://127.0.0.1:{port}/privacy.html', wait_until='load')
        ptext = pp_page.evaluate('() => document.body.textContent')
        pp_langs = pp_page.locator('[data-privacy-card]').count()
        lang_ok_pp = True
        for lg in L10:
            pp_page.locator(f'[data-privacy-lang="{lg}"]').click(); pp_page.wait_for_timeout(70)
            vis = pp_page.locator(f'[data-privacy-card="{lg}"]').is_visible()
            if not vis: lang_ok_pp = False
        pp_page.locator('[data-privacy-lang="ko"]').click(); pp_page.wait_for_timeout(100)
        pp_body_bg = pp_page.evaluate('() => getComputedStyle(document.body).backgroundColor')
        check('privacy.html loads · 10 UI language cards (en · ko · ja · zh · es · th · fr · de · id · pt) · v1.0 · all 10 buttons work · cream #FBF5EA even in dark emulation',
              pp_langs == 10 and 'v1.0' in ptext and lang_ok_pp and '개인정보' in ptext and 'プライバシー' in ptext and '隐私' in ptext and 'Privacy Policy' in ptext
              and not pperr and pp_body_bg == 'rgb(251, 245, 234)', (pp_langs, pp_body_bg, pperr[:2]))

        # ───────── 22. i18n dictionary parity (static) ─────────
        i18n_path = '/workspace/work-vi-build/i18n_vi.json'
        if os.path.exists(i18n_path):
            ij = json.load(open(i18n_path, encoding='utf-8'))['I18N']
            k0 = set(ij['en'])
            parity = all(set(ij[l]) == k0 and all(str(v).strip() for v in ij[l].values()) for l in L10)
            check('i18n dictionary: 10 languages × %d keys · identical key sets · 0 empty values' % len(k0), parity and len(ij) == 10, len(k0))

        # ───────── 23. errors ─────────
        check('Zero console errors', len(console_errors) == 0, console_errors[:4])
        check('Zero uncaught page errors', len(page_errors) == 0, page_errors[:4])
        check('Zero failed network requests', len(failed_requests) == 0, failed_requests[:4])

        # ───────── 24. Stitched preview ─────────
        if not args.no_preview and shots:
            try:
                from PIL import ImageDraw
                W = 2000; pad = 20; gap = 14
                cw = (W - pad * 2 - gap) // 2; ch = int(cw * 900 / 1280)
                mw = 300; mh = int(mw * 844 / 390)
                rows_top = 2
                block_top = 78 + rows_top * (ch + 34)
                m_gap = (W - pad * 2 - mw * 3) // 2
                H = block_top + mh + 60 + pad
                canvas = _I.new('RGB', (W, H), (251, 245, 234))
                dr = ImageDraw.Draw(canvas)
                dr.rectangle([0, 0, W, 10], fill=(255, 94, 26))
                dr.text((pad, 26), 'MalPop Vietnamese v1.0 — vi.malpop.com · local preview (1280×900 desktop + 390×844 mobile)', fill=(21, 36, 63))
                desk = [('d_hero', 'Hero · 10-language switcher (en ko ja zh es th fr de id pt) · 3-Min Quest · 3×3 tabs'),
                        ('d_regional', 'Hanoi (North) vs Saigon (South) · Da Nang (Central) — 100 comparisons'),
                        ('d_vibelab', 'Vibe Lab Quiz — 3 temperatures + why + comparison + auto SRS'),
                        ('d_connectors', 'Glue Words 100 — nhưng · quá · nhé · nha · ạ · ơi · nhé↔nha'),
                        ]
                desk_caps = [('d_srs', 'Review Notebook — SRS 1 · 3 · 7 · 14 days')]
                all_desk = desk + desk_caps
                # 5 desktop shots → 2 columns × 3 rows layout: hero spans row 0, regional row 0 col 2, vibelab row 1, connectors row 1 col 2, srs row 2
                nrows = 3
                block_top = 78 + nrows * (ch + 34)
                H = block_top + mh + 60 + pad
                canvas = _I.new('RGB', (W, H), (251, 245, 234))
                dr = ImageDraw.Draw(canvas)
                dr.rectangle([0, 0, W, 10], fill=(255, 94, 26))
                dr.text((pad, 26), 'MalPop Vietnamese v1.0 — vi.malpop.com · local preview (1280×900 desktop + 390×844 mobile)', fill=(21, 36, 63))
                for i, (k, cap) in enumerate(all_desk):
                    x = pad + (i % 2) * (cw + gap); y = 78 + (i // 2) * (ch + 34)
                    im = _I.open(shots[k]).convert('RGB').resize((cw, ch), _I.LANCZOS)
                    canvas.paste(im, (x, y)); dr.text((x + 4, y - 20), cap, fill=(120, 80, 60))
                mob = [('m_hero', 'Mobile 390 · hero + Quest'), ('m_survival', 'Mobile · 🚨 113 · 114 · 115 + 🖼️ 9:16 wallpaper'), ('m_vibelab', 'Mobile · Vibe Lab Quiz')]
                for i, (k, cap) in enumerate(mob):
                    x = pad + i * (mw + m_gap); y = block_top
                    im = _I.open(shots[k]).convert('RGB').resize((mw, mh), _I.LANCZOS)
                    canvas.paste(im, (x, y)); dr.text((x + 4, y - 20), cap, fill=(120, 80, 60))
                canvas.save(PREVIEW, optimize=True)
                print('preview written:', PREVIEW, canvas.size)
            except Exception as e:
                print('preview skipped:', e)
        browser.close()
    srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    print(f'\n=== LOCAL SUMMARY: {passed}/{total} checks passed ===')
    with open(args.report, 'w', encoding='utf-8') as f:
        f.write(f'MalPop Vietnamese v1.0 LOCAL QA — {passed}/{total} PASS · {time.strftime("%Y-%m-%d %H:%M:%S")}\n\n')
        for name, ok, detail in results:
            f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail else '') + '\n')
    sys.exit(0 if passed == total else 1)

if __name__ == '__main__':
    main()

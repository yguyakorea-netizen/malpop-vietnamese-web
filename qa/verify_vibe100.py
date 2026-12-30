#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""🌡️ MalPop tl / vi / es — Vibe Slider 100 sets (300 lines) + old '50' labels fixed + B2 +150 Vibe MP3 QA.

Checks
  A. Repo data: Vibe 100 sets (20 categories × 5) · 300 unique lines · 20 SAMPLE / 80 PRO · 10-language category names
     tl: data-vibe.js (50) + data-vibe-2.js (+50 → 100) · es: data-vibe.js (50) + data-vibe-ext.js (+50 → 100, 4-language scene/meaning)
     vi: data-vibe.js (50) + lazy data-vibe-ext.js (50) — already 100, only the old '50' labels were fixed
     B2_AUDIO_MAP = 3,720 (tl) / 1,570 (vi) / 1,720 (es) · audio/b2_map.json mirror · repo MP3 untouched (0 new)
     styles.css / privacy.html / vipPass sha unchanged · base data-vibe.js unchanged
  B. --b2: S3 ListObjectsV2 (Class C only): prefix objects == 3,720 / 1,570 / 1,720 (tl/es: 150 new keys present + size match)
  C. Playwright (default LOCAL · B2 URLs intercepted + aborted → 0 Class B):
     Vibe tab (100) · Slider · 100 · count 100 · 20 SAMPLE / 80 PRO · 20 categories pills · new category = 5 sets
     guest lock on a new PRO set · Pro unlock → slider 3 levels (casual/polite/formal) · sampleAudioFor → B2 URL
     10 UI languages no {placeholders} · 390 / 360 / 1280 overflow 0 · console errors 0
     --play: real <audio> playback of a new B2 clip (1.0x + 0.8x) · --live: run against the live site

Usage:
  python3 qa/verify_vibe100.py                 # LOCAL UI QA (B2 aborted)
  python3 qa/verify_vibe100.py --b2            # + ListObjectsV2
  python3 qa/verify_vibe100.py --play          # LOCAL + real B2 <audio> playback
  python3 qa/verify_vibe100.py --live          # LIVE UI QA
  python3 qa/verify_vibe100.py --live --play --b2
"""
import argparse, functools, hashlib, http.server, json, os, re, socketserver, subprocess, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
WORK = '/workspace/work-vibe100'
CLIPS = json.load(open(os.path.join(WORK, 'vibe_clips.json'), encoding='utf-8'))['clips'] if os.path.exists(os.path.join(WORK, 'vibe_clips.json')) else []

CNAME = open(os.path.join(ROOT, 'CNAME')).read().strip() if os.path.exists(os.path.join(ROOT, 'CNAME')) else ''
SITE = 'tl' if 'tl.malpop' in CNAME or 'tagalog' in CNAME else ('vi' if 'vi.malpop' in CNAME or 'vietnamese' in CNAME else 'es')
LIVE = {'tl': 'https://tl.malpop.com/', 'vi': 'https://vi.malpop.com/', 'es': 'https://es.malpop.com/'}[SITE]
VER = 'app.js?v=20261230vibe100'

CFG = {
    'tl': dict(sets=100, lines=300, cats=20, b2=3720, b2old=3570, newn=150, mp3=502, sample=367,
               pro_key='malpop_tl_pro_v1', pro_val='{"pro":true,"plan":"vip"}', api='MalPopTL', audfn='sampleAudioFor',
               b2base='https://f004.backblazeb2.com/file/malpop-audio/tagalog/audio/b2/',
               new_cats=['family', 'market', 'transport', 'food', 'school', 'health', 'neighbor', 'delivery', 'money', 'online'],
               new_cat='family', new_cat_name='Family', sample_set='vb-family-01', pro_set='vb-family-02',
               tab_needle='Vibe (100)', title_needle='100 temperature trios', count_needle='100 situations', seg_needle='Slider · 100',
               pills=22, pill_sel='[data-vb-cat="family"]', tab_sel='#tab-vibe', ext_script='data-vibe-2.js',
               data_sha='2a49590c24b9f997', styles_sha='fe41fbc82716033204108e3631425e08409a1de6d74423d159fdf3e41979bb47',
               privacy_sha='bd9a3ba4752cefcad71e94d7d84526433c0a4a3efdff692c0589360f29b073e9',
               vip_sha='579485de18ba7a9a89b18b69971e9f1f8b7b5abe655b0d4372a097c8caaa8c79',
               langs=['en', 'ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'pt']),
    'vi': dict(sets=100, lines=300, cats=20, b2=1570, b2old=1570, newn=0, mp3=394, sample=394,
               pro_key='malpop_vi_pro_v1', pro_val='{"pro":true,"plan":"qa","checkedAt":1}', api='MalPopVI', audfn='sampleAudioFile',
               b2base='https://f004.backblazeb2.com/file/malpop-audio/vietnamese/audio/b2/',
               new_cats=['family', 'neighbor', 'shopping', 'travel', 'health', 'opinion', 'invitation', 'compliment', 'refuse', 'online'],
               new_cat='family', new_cat_name='Family', sample_set='vb-family-01', pro_set='vb-family-02',
               tab_needle='Vibe (100)', title_needle='100 temperature trios', count_needle='100 situations', seg_needle='Slider · 100',
               pills=22, pill_sel='[data-vb-cat="family"]', tab_sel='.mode-tab[data-tab="vibe"]', ext_script=None,
               data_sha='198117ae6d4391b7', styles_sha='8084cd1da77cc6e9acddd98d145e3aced8a9698b1a063a54790f84f18550c76c',
               privacy_sha='d7d9af81e7542b72f38831eba7537f6794907df197c27d25f7b3be635edcf027',
               vip_sha='41887a670d9c3246f0418f0213998646a096e659952ebb24d44c24720360894a',
               langs=['en', 'ko', 'ja', 'zh', 'es', 'th', 'fr', 'de', 'id', 'pt']),
    'es': dict(sets=100, lines=300, cats=20, b2=1720, b2old=1570, newn=150, mp3=342, sample=342,
               pro_key='malpop_es_pro_v1', pro_val='1', api='MalPopES', audfn='sampleAudioFile',
               b2base='https://f004.backblazeb2.com/file/malpop-audio/spanish/audio/b2/',
               new_cats=['family', 'work', 'health', 'hotel', 'study', 'bank', 'neighbor', 'delivery', 'invitation', 'online'],
               new_cat='family', new_cat_name='Family', sample_set='vb-051', pro_set='vb-052',
               tab_needle='Vibe & Rizz (300)', title_needle='100 politeness trios', count_needle='100 trios', seg_needle='Slider · 100',
               pills=21, pill_sel='[data-vibe-cat="family"]', tab_sel='.mode-tab[data-tab="vibe"]', ext_script='data-vibe-ext.js',
               data_sha='7daa4ab6dbf76f61', styles_sha='6750f04409543e96706947f87b06da6824056a07c83f1ffbac17e7e6d2060e58',
               privacy_sha='f137584b2f5945ac1f05c18656eb1ac5e4713e85eaf78e7e137d0a3211283a04',
               vip_sha='b86dcce1e243c80b52a39da2e5b5905c033d7f624133bf2dbad10a3f1bf45a38',
               langs=['en', 'ko', 'ja', 'zh', 'vi', 'th', 'fr', 'de', 'id', 'pt']),
}[SITE]
NEW = [c for c in CLIPS if c['site'] == SITE]
LANGS = CFG['langs']

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:260]) if detail != '' else ''), flush=True)
    return ok


def sha_file(p):
    return hashlib.sha256(open(p, 'rb').read()).hexdigest()


def sha_bytes(b):
    return hashlib.sha256(b).hexdigest()


def extract_json_obj(s, marker):
    i = s.index(marker) + len(marker)
    obj, end = json.JSONDecoder().raw_decode(s[i:].lstrip())
    return obj


def load_js_var(path, marker):
    s = open(path, encoding='utf-8').read()
    return extract_json_obj(s, marker)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def start_server():
    handler = functools.partial(Quiet, directory=ROOT)

    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True

    srv = TS(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, 'http://127.0.0.1:%d/' % port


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


HOOK = """
  window.__lastAudio = null;
  (function(){
    var orig = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function(){ window.__lastAudio = this; return orig.apply(this, arguments); };
  })();
"""


def load_vibe_sets():
    """Return (items, categories, base_items_count) merged like the app does."""
    base = load_js_var(os.path.join(ROOT, 'data-vibe.js'), 'window.MALPOP_%s_VIBE = ' % SITE.upper())
    items = list(base['items'])
    cats = list(base['categories'])
    nbase = len(items)
    if SITE == 'tl':
        ext = load_js_var(os.path.join(ROOT, 'data-vibe-2.js'), 'window.MALPOP_TL_VIBE_2 = ')
        items += ext['items']; cats += ext['categories']
    elif SITE == 'vi':
        s = open(os.path.join(ROOT, 'data-vibe-ext.js'), encoding='utf-8').read()
        i = s.index('window.MALPOP_VI_VIBE_PACKS.push(') + len('window.MALPOP_VI_VIBE_PACKS.push(')
        pk, _ = json.JSONDecoder().raw_decode(s[i:])
        items += pk['items']; cats += pk['categories']
    else:
        ext = load_js_var(os.path.join(ROOT, 'data-vibe-ext.js'), 'window.MALPOP_ES_VIBE_EXT = ')
        items += ext['items']; cats += ext['categories']
    return items, cats, nbase


def static_checks():
    items, cats, nbase = load_vibe_sets()
    ids = [x['id'] for x in items]
    if SITE in ('tl', 'vi'):
        texts = [l['t'] for it in items for l in it['levels']]
    else:
        texts = [l['es'] for it in items for l in it['levels']]
    check('data · Vibe %d sets · %d lines · unique ids %d · unique lines %d' % (len(items), len(texts), len(set(ids)), len(set(texts))),
          len(items) == CFG['sets'] and len(texts) == CFG['lines'] and len(set(ids)) == CFG['sets'] and len(set(texts)) == CFG['lines'],
          (len(items), len(texts), len(set(ids)), len(set(texts))))
    check('data · base 50 sets unchanged (%d) + extension %d sets → 100' % (nbase, len(items) - nbase),
          nbase == 50 and len(items) - nbase == 50 and sha_file(os.path.join(ROOT, 'data-vibe.js'))[:16] == CFG['data_sha'])
    check('data · 20 categories · unique category ids · 5 sets each', len(cats) == 20 and len(set(c['id'] for c in cats)) == 20
          and all(sum(1 for x in items if x['cat'] == c['id']) == 5 for c in cats), len(cats))
    from collections import Counter
    tc = Counter(x['tier'] for x in items)
    sample_first = all(it['tier'] == 'sample' for it in items if it['id'] in {x['id'] for x in items if x['id'] in ids and items.index(it) % 5 == 0 and False})
    sampleOfCat = all(sum(1 for x in items if x['cat'] == c['id'] and x['tier'] == 'sample') == 1
                      and [x for x in items if x['cat'] == c['id']][0]['tier'] == 'sample' for c in cats)
    check('data · 20 SAMPLE / 80 PRO · first set of every category is SAMPLE', tc.get('sample') == 20 and tc.get('pro') == 80 and sampleOfCat, dict(tc))
    if SITE in ('tl', 'vi'):
        ok = all(len(it['levels']) == 3 and [l['lv'] for l in it['levels']] == ['casual', 'polite', 'formal']
                 and all(l.get('t') and l.get('note') for l in it['levels']) and it.get('scene') for it in items)
        check('data · every set: 3 levels casual→polite→formal with t + note + scene', ok)
        ok10 = all(all(c.get('name_' + l) for l in LANGS) for c in cats)
        check('data · 20 category names in 10 UI languages (%s)' % ' '.join(LANGS), ok10)
    else:
        ok = all(len(it['levels']) == 3 and all(l.get('es') and all(l.get('t', {}).get(l2) for l2 in ('en', 'ko', 'ja', 'zh')) for l in it['levels'])
                 and all(it.get('scene', {}).get(l2) for l2 in ('en', 'ko', 'ja', 'zh')) for it in items)
        check('data · every set: 3 levels (es + t en/ko/ja/zh) + scene in 4 languages', ok)
        ok4 = all(all(c.get('name', {}).get(l2) for l2 in ('en', 'ko', 'ja', 'zh')) for c in cats)
        check('data · 20 category names in 4 languages (en/ko/ja/zh)', ok4)
    if CFG['newn']:
        newitems = items[nbase:]
        newids = [x['id'] for x in newitems]
        okn = [x['cat'] for x in newitems] == sum([[c] * 5 for c in CFG['new_cats']], [])
        first = newitems[0]['id']
        check('data · +50 new sets (10 new categories × 5 · %s … %s) · ids unique' % (first, newids[-1]), okn and first == CFG['sample_set'] and newids[-1] == (NEW[-1]['item_id'] if NEW else ''))
        newtexts = set(texts[-150:])
        check('data · +150 new lines unique vs the base 150 lines', len(newtexts) == 150 and not (set(texts[:150]) & newtexts))
    else:
        check('data · vi Vibe already 100 sets (50 base + 50 lazy ext) · no new sets needed', len(items) == 100)

    # ── B2 map ──
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    b2 = extract_json_obj(app, '  var B2_AUDIO_MAP = ')
    b2j = json.load(open(os.path.join(ROOT, 'audio', 'b2_map.json'), encoding='utf-8'))
    newmap_ok = all(b2.get(c['key']) == c['file_id'] for c in NEW) if NEW else True
    check('B2_AUDIO_MAP = %d keys (old %d + Vibe %d) · unique ids %d · b2_map.json count %s mirror equal' % (len(b2), CFG['b2old'], len(NEW), len(set(b2.values())), b2j.get('count')),
          len(b2) == CFG['b2'] and len(set(b2.values())) == CFG['b2'] and newmap_ok and b2j.get('count') == CFG['b2'] and b2j.get('map') == b2
          and (len(b2j.get('vibe', [])) == CFG['newn']), (len(b2), len(set(b2.values())), newmap_ok, b2j.get('count'), len(b2j.get('vibe', []))))
    if NEW:
        check('B2 Vibe anchors: %s → %s · %s → %s' % (NEW[0]['file_id'], b2.get(NEW[0]['key']), NEW[-1]['file_id'], b2.get(NEW[-1]['key'])),
              b2.get(NEW[0]['key']) == NEW[0]['file_id'] and b2.get(NEW[-1]['key']) == NEW[-1]['file_id'])

    # ── repo MP3 untouched ──
    mp3s = []
    for dp, dn, fn in os.walk(ROOT):
        if '.git' in dp.split(os.sep):
            continue
        for f in fn:
            if f.endswith('.mp3'):
                mp3s.append(os.path.join(dp, f))
    check('repo MP3 untouched · total %d · sample %d · 0 new Vibe MP3 in repo' % (len(mp3s), len([p for p in mp3s if '/audio/sample/' in p])),
          len(mp3s) == CFG['mp3'] and len([p for p in mp3s if '/audio/sample/' in p]) == CFG['sample']
          and not [p for p in mp3s if os.path.basename(p)[:-4] in {c['file_id'] for c in NEW}],
          (len(mp3s), [os.path.basename(p) for p in mp3s if os.path.basename(p)[:-4] in {c['file_id'] for c in NEW}][:3], len(NEW)))

    # ── untouched files ──
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    check('styles.css · privacy.html · vipPass sha256 unchanged',
          sha_file(os.path.join(ROOT, 'styles.css')) == CFG['styles_sha'] and sha_file(os.path.join(ROOT, 'privacy.html')) == CFG['privacy_sha']
          and sha_bytes(re.search(r'<script id="vipPass">.*?</script>', idx, re.S).group(0).encode()) == CFG['vip_sha'])

    # ── index.html / old '50' labels ──
    old_hits = [s for s in ('>🌡️ Slider · 50<', 'id="vibeCount">50<', 'Vibe (50)', 'Vibe Slider — 50', '50 temperature trios', '50 politeness trios', '50 vibe trios', '50 vibe ·') if s in idx]
    check('index.html · old Vibe "50" labels gone · app.js?v=20261230vibe100', not old_hits and idx.count(VER) == 1, old_hits)
    if SITE == 'tl':
        check('index.html · data-vibe-2.js script tag · tab 100 · 100 vibe trios · 16,120 meta', 'data-vibe-2.js' in idx and 'Vibe (100)' in idx and '100 Vibe Slider trios' in idx and '16,120' in idx)
    elif SITE == 'es':
        check('index.html · data-vibe-ext.js script tag · 100 trios · 16,050 meta', 'data-vibe-ext.js' in idx and '100 Vibe Slider politeness trios' in idx and '16,050' in idx and 'Vibe &amp; Rizz (300)' in idx)
    else:
        check('index.html · 100 vibe · Vibe (100) tab · app.js?v=20261230vibe100', 'Vibe (100)' in idx and '100 vibe' in idx)
    stale = [ln for ln in app.split('\n') if len(ln) < 400 and re.search(r'(VIBE SLIDER \(50\)|the 50 Vibe sets|data-vibe\.js \(50\) · data-rizz)', ln)]
    check('app.js · stale Vibe-50 comments gone', not stale, stale[:2])
    return app, b2


def b2_checks(b2):
    try:
        import boto3
        from botocore.config import Config
    except Exception as e:
        check('B2 list (boto3)', False, e); return
    key_id = open('/workspace/work-b2/key_id.txt').read().strip()
    app_key = os.environ.get('B2_APPLICATION_KEY', '')
    if not app_key:
        check('B2 list (env)', False, 'B2_APPLICATION_KEY missing'); return
    s3 = boto3.client('s3', endpoint_url='https://s3.us-west-004.backblazeb2.com', aws_access_key_id=key_id,
                      aws_secret_access_key=app_key, region_name='us-west-004',
                      config=Config(signature_version='s3v4', retries={'max_attempts': 3}))
    prefix = CFG['b2base'].split('/file/malpop-audio/')[1]
    found = {}
    for page in s3.get_paginator('list_objects_v2').paginate(Bucket='malpop-audio', Prefix=prefix):
        for o in page.get('Contents', []):
            found[o['Key']] = o['Size']
    missing, mismatch = [], []
    for c in NEW:
        k = c['b2_key']
        p = os.path.join(WORK, 'out', c['site'], c['file_id'] + '.mp3')
        want = os.path.getsize(p) if os.path.exists(p) else None
        if k not in found: missing.append(k)
        elif want is not None and found[k] != want: mismatch.append((k, found[k], want))
    check('B2 list %s · objects %d == %d · Vibe %d keys present (%d missing · %d size mismatch)' % (prefix, len(found), CFG['b2'], len(NEW), len(missing), len(mismatch)),
          len(found) == CFG['b2'] and not missing and not mismatch, (len(found), missing[:3], mismatch[:3]))


def ui_checks(app, b2, live, play, tag):
    sync_playwright = load_playwright()
    items, cats, nbase = load_vibe_sets()
    # texts of new sample + pro sets
    sset = [x for x in items if x['id'] == CFG['sample_set']][0]
    pset = [x for x in items if x['id'] == CFG['pro_set']][0]
    if SITE in ('tl', 'vi'):
        stxt = [l['t'] for l in sset['levels']]
        ptxt = [l['t'] for l in pset['levels']]
    else:
        stxt = [l['es'] for l in sset['levels']]
        ptxt = [l['es'] for l in pset['levels']]
    url = LIVE if live else None
    srv = None
    if not live:
        srv, url = start_server()
    errs = []
    facts = {}
    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])
        ctx = b.new_context(viewport={'width': 390, 'height': 844})
        ctx.add_init_script(HOOK)
        pg = ctx.new_page()
        pg.on('console', lambda x: errs.append('console: ' + x.text[:160]) if x.type == 'error' else None)
        pg.on('pageerror', lambda x: errs.append('pageerror: ' + str(x)[:160]))
        if not play:
            pg.route('https://f004.backblazeb2.com/**', lambda route: route.abort())
        pg.goto(url, wait_until='load', timeout=90000)
        pg.wait_for_timeout(600)

        # 1) Vibe tab → 100
        tab_txt0 = pg.eval_on_selector(CFG['tab_sel'], 'e=>e.textContent')
        check('%s · Vibe tab label 「%s」' % (tag, CFG['tab_needle']), CFG['tab_needle'] in tab_txt0 and '{' not in tab_txt0, tab_txt0)
        pg.click(CFG['tab_sel'])
        if SITE == 'vi':
            try:
                pg.wait_for_function('window.MalPopVI && MalPopVI.vibeData && MalPopVI.vibeData().items.length === 100', timeout=20000)
            except Exception:
                pass
        pg.wait_for_timeout(700)
        st = pg.evaluate("""() => ({tab: (document.querySelector('%s')||{}).textContent || '', seg: (document.getElementById('vibeSegSlider')||{}).textContent || '',
             title: (document.getElementById('vibeTitleEl')||{}).textContent || '', count: (document.getElementById('vibeCount')||{}).textContent || '',
             hint: (document.getElementById('vibeHint')||{}).textContent || '', pills: Array.from(document.querySelectorAll('#vibePills .pill')).map(e=>e.textContent.trim()),
             cards: document.querySelectorAll('#vibeList .vb-card').length, segActive: document.getElementById('vibeSegSlider').classList.contains('is-active'),
             panelHidden: document.getElementById('panel-vibe').hidden})""" % CFG['tab_sel'])
        facts['vibe_tab'] = st
        check('%s · Vibe tab · %s · %s · count「%s」 · 20 SAMPLE / 80 PRO' % (tag, CFG['seg_needle'], CFG['title_needle'], CFG['count_needle']),
              (not st['panelHidden']) and CFG['seg_needle'] in st['seg'] and CFG['title_needle'] in st['title'] and CFG['count_needle'] in st['count']
              and '20 SAMPLE' in st['hint'] and '80 PRO' in st['hint'] and st['cards'] == 10, st)
        check('%s · %d category pills + All%s · All · 100 · 「%s · 5」' % (tag, CFG['cats'], ' + Saved' if SITE != 'es' else '', CFG['new_cat_name']),
              len(st['pills']) == CFG['pills'] and st['pills'][0] == 'All · 100' and any(CFG['new_cat_name'] in x and '5' in x for x in st['pills'])
              and all(any(x.endswith('· 5') for x in st['pills']) for _ in [0]), (len(st['pills']), st['pills'][:3], st['pills'][-3:]))

        # 2) new category filter → 5 sets · guest lock on PRO set · SAMPLE set open
        pg.click('#vibePills .pill' + CFG['pill_sel'])
        pg.wait_for_timeout(500)
        g = pg.evaluate("""(a) => { const q = id => document.querySelector('#vibeList .vb-card[data-id="' + id + '"]');
             return { n: document.querySelectorAll('#vibeList .vb-card').length,
               sCls: q(a.s) ? q(a.s).className : null, pCls: q(a.p) ? q(a.p).className : null,
               sTxt: q(a.s) ? (q(a.s).querySelector('.vb-stage .vb-jp')||{}).textContent : null,
               pTxt: q(a.p) ? ((q(a.p).querySelector('.vb-stage .vb-jp')||{}).textContent || '') : null }; }""",
                      {'s': CFG['sample_set'], 'p': CFG['pro_set']})
        facts['guest'] = g
        check('%s · %s filter → 5 sets · SAMPLE %s open · PRO %s locked for guest' % (tag, CFG['new_cat'], CFG['sample_set'], CFG['pro_set']),
              g['n'] == 5 and g['sCls'] and 'is-locked' not in g['sCls'] and g['sTxt'] == stxt[1] and g['pCls'] and 'is-locked' in g['pCls'], g)

        # 3) Pro unlock → PRO set unlocked · slider 3 levels (default polite → casual → formal)
        pg.evaluate("() => localStorage.setItem('%s', %s)" % (CFG['pro_key'], json.dumps(CFG['pro_val'])))
        pg.reload(wait_until='load')
        pg.wait_for_timeout(700)
        pg.click(CFG['tab_sel'])
        if SITE == 'vi':
            pg.wait_for_timeout(900)
        pg.wait_for_timeout(600)
        pg.click('#vibePills .pill' + CFG['pill_sel'])
        pg.wait_for_timeout(500)
        card = '#vibeList .vb-card[data-id="%s"]' % CFG['pro_set']
        c0 = pg.eval_on_selector(card, 'e=>e.className')
        t_def = pg.eval_on_selector(card + ' .vb-stage .vb-jp', 'e=>e.textContent')
        pg.click(card + ' [data-vb-lv="0"]'); pg.wait_for_timeout(250)
        t0 = pg.eval_on_selector(card + ' .vb-stage .vb-jp', 'e=>e.textContent')
        pg.click(card + ' [data-vb-lv="2"]'); pg.wait_for_timeout(250)
        t2 = pg.eval_on_selector(card + ' .vb-stage .vb-jp', 'e=>e.textContent')
        facts['slider'] = {'cls': c0[:60], 'def': t_def, 'casual': t0, 'formal': t2}
        check('%s · Pro unlocked · %s open · slider polite→casual→formal swaps the line' % (tag, CFG['pro_set']),
              'is-locked' not in (c0 or '') and t_def == ptxt[1] and t0 == ptxt[0] and t2 == ptxt[2], (c0[:40], t_def, t0, t2))
        # back to polite for audio
        pg.click(card + ' [data-vb-lv="1"]'); pg.wait_for_timeout(250)

        # 4) audio lookup → B2 URL
        if SITE in ('tl', 'es'):
            urls = pg.evaluate("""(args) => { const M = window[args.api]; const f = M[args.fn]; const out = {};
                 for (const a of args.items) out[a.text] = f ? f(a.text) : null; return out; }""",
                               {'api': CFG['api'], 'fn': CFG['audfn'], 'items': [
                                   {'text': stxt[1]}, {'text': ptxt[1]}, {'text': ptxt[0]}, {'text': ptxt[2]}]})
            want = [CFG['b2base'] + CFG['sample_set'] + '-pol.mp3', CFG['b2base'] + CFG['pro_set'] + '-pol.mp3',
                    CFG['b2base'] + CFG['pro_set'] + '-cas.mp3', CFG['b2base'] + CFG['pro_set'] + '-for.mp3']
            facts['b2_urls'] = urls
            check('%s · sampleAudio lookup(new Vibe lines) → B2 URLs (%s-pol · %s-cas/for)' % (tag, CFG['pro_set'], CFG['pro_set']),
                  list(urls.values()) == want, urls)
        else:
            urls = pg.evaluate("""(args) => { const M = window[args.api]; const f = M[args.fn]; return f ? f(args.text) : 'nofn'; }""",
                               {'api': CFG['api'], 'fn': CFG['audfn'], 'text': ptxt[1]})
            facts['vi_audio'] = urls
            check('%s · vi audio path answers (no B2 change for vi · %s)' % (tag, str(urls)[:60]), urls is None or str(urls).startswith('audio/sample'), urls)

        # 5) real <audio> playback of a new B2 clip (1.0x + 0.8x)
        if play and SITE in ('tl', 'es'):
            def play_one(sel, label, expect_rate, fid):
                pg.click(sel)
                t0_ = time.time(); info = None
                while time.time() - t0_ < 14:
                    info = pg.evaluate("() => { const a = window.__lastAudio; if (!a) return null; return {src: a.src, rate: a.playbackRate, t: a.currentTime, paused: a.paused, dur: a.duration, err: a.error ? a.error.code : null}; }")
                    if info and info['t'] > 0.05: break
                    pg.wait_for_timeout(250)
                ok = bool(info) and info['t'] > 0.05 and (CFG['b2base'] + fid + '.mp3') in (info['src'] or '') and abs((info['rate'] or 0) - expect_rate) < 0.01
                check('%s · <audio> B2 %s (%s · %.1fx)' % (tag, label, fid, expect_rate), ok, info)
                facts.setdefault('plays', []).append({'label': label, **(info or {})})
                return ok
            play_one(card + ' .act-primary[data-speak]', 'listen', 1.0, CFG['pro_set'] + '-pol')
            pg.wait_for_timeout(300)
            play_one(card + ' .act-soft[data-speak]', 'slow', 0.8, CFG['pro_set'] + '-pol')

        # 6) 10 UI languages: no leftover {placeholders}, counts filled
        ok_l = True; det = {}
        for l in LANGS:
            pg.click('#langSwitch .lang-btn[data-lang="%s"]' % l)
            pg.wait_for_timeout(200)
            t1 = pg.eval_on_selector(CFG['tab_sel'], 'e=>e.textContent')
            t2 = pg.eval_on_selector('#vibeSegSlider', 'e=>e.textContent')
            t3 = pg.eval_on_selector('#vibeTitleEl', 'e=>e.textContent')
            det[l] = (t1.strip(), t2.strip())
            if '{' in t1 or '{' in t2 or '{' in t3 or '100' not in t2 or '100' not in t3 or not re.search(r'\d', t1):
                ok_l = False
        facts['langs'] = det
        check('%s · 10 UI languages: tab / slider / title show 100 with no {placeholders}' % tag, ok_l, det)
        pg.click('#langSwitch .lang-btn[data-lang="en"]'); pg.wait_for_timeout(200)

        # 7) overflow: home + vibe view at 390 / 360 / 320 / 1280
        over = {}
        for w in (390, 360, 320, 1280):
            pg.set_viewport_size({'width': w, 'height': 844 if w < 1280 else 900})
            pg.wait_for_timeout(250)
            o_v = pg.evaluate('document.documentElement.scrollWidth - window.innerWidth')
            over[w] = {'vibe': o_v}
        pg.set_viewport_size({'width': 390, 'height': 844}); pg.wait_for_timeout(200)
        pg.click(CFG['tab_sel']); pg.wait_for_timeout(400)   # navigate? tab same page; check home view
        facts['overflow'] = over
        check('%s · overflow 0 on Vibe view @ 390 / 360 / 320 / 1280' % tag, all(v['vibe'] <= 0 for v in over.values()), over)

        # 8) console / page errors
        check('%s · console errors 0 · page errors 0' % tag, len(errs) == 0, errs[:3])

        srcv = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        check('%s · loaded %s' % (tag, VER), srcv == VER, srcv)
        ctx.close(); b.close()
    if srv:
        srv.shutdown()
    return facts


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--play', action='store_true')
    ap.add_argument('--b2', action='store_true')
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_vibe100.txt'))
    a = ap.parse_args()
    tag = ('LIVE' if a.live else 'LOCAL') + ('+play' if a.play else '') + ' [%s]' % SITE
    app, b2 = static_checks()
    if a.b2:
        b2_checks(b2)
    facts = ui_checks(app, b2, a.live, a.play, tag)
    n = len(results); okn = sum(1 for _, ok, _ in results if ok)
    print('\n== %s · %d/%d PASS ==' % (tag, okn, n), flush=True)
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    with open(a.report, 'w', encoding='utf-8') as f:
        f.write('%s · %s · %d/%d PASS\n' % (tag, time.strftime('%Y-%m-%d %H:%M:%S'), okn, n))
        for name, ok, det in results:
            f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(det)[:400]) if det != '' else '') + '\n')
        f.write('\nfacts: ' + json.dumps(facts, ensure_ascii=False)[:4000] + '\n')
    print('report →', a.report)
    sys.exit(0 if okn == n else 1)


if __name__ == '__main__':
    main()

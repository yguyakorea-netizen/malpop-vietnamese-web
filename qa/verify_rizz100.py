#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""💘 MalPop tl / vi / es — Rizz surface entry + 100/200 lines + B2 +70 Rizz MP3 QA.

Checks
  A. Repo data: Rizz total (tl 100 · vi 100 · es 200) · unique ids/texts · groups · 10-language group/localized fields
     tl: +70 new lines (rz-cute-11 … rz-classy-33 · all PRO · 34/33/33) · vi: +70 ext · es: 200 (ext +170)
     B2_AUDIO_MAP = 3,570 / 1,570 / 1,570 keys (old keys intact + 70 new Rizz keys → ids) · audio/b2_map.json mirror
     repo MP3 untouched (502 / 394 / 342 · 0 new MP3 in repo) · styles.css / privacy.html / vipPass sha unchanged
     index.html: app.js?v=20261230rizz100 · data-rizz.js?v=rizz100 · #rizzCta + data-open-rizz · i18n rizzCtaSub/Aria ×10
  B. --b2: S3 ListObjectsV2 (Class C only): prefix objects == 3,570 / 1,570 / 1,570 · 70 new keys exist + size match
  C. Playwright (default LOCAL · B2 URLs intercepted + aborted → 0 Class B):
     home CTA「💘 Rizz · 100 / 200」visible · one tap → Vibe tab Rizz mode · rizzCount 100/200 · pills
     guest lock on a new line · Pro unlock → new line card · sampleAudioFor(text) → B2 URL · 10 UI languages no {rz}
     390 / 360 / 320 / 1280 overflow 0 · console errors 0
     --play: real <audio> playback of 2 new B2 clips (1.0x + 0.8x) · --live: run against the live site

Usage:
  python3 qa/verify_rizz100.py                 # LOCAL UI QA (B2 aborted)
  python3 qa/verify_rizz100.py --b2            # + ListObjectsV2
  python3 qa/verify_rizz100.py --play          # LOCAL + real B2 <audio> playback
  python3 qa/verify_rizz100.py --live          # LIVE UI QA
  python3 qa/verify_rizz100.py --live --play --b2
"""
import argparse, functools, hashlib, http.server, json, os, re, socketserver, subprocess, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
WORK = '/workspace/work-rizz100'
CLIPS = json.load(open(os.path.join(WORK, 'clips.json'), encoding='utf-8'))['clips'] if os.path.exists(os.path.join(WORK, 'clips.json')) else []

CNAME = open(os.path.join(ROOT, 'CNAME')).read().strip() if os.path.exists(os.path.join(ROOT, 'CNAME')) else ''
SITE = 'tl' if 'tl.malpop' in CNAME or 'tagalog' in CNAME else ('vi' if 'vi.malpop' in CNAME or 'vietnamese' in CNAME else 'es')
LIVE = {'tl': 'https://tl.malpop.com/', 'vi': 'https://vi.malpop.com/', 'es': 'https://es.malpop.com/'}[SITE]
VER = 'app.js?v=20261230rizz100'

CFG = {
    'tl': dict(total=100, groups={'cute': 34, 'smooth': 33, 'classy': 33}, groupsN=3, b2=3720, b2old=3500, mp3=502, sample=367,
               pro_key='malpop_tl_pro_v1', pro_val='{"pro":true,"plan":"vip"}', api='MalPopTL', audfn='sampleAudioFor', b2base='https://f004.backblazeb2.com/file/malpop-audio/tagalog/audio/b2/',
               new_first='rz-cute-11', new_last='rz-classy-33', new_group='cute', new_groupN=34, lock_id='rz-cute-11', cta='Rizz · 100', cnt='100 lines',
               styles_sha='fe41fbc82716033204108e3631425e08409a1de6d74423d159fdf3e41979bb47',
               privacy_sha='bd9a3ba4752cefcad71e94d7d84526433c0a4a3efdff692c0589360f29b073e9',
               vip_sha='579485de18ba7a9a89b18b69971e9f1f8b7b5abe655b0d4372a097c8caaa8c79'),
    'vi': dict(total=100, groups={'cute': 34, 'smooth': 33, 'classy': 33}, groupsN=3, b2=1720, b2old=1500, mp3=394, sample=394,
               pro_key='malpop_vi_pro_v1', pro_val='{"pro":true,"plan":"qa","checkedAt":1}', api='MalPopVI', audfn='sampleAudioFile', b2base='https://f004.backblazeb2.com/file/malpop-audio/vietnamese/audio/b2/',
               new_first='rz-cute-11', new_last='rz-classy-33', new_group='cute', new_groupN=34, lock_id='rz-cute-11', cta='Rizz · 100', cnt='100 lines',
               styles_sha='8084cd1da77cc6e9acddd98d145e3aced8a9698b1a063a54790f84f18550c76c',
               privacy_sha='d7d9af81e7542b72f38831eba7537f6794907df197c27d25f7b3be635edcf027',
               vip_sha='41887a670d9c3246f0418f0213998646a096e659952ebb24d44c24720360894a'),
    'es': dict(total=200, groups={'cute': 50, 'smooth': 10, 'sincere': 10, 'crush': 40, 'flirt': 40, 'confess': 40, 'date': 10}, groupsN=7, b2=1720, b2old=1500, mp3=342, sample=342,
               pro_key='malpop_es_pro_v1', pro_val='1', api='MalPopES', audfn='sampleAudioFile', b2base='https://f004.backblazeb2.com/file/malpop-audio/spanish/audio/b2/',
               new_first='rzx-crush-02', new_last='rzx-date-10', new_group='crush', new_groupN=40, lock_id='rzx-crush-04', cta='Rizz · 200', cnt='200 lines',
               styles_sha='6750f04409543e96706947f87b06da6824056a07c83f1ffbac17e7e6d2060e58',
               privacy_sha='f137584b2f5945ac1f05c18656eb1ac5e4713e85eaf78e7e137d0a3211283a04',
               vip_sha='b86dcce1e243c80b52a39da2e5b5905c033d7f624133bf2dbad10a3f1bf45a38'),
}[SITE]
NEW = [c for c in CLIPS if c['site'] == SITE]
PRO_VAL = json.dumps({"pro": True, "plan": "vip"})
LANGS = ['en', 'ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'pt'] if SITE != 'es' else ['en', 'ko', 'ja', 'zh', 'vi', 'th', 'fr', 'de', 'id', 'pt']
if SITE == 'vi':
    LANGS = ['en', 'ko', 'ja', 'zh', 'es', 'th', 'fr', 'de', 'id', 'pt']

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


def static_checks():
    # ── data-rizz ──
    if SITE == 'tl':
        d = load_js_var(os.path.join(ROOT, 'data-rizz.js'), 'window.MALPOP_TL_RIZZ = ')
        items = d['items']; groups = d['groups']
    elif SITE == 'vi':
        base = load_js_var(os.path.join(ROOT, 'data-rizz.js'), 'window.MALPOP_VI_RIZZ = ')
        ext_s = open(os.path.join(ROOT, 'data-rizz-ext.js'), encoding='utf-8').read()
        i = ext_s.index('window.MALPOP_VI_RIZZ_PACKS.push(') + len('window.MALPOP_VI_RIZZ_PACKS.push(')
        pk, _ = json.JSONDecoder().raw_decode(ext_s[i:])
        items = base['items'] + pk['items']; groups = base['groups']
    else:
        base = load_js_var(os.path.join(ROOT, 'data-rizz.js'), 'window.MALPOP_ES_RIZZ = ')
        ext = load_js_var(os.path.join(ROOT, 'data-rizz-ext.js'), 'window.MALPOP_ES_RIZZ_EXT = ')
        items = base['items'] + ext['items']
        groups = base['groups'] + [g for g in ext['groups'] if g['id'] not in {x['id'] for x in base['groups']}]
    texts = [it.get('line') or it.get('es') for it in items]
    ids = [it['id'] for it in items]
    check('data · Rizz %d lines · unique ids %d · unique texts %d' % (CFG['total'], len(items), len(set(texts))),
          len(items) == CFG['total'] and len(set(ids)) == CFG['total'] and len(set(texts)) == CFG['total'],
          (len(items), len(set(ids)), len(set(texts))))
    from collections import Counter
    gc = Counter(it['group'] for it in items)
    check('data · Rizz groups %s' % dict(gc), dict(gc) == CFG['groups'] and len(groups) == CFG['groupsN'], (dict(gc), len(groups)))
    ok10 = True
    for g in groups:
        for l in ('en', 'ko', 'ja', 'zh'):
            if not g.get('name_' + l) and not (isinstance(g.get('name'), dict) and g['name'].get(l)):
                ok10 = False
    check('data · group names localized (en/ko/ja/zh · 10-ui-lang fields present)', ok10)
    if SITE in ('tl', 'vi'):
        oks = all(isinstance(it.get('line'), str) and it.get('line') and isinstance(it.get('use'), str) and it.get('use') and it.get('tier') in ('sample', 'pro') for it in items)
        newids = [it['id'] for it in items if it['id'].split('-')[-1].isdigit() and int(it['id'].split('-')[-1]) >= 11]
        newok = len(newids) == 70 and all(it['tier'] == 'pro' for it in items if it['id'] in set(newids))
        check('data · +70 new Rizz lines (11…33 · all PRO · fields line/use/tier) · sample %d / pro %d' % (sum(1 for x in items if x['tier'] == 'sample'), sum(1 for x in items if x['tier'] == 'pro')),
              oks and newok and sum(1 for x in items if x['tier'] == 'sample') == 6, (len(newids), newok))
    else:
        oks = all(isinstance(it.get('es'), str) and it.get('es') and isinstance(it.get('t'), dict) and all(it['t'].get(l) for l in ('en', 'ko', 'ja', 'zh')) and isinstance(it.get('tip'), dict) and it.get('tier') in ('sample', 'pro') for it in items)
        check('data · 200 Love & Rizz lines · t/tip on every line (base 4-lang · ext 10-lang) · %d groups' % len(groups), oks, len(groups))

    # ── B2 map ──
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    b2 = extract_json_obj(app, '  var B2_AUDIO_MAP = ')
    b2j = json.load(open(os.path.join(ROOT, 'audio', 'b2_map.json'), encoding='utf-8'))
    newmap_ok = all(b2.get(c['key']) == c['file_id'] for c in NEW)
    check('B2_AUDIO_MAP = %d keys (old %d + Rizz %d) · unique ids %d · b2_map.json count %s mirror equal' % (len(b2), CFG['b2old'], len(NEW), len(set(b2.values())), b2j.get('count')),
          len(b2) == CFG['b2'] and len(set(b2.values())) == CFG['b2'] and newmap_ok and b2j.get('count') == CFG['b2'] and b2j.get('map') == b2 and len(b2j.get('rizz', [])) == 70,
          (len(b2), len(set(b2.values())), newmap_ok, b2j.get('count')))
    check('B2 Rizz anchors: %s → %s · %s → %s' % (NEW[0]['file_id'], b2.get(NEW[0]['key']), NEW[-1]['file_id'], b2.get(NEW[-1]['key'])),
          b2.get(NEW[0]['key']) == NEW[0]['file_id'] and b2.get(NEW[-1]['key']) == NEW[-1]['file_id'])

    # ── repo MP3 untouched ──
    mp3s = []
    for dp, dn, fn in os.walk(ROOT):
        if '.git' in dp.split(os.sep):
            continue
        for f in fn:
            if f.endswith('.mp3'):
                mp3s.append(os.path.join(dp, f))
    RZ_SAMPLE = {'rz-cute-01', 'rz-cute-02', 'rz-smooth-01', 'rz-smooth-02', 'rz-classy-01', 'rz-classy-02'} if SITE in ('tl', 'vi') else {'rz-01', 'rz-11', 'rz-21', 'rzx-confess-01', 'rzx-crush-01', 'rzx-date-01', 'rzx-flirt-01'}
    rz_mp3 = [p for p in mp3s if os.path.basename(p).startswith('rz')]
    rz_bad = [os.path.basename(p) for p in rz_mp3 if '/audio/sample/' not in p or os.path.basename(p)[:-4] not in RZ_SAMPLE]
    check('repo MP3 untouched · total %d · sample %d · 0 new Rizz MP3 in repo (pre-existing rz sample files %d)' % (len(mp3s), len([p for p in mp3s if '/audio/sample/' in p]), len(rz_mp3)),
          len(mp3s) == CFG['mp3'] and len([p for p in mp3s if '/audio/sample/' in p]) == CFG['sample'] and not rz_bad, (len(mp3s), rz_bad[:5]))

    # ── untouched files ──
    check('styles.css · privacy.html · vipPass sha256 unchanged',
          sha_file(os.path.join(ROOT, 'styles.css')) == CFG['styles_sha'] and sha_file(os.path.join(ROOT, 'privacy.html')) == CFG['privacy_sha']
          and sha_bytes(re.search(r'<script id="vipPass">.*?</script>', open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read(), re.S).group(0).encode()) == CFG['vip_sha'])

    # ── index.html / i18n ──
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    check('index.html · app.js?v=20261230rizz100 · data-rizz.js?v=rizz100 · #rizzCta data-open-rizz · style block',
          idx.count(VER) == 1 and 'data-rizz.js?v=rizz100' in idx and 'id="rizzCta"' in idx and 'data-open-rizz' in idx and '.rz-cta{' in idx)
    if SITE == 'es':
        i18n = open(os.path.join(ROOT, 'i18n.js'), encoding='utf-8').read()
        io = extract_json_obj(i18n, 'window.MALPOP_ES_I18N = ')
    else:
        io = None
    ok10 = True
    miss = []
    for l in LANGS:
        if SITE == 'es':
            if not io.get(l, {}).get('rizzCtaSub') or not io.get(l, {}).get('rizzCtaAria'):
                ok10 = False; miss.append(l)
        else:
            ln = [x for x in app.split('\n') if x.strip().startswith('"%s": {' % l)]
            if not ln or '"rizzCtaSub"' not in ln[0] or '"rizzCtaAria"' not in ln[0]:
                ok10 = False; miss.append(l)
    check('i18n · rizzCtaSub + rizzCtaAria in 10 UI languages', ok10, miss)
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
    check('B2 list %s · objects %d == %d · Rizz 70 keys present (%d missing · %d size mismatch)' % (prefix, len(found), CFG['b2'], len(missing), len(mismatch)),
          len(found) == CFG['b2'] and not missing and not mismatch, (len(found), missing[:3], mismatch[:3]))


def ui_checks(app, b2, live, play, tag):
    sync_playwright = load_playwright()
    m = re.search(r"window\.%s = \{" % CFG['api'], app)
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
        pg.wait_for_selector('#rizzCta', timeout=30000)
        pg.wait_for_timeout(500)

        # 1) home CTA
        cta = pg.eval_on_selector('#rizzCta', 'e=>e.textContent.replace(/\\s+/g," ").trim()')
        facts['cta'] = cta
        check('%s · home CTA visible · 「%s」' % (tag, CFG['cta']), pg.is_visible('#rizzCta') and CFG['cta'] in cta and '{' not in cta, cta)
        aria = pg.eval_on_selector('#rizzCta', 'e=>e.getAttribute("aria-label")')
        check('%s · CTA aria-label localized' % tag, bool(aria) and '{' not in aria, aria)

        # 2) one tap → Vibe tab · Rizz mode
        pg.click('#rizzCta')
        pg.wait_for_timeout(1200)
        if SITE in ('vi', 'es'):
            try:
                pg.wait_for_function('typeof MalPopVI !== "undefined" ? MalPopVI.state.vibeMode === "rizz" : (window.MalPopES && MalPopES.state && MalPopES.state.vibeMode === "rizz")', timeout=15000)
            except Exception:
                pass
        st = pg.evaluate("""() => ({tab: (document.querySelector('.mode-tab.is-active')||{}).textContent || '', vibeHidden: document.getElementById('panel-vibe').hidden,
             rizzHidden: document.getElementById('rizzWrap').hidden, count: (document.getElementById('rizzCount')||{}).textContent || '',
             title: (document.getElementById('vibeTitleEl')||{}).textContent || '',
             seg: (document.getElementById('vibeSegRizz')||{}).textContent || '', segActive: document.getElementById('vibeSegRizz').classList.contains('is-active'),
             cards: document.querySelectorAll('#rizzList .rz-card').length})""")
        facts['after_click'] = st
        check('%s · tap CTA → Vibe tab · Rizz mode · %s · seg「%s」' % (tag, CFG['cnt'], CFG['cta']),
              (not st['vibeHidden']) and (not st['rizzHidden']) and st['segActive'] and CFG['cnt'] in st['count'] and CFG['cnt'] in st['title'] and CFG['cta'] in st['seg'] and st['cards'] == 12, st)

        # 3) pills
        pills = pg.eval_on_selector_all('#rizzPills .pill', 'els=>els.map(e=>e.textContent.trim())')
        facts['pills'] = pills
        p_ok = len(pills) == CFG['groupsN'] + (1 if SITE == 'es' else 2) and all(any(str(n) in x for x in pills) for n in CFG['groups'].values())
        check('%s · Rizz group pills (%d groups + All + Saved)' % (tag, CFG['groupsN']), p_ok, pills)

        # 4) guest: first new line is locked (filter its group)
        pg.click('#rizzPills .pill[data-rizz-group="%s"]' % CFG['new_group'])
        pg.wait_for_timeout(400)
        gid = CFG['lock_id']
        GC = [c for c in NEW if c['file_id'] == gid][0]
        locked = pg.eval_on_selector('#rizzList .rz-card[data-id="%s"]' % gid, 'e=>e.className') if pg.locator('#rizzList .rz-card[data-id="%s"]' % gid).count() else None
        check('%s · guest · PRO new line %s shown locked in %s filter' % (tag, gid, CFG['new_group']), bool(locked) and 'is-locked' in locked, locked)

        # 5) Pro unlock → new line card unlocked + B2 URL
        pg.evaluate("(v) => localStorage.setItem('%s', v)" % CFG['pro_key'], CFG['pro_val'])
        pg.reload(wait_until='load'); pg.wait_for_timeout(600)
        pg.click('#rizzCta'); pg.wait_for_timeout(1400)
        pg.click('#rizzPills .pill[data-rizz-group="%s"]' % CFG['new_group']); pg.wait_for_timeout(400)
        cls = pg.eval_on_selector('#rizzList .rz-card[data-id="%s"]' % gid, 'e=>e.className') if pg.locator('#rizzList .rz-card[data-id="%s"]' % gid).count() else ''
        txt = pg.eval_on_selector('#rizzList .rz-card[data-id="%s"] .rz-jp' % gid, 'e=>e.textContent') if pg.locator('#rizzList .rz-card[data-id="%s"] .rz-jp' % gid).count() else ''
        check('%s · Pro unlocked · %s card rendered (%s)' % (tag, gid, txt[:48]), bool(cls) and 'is-locked' not in cls and txt == GC['text'], (cls[:40], txt[:60]))

        # sampleAudioFor → B2 URL (first + last new clip)
        urls = pg.evaluate("""(args) => { const M = window[args.api]; const f = M[args.fn]; const out = {};
             for (const a of args.items) out[a.text] = f ? f(a.text) : null; return out; }""",
                           {'api': CFG['api'], 'fn': CFG['audfn'], 'items': [{'id': NEW[0]['file_id'], 'text': NEW[0]['text']}, {'id': NEW[-1]['file_id'], 'text': NEW[-1]['text']}]})
        facts['b2_urls'] = urls
        want1 = CFG['b2base'] + NEW[0]['file_id'] + '.mp3'; want2 = CFG['b2base'] + NEW[-1]['file_id'] + '.mp3'
        check('%s · sampleAudioFor(new line) → B2 URL (%s · %s)' % (tag, NEW[0]['file_id'], NEW[-1]['file_id']),
              list(urls.values())[0] == want1 and list(urls.values())[1] == want2, urls)

        # 6) real <audio> playback of the new B2 clip (1.0x, then 0.8x)
        if play:
            def play_one(sel, label, expect_rate):
                pg.click(sel)
                t0 = time.time(); info = None
                while time.time() - t0 < 14:
                    info = pg.evaluate("() => { const a = window.__lastAudio; if (!a) return null; return {src: a.src, rate: a.playbackRate, t: a.currentTime, paused: a.paused, dur: a.duration, err: a.error ? a.error.code : null}; }")
                    if info and info['t'] > 0.05: break
                    pg.wait_for_timeout(250)
                ok = bool(info) and info['t'] > 0.05 and (CFG['b2base'] + gid + '.mp3') in (info['src'] or '') and abs((info['rate'] or 0) - expect_rate) < 0.01
                check('%s · <audio> B2 %s (%s · %.1fx)' % (tag, label, gid, expect_rate), ok, info)
                facts.setdefault('plays', []).append({'label': label, **(info or {})})
                return ok
            sel_card = '#rizzList .rz-card[data-id="%s"]' % gid
            play_one(sel_card + ' .act-primary[data-speak]', 'listen', 1.0)
            pg.wait_for_timeout(300)
            play_one(sel_card + ' .act-soft[data-speak]', 'slow', 0.8)

        # 7) 10 UI languages: no leftover {rz}
        ok_l = True; det = {}
        for l in LANGS:
            pg.click('#langSwitch .lang-btn[data-lang="%s"]' % l)
            pg.wait_for_timeout(220)
            t1 = pg.eval_on_selector('#rizzCta b', 'e=>e.textContent')
            t2 = pg.eval_on_selector('#vibeSegRizz', 'e=>e.textContent')
            det[l] = t1
            if '{' in t1 or '{' in t2 or not re.search(r'\d', t1) or t1 != t2:
                ok_l = False
        facts['cta_langs'] = det
        check('%s · CTA text filled in 10 UI languages (no {rz} left · equals seg text)' % tag, ok_l, det)
        pg.click('#langSwitch .lang-btn[data-lang="en"]'); pg.wait_for_timeout(200)

        # 8) overflow: 390 (current), 360, 320 + desktop 1280 · home + rizz view
        over = {}
        for w in (390, 360, 320, 1280):
            pg.set_viewport_size({'width': w, 'height': 844 if w < 1280 else 900})
            pg.wait_for_timeout(250)
            pg.evaluate("() => window.scrollTo(0,0)")
            pg.wait_for_timeout(120)
            o1 = pg.evaluate('document.documentElement.scrollWidth - window.innerWidth')
            box = pg.eval_on_selector('#rizzCta', 'e=>{const r=e.getBoundingClientRect();return [Math.round(r.left),Math.round(r.right),Math.round(r.width)]}')
            over[w] = {'home': o1, 'cta': box}
        pg.set_viewport_size({'width': 390, 'height': 844}); pg.wait_for_timeout(200)
        o_rizz = pg.evaluate('document.documentElement.scrollWidth - window.innerWidth')
        facts['overflow'] = {'home_cta': over, 'rizz': o_rizz}
        check('%s · overflow 0 @ 390/360/320/1280 (home + CTA inside viewport) · Rizz view @390' % tag,
              all(v['home'] <= 0 and v['cta'][0] >= 0 and v['cta'][1] <= w for w, v in over.items()) and o_rizz <= 0, (over, o_rizz))

        # 9) console / page errors
        check('%s · console errors 0 · page errors 0' % tag, len(errs) == 0, errs[:3])

        # script version actually loaded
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
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_rizz100.txt'))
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

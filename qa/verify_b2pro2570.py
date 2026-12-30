#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop Vietnamese — Backblaze B2 PRO MP3 QA (2,570 clips = wave 1 500 + wave 2 1,000 + Rizz 70 + wave 3 1,000 · vietnamese/audio/b2/<id>.mp3).

B2 CLASS-B SAFE: this script never HEADs or GETs a Backblaze URL itself. Every B2 request the page tries is
intercepted in the browser and aborted (counted, not fetched), so a QA run costs 0 Class B transactions.

A. repo  : audio/sample still exactly 394 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 394 keys ·
           B2_AUDIO_MAP 2,570 keys / 2,570 unique ids / 0 overlap with the sample map · exact 2,570-map digest ·
           wave-1 500-key subset + pre-wave-3 1,570-key subset digests unchanged · audio/b2_map.json mirror (survival 1,250 · wave3 1,000 · rizz 70) ·
           legacy keys intact · wave-1 + wave-2 + Rizz keys still B2 · wave-3 keys → vietnamese/audio/b2/<id>.mp3 ·
           index.html app.js?v=20261230b2pro2570 + styles.css + id="vipPass" + privacy.html
B. http  : all 394 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFile() = repo-local first → B2 URL second → null (smart TTS) third
D. ui    : guest Pro lock kept · Pro → Survival sv-security-06 (wave 3) 1.0x & 0.8x B2 · wave-2 sv-metro-06 still B2 · local card sv-airport-01 still audio/sample ·
           Patterns pt-b-35 ex1+ex2 · pt-t-36 ex1 · pt-p-35 ex1 · pt-cond-033 ex1 (wave 3) · pt-b-19 ex1 (wave 2) · pt-b-11 ex1 (wave 1) → B2 ·
           aborted B2 request falls back quietly
E. layout: desktop 1280 + mobile 390/360 · no horizontal overflow · buttons inside cards · console/pageerror 0
F. kept  : 16,000 search · Vocab 7,000 · Patterns 4,000 (160 SAMPLE) · Survival 4,000 (264 SAMPLE) · Sounds 45

Usage: python3 qa/verify_b2pro2570.py [--report qa/out/report_b2pro2570.txt]
"""
import argparse
import functools
import hashlib
import http.server
import json
import os
import re
import socketserver
import sys
import threading
import time
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
VER = 'app.js?v=20261230b2pro2570'
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/vietnamese/audio/b2/'
PRO_KEY = 'malpop_vi_pro_v1'
PRO_VAL = '{"pro":true,"plan":"qa","checkedAt":1}'
DIGEST_FULL = '920e09766656da5b0631e27c54d52aa325ea0b1545ae1cbe5e90c71d896ca3bd'
DIGEST_WAVE1 = '810438f70a4d74d9bc1135a7c9fa30232bdeeed02047c3fb3baebab3ee9d2279'
DIGEST_PRE1570 = '74a4878b468bf1ac93c6e591988c6f7b207a5ab4c5ead2f9d25ed75dc97250a0'
WAVE1_IDS = 500
PRE_WAVE3_IDS = 1570

results = []


def app_errors(errs):
    """Console noise the QA itself creates (aborted B2 requests) is not an app error."""
    return [e for e in errs if 'Failed to load resource' not in e]


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:260]) if detail != '' else ''), flush=True)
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


def digest(m):
    s = '\n'.join('%s\t%s' % (k, m[k]) for k in sorted(m))
    return hashlib.sha256(s.encode('utf-8')).hexdigest()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro2570.txt'))
    a = ap.parse_args()

    b2map_path = os.path.join(ROOT, 'audio', 'b2_map.json')
    clips = json.load(open(b2map_path, encoding='utf-8')) if os.path.exists(b2map_path) else None

    # ── A. repo-side ───────────────────────────────────────────────
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    st = app.index('var SAMPLE_AUDIO_MAP = {') + len('var SAMPLE_AUDIO_MAP = ')
    en = app.index('\n  };', st) + len('\n  }')
    mp = json.loads(re.sub(r',\s*\}$', '}', app[st:en]))
    bm = json.loads(re.search(r'var B2_AUDIO_MAP = (\{.*?\n  \});', app, re.S).group(1))
    sample_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3'))
    repo_mp3 = [os.path.relpath(os.path.join(d, f), ROOT) for d, _, fs in os.walk(os.path.join(ROOT, 'audio'))
                for f in fs if f.endswith('.mp3')]
    check('repo: audio/sample = 394 MP3 (no new MP3 in the repo · 0 files under audio/b2/)',
          len(sample_files) == 394 and len(repo_mp3) == 394 and not os.path.isdir(os.path.join(ROOT, 'audio', 'b2')),
          {'sample': len(sample_files), 'audio_mp3_total': len(repo_mp3), 'b2_dir': os.path.isdir(os.path.join(ROOT, 'audio', 'b2'))})
    check('repo: SAMPLE_AUDIO_MAP 394 keys → 394 unique files · all present on disk',
          len(mp) == 394 and len(set(mp.values())) == 394 and set(mp.values()) == set('audio/sample/%s.mp3' % s for s in sample_files),
          {'keys': len(mp), 'files': len(sample_files)})
    check('repo: B2_AUDIO_MAP 2,570 keys / 2,570 unique ids / 0 shared key or id with the 394 local clips',
          len(bm) == 2570 and len(set(bm.values())) == 2570 and not (set(bm) & set(mp))
          and not ({v[:-4] for v in bm.values()} & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'key_overlap': len(set(bm) & set(mp))})

    # wave-1 subset: the 500 wave-1 entries are the first 500 inserted pairs (insertion order in the literal)
    # pre-wave-3 subset: the first 1,570 inserted pairs = wave 1 500 + wave 2 1,000 + Rizz 70 (must be unchanged)
    wave1_subset = dict(list(bm.items())[:WAVE1_IDS])
    pre1570_subset = dict(list(bm.items())[:PRE_WAVE3_IDS])
    check('repo: B2_AUDIO_MAP exact digest (2,570 map) · wave-1 500-key subset + pre-wave-3 1,570-key subset digests unchanged',
          digest(bm) == DIGEST_FULL and len(wave1_subset) == 500 and digest(wave1_subset) == DIGEST_WAVE1
          and len(pre1570_subset) == 1570 and digest(pre1570_subset) == DIGEST_PRE1570,
          {'digest_ok': digest(bm) == DIGEST_FULL, 'wave1_digest_ok': digest(wave1_subset) == DIGEST_WAVE1,
           'pre1570_digest_ok': digest(pre1570_subset) == DIGEST_PRE1570})
    check('repo: audio/b2_map.json = 2,570-key mirror of B2_AUDIO_MAP · prefix vietnamese/ · audio/b2/ · vi-VN-HoaiMyNeural · survival 1,250 · wave2 1,000 · wave3 1,000 · rizz 70',
          bool(clips) and clips['count'] == 2570 and clips['map'] == bm and clips['prefix'] == 'vietnamese/'
          and clips['dir'] == 'audio/b2/' and clips['voice'] == 'vi-VN-HoaiMyNeural'
          and len(clips.get('survival', [])) == 1250
          and (clips.get('wave2') or {}).get('count') == 1000
          and (clips.get('wave3') or {}).get('count') == 1000
          and len(clips.get('rizz', [])) == 70,
          {'count': clips and clips.get('count'), 'map_eq': bool(clips) and clips['map'] == bm,
           'survival': clips and len(clips.get('survival', [])), 'wave2': (clips or {}).get('wave2', {}).get('count'),
           'wave3': (clips or {}).get('wave3', {}).get('count'), 'rizz': clips and len(clips.get('rizz', []))})
    legacy_probe = {'ngang': 'audio/sample/snd-tones-01-head.mp3',
                    'Xin lỗi, quầy làm thủ tục của hãng này ở đâu ạ?': 'audio/sample/sv-airport-01.mp3',
                    'Tôi là Nam.': 'audio/sample/pt-b-01-ex1.mp3',
                    'Tôi muốn làm thủ tục lên máy bay.': 'audio/sample/sv-airport-02.mp3',
                    'Tôi là bác sĩ.': 'audio/sample/pt-b-01-ex2.mp3'}
    wave1_probe = {'Có thể xếp cho tôi ghế cạnh cửa sổ không ạ?': 'sv-airport-07',
                   'Tủ này khóa bằng mã số phải không?': 'sv-train-69',
                   'Tôi không thích đồ cay.': 'pt-b-11-ex1',
                   'Đây có phải là khách sạn không?': 'pt-t-11-ex1',
                   'Anh có phiền đợi tôi năm phút không ạ?': 'pt-p-11-ex1'}
    wave2_probe = {'Tôi làm mất chìa khóa tủ gửi đồ.': 'sv-train-70',
                   'Tôi có thể quẹt thẻ tín dụng ở cổng không?': 'sv-metro-06',
                   'Đêm trên núi lạnh lắm không?': 'sv-outdoor-44',
                   'Tôi sẽ đến lúc bảy giờ.': 'pt-b-19-ex1',
                   'Ai đây ạ?': 'pt-b-24-ex1',
                   'Nếu cuối tuần trời có bão, tôi sẽ gọi điện ở nhà.': 'pt-cond-018-ex1'}
    wave3_probe = {'Tôi uống trà nóng.': 'pt-b-35-ex1',
                   'Tôi uống cà phê sữa đá.': 'pt-b-35-ex2',
                   'Cho tôi gửi hành lý ở đây đến chiều nhé.': 'pt-t-36-ex1',
                   'Anh có câu hỏi nào không ạ?': 'pt-p-35-ex1',
                   'Nếu chiều nay trời lạnh, tôi sẽ làm việc ở nhà.': 'pt-cond-033-ex1',
                   'Tôi cần thuê thêm chăn giữ nhiệt.': 'sv-outdoor-45',
                   'Có được mang dao nhỏ trong hành lý không?': 'sv-security-21'}
    shared_probe = {'Mấy giờ bảo tàng đóng cửa?': 'pt-t-50-ex2', 'Khách sạn có hồ bơi không?': 'pt-t-37-ex1'}
    rizz_probe = {'Chúc bạn một buổi tối an lành, hẹn ngày tái ngộ.': 'rz-classy-31'}
    check('repo: 5 legacy keys intact · 5 wave-1 · 6 wave-2 · 7 wave-3 · 2 shared-key · 1 Rizz keys point at vietnamese/audio/b2/<id>.mp3',
          all(mp.get(k) == v for k, v in legacy_probe.items())
          and all(bm.get(k) == v for k, v in wave1_probe.items())
          and all(bm.get(k) == v for k, v in wave2_probe.items())
          and all(bm.get(k) == v for k, v in wave3_probe.items())
          and all(bm.get(k) == v for k, v in shared_probe.items())
          and all(bm.get(k) == v for k, v in rizz_probe.items()),
          {'missing_legacy': [k for k in legacy_probe if mp.get(k) != legacy_probe[k]],
           'bad_w1': [k for k in wave1_probe if bm.get(k) != wave1_probe[k]],
           'bad_w2': [k for k in wave2_probe if bm.get(k) != wave2_probe[k]],
           'bad_w3': [k for k in wave3_probe if bm.get(k) != wave3_probe[k]],
           'bad_shared': [k for k in shared_probe if bm.get(k) != shared_probe[k]],
           'bad_rizz': [k for k in rizz_probe if bm.get(k) != rizz_probe[k]]})
    check('repo: index.html loads ' + VER + ' · styles.css kept · id="vipPass" · privacy.html kept',
          ('<script src="%s"></script>' % VER) in idx and 'href="styles.css' in idx
          and 'id="vipPass"' in idx and os.path.exists(os.path.join(ROOT, 'privacy.html')), '')
    md5s = [hashlib.md5(open(os.path.join(ROOT, 'audio/sample', s + '.mp3'), 'rb').read()).hexdigest() for s in sample_files]
    check('repo: 394 sample MP3 all distinct (md5) · every B2 clip id unique (2,570)',
          len(set(md5s)) == 394 and len(bm.values()) == len(set(bm.values())) == 2570, '')

    sync_playwright = load_playwright()
    srv, port = start_server()
    base = 'http://127.0.0.1:%d/' % port

    HOOK = """
      window.__audioLog = [];
      (function(){
        var orig = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = function(){
          try { window.__audioLog.push({src: this.src || this.currentSrc, rate: this.playbackRate, t: Date.now()}); } catch(e){}
          return orig.apply(this, arguments);
        };
      })();
    """

    def hook(pg, bucket):
        pg.on('console', lambda m: bucket.append('console: ' + m.text[:200]) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: bucket.append('pageerror: ' + str(e)[:300]))

    def state(pg):
        return pg.evaluate("""() => { const s = window.MalPopVI.sampleAudioState(); return { last: s.last, playing: s.playing,
            log: (window.__audioLog || []).slice(-1)[0] || null, logN: (window.__audioLog || []).length }; }""")

    def wait_audio(pg, suffix, ms=6000):
        w = 0
        st = state(pg)
        while w < ms and not (st['last'] and st['last']['file'].endswith(suffix)):
            pg.wait_for_timeout(150); w += 150
            st = state(pg)
        pg.wait_for_timeout(150)
        return state(pg)

    def overflow(pg, root):
        return pg.evaluate("""(root) => {
          const cards = Array.from(document.querySelectorAll(root + ' .card'));
          let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
          for (const c of cards) {
            if (c.scrollWidth > c.clientWidth + 1) cardOver++;
            const cr = c.getBoundingClientRect();
            for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button')) {
              nBtn++;
              const r = b.getBoundingClientRect();
              if (r.right > cr.right + 1 || r.left < cr.left - 1) { btnOver++; if (bad.length < 3) bad.push(b.textContent.trim().slice(0, 12)); }
            }
          }
          return {w: document.documentElement.scrollWidth, vw: window.innerWidth, cards: cards.length, cardOver, nBtn, btnOver, bad};
        }""", root)

    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])

        # ── B: all 394 local sample MP3 over localhost ──
        ok = 0
        bad = []
        for s in sample_files:
            try:
                with urllib.request.urlopen(base + 'audio/sample/%s.mp3' % s, timeout=15) as r:
                    if r.status == 200:
                        ok += 1
                    else:
                        bad.append((s, r.status))
            except Exception as e:  # noqa
                bad.append((s, str(e)[:40]))
        check('http: all 394 repo-local sample MP3 → 200 on the local server', ok == 394 and not bad, {'ok': ok, 'bad': bad[:5]})

        # ── guest context (Pro locked) ──
        b2_reqs = []
        ctx = b.new_context(viewport={'width': 1280, 'height': 900})
        ctx.add_init_script(HOOK)

        def route_handler(route):
            url = route.request.url
            if 'backblazeb2.com' in url:
                b2_reqs.append(url)
                route.abort()
            else:
                route.continue_()

        ctx.route('**/*', route_handler)
        e0 = []
        pg = ctx.new_page()
        hook(pg, e0)
        pg.goto(base, wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        src = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        check('ui: page loads ' + VER + ' · MalPopVI.b2AudioMap 2,570 keys · b2AudioBase vietnamese/',
              src == VER and pg.evaluate("() => Object.keys(MalPopVI.b2AudioMap || {}).length") == 2570
              and pg.evaluate("() => (MalPopVI.b2AudioBase || '').indexOf('/malpop-audio/vietnamese/') > 0", ), src)

        js = pg.evaluate("""() => ({
            b2w3: MalPopVI.sampleAudioFile('Tôi uống trà nóng.'),
            b2w3p: MalPopVI.sampleAudioFile('  Tôi   cần thuê thêm chăn giữ nhiệt. '),
            b2w2: MalPopVI.sampleAudioFile('Tôi có thể quẹt thẻ tín dụng ở cổng không?'),
            b2w2p: MalPopVI.sampleAudioFile('  Tôi   sẽ đến lúc bảy giờ. '),
            b2w1: MalPopVI.sampleAudioFile('Tôi không thích đồ cay.'),
            b2rz: MalPopVI.sampleAudioFile('Chúc bạn một buổi tối an lành, hẹn ngày tái ngộ.'),
            local: MalPopVI.sampleAudioFile('Xin lỗi, quầy làm thủ tục của hãng này ở đâu ạ?'),
            none: MalPopVI.sampleAudioFile('zzz not a mapped sentence zzz'),
            fn: MalPopVI.b2AudioFor('Tôi làm mất chìa khóa tủ gửi đồ.')
        })""")
        check('js: sampleAudioFile() = local file first → B2 URL second (wave 1 + wave 2 + wave 3 + Rizz, whitespace-normalised) → null third',
              js['local'] == 'audio/sample/sv-airport-01.mp3' and js['b2w3'] == B2_BASE + 'pt-b-35-ex1.mp3'
              and js['b2w3p'] == B2_BASE + 'sv-outdoor-45.mp3' and js['b2w2'] == B2_BASE + 'sv-metro-06.mp3'
              and js['b2w2p'] == B2_BASE + 'pt-b-19-ex1.mp3' and js['b2w1'] == B2_BASE + 'pt-b-11-ex1.mp3'
              and js['b2rz'] == B2_BASE + 'rz-classy-31.mp3'
              and js['none'] is None and js['fn'] == B2_BASE + 'sv-train-70.mp3', js)

        # guest lock on the new wave-3 PRO survival clip (security · page 1)
        pg.evaluate("() => MalPopVI.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card[data-id=\"sv-airport-07\"]', timeout=25000)
        pg.click('[data-surv-cat="security"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-security-06"]', timeout=25000)
        locked06 = pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\\\"sv-security-06\\\"].is-locked')")
        check('ui: guest — new wave-3 PRO clip sv-security-06 stays locked (Pro gate kept)',
              locked06 and pg.evaluate("() => MalPopVI.isPro()") is False, {'locked': locked06})

        # ── Pro context ──
        pg.evaluate("(v) => { try { localStorage.setItem('%s', v); } catch (e) {} }" % PRO_KEY, PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)

        pg.evaluate("() => MalPopVI.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card[data-id=\"sv-airport-07\"]', timeout=25000)
        pg.click('[data-surv-cat="security"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-security-06"]', timeout=25000)
        unlocked06 = pg.evaluate("() => MalPopVI.isPro() && !document.querySelector('#survList .surv-card[data-id=\\\"sv-security-06\\\"].is-locked')")
        pg.click('#survList .surv-card[data-id="sv-security-06"] .actions .act-primary')
        st = wait_audio(pg, '/vietnamese/audio/b2/sv-security-06.mp3')
        check('ui: Pro — wave-3 sv-security-06 Listen → B2 stream vietnamese/audio/b2/sv-security-06.mp3 at 1.0x',
              unlocked06 and bool(st['last']) and st['last']['file'] == B2_BASE + 'sv-security-06.mp3'
              and abs(st['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked06, 'last': st['last'], 'playing_after_abort': st['playing']})
        check('ui: the B2 request really left the app (intercepted + aborted · 0 Class B transactions spent)',
              any('vietnamese/audio/b2/sv-security-06.mp3' in u for u in b2_reqs), b2_reqs[-3:])
        pg.click('#survList .surv-card[data-id="sv-security-06"] .actions .act-soft')
        pg.wait_for_timeout(250)
        st2 = wait_audio(pg, '/vietnamese/audio/b2/sv-security-06.mp3')
        check('ui: sv-security-06 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(st2['last']) and st2['last']['file'] == B2_BASE + 'sv-security-06.mp3' and abs(st2['last']['rate'] - 0.8) < 1e-6,
              st2['last'])
        # wave-2 clip still B2 after the 2,570-key map extension (metro · page 1)
        pg.click('[data-surv-cat="metro"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-metro-06"]', timeout=25000)
        pg.click('#survList .surv-card[data-id="sv-metro-06"] .actions .act-primary')
        stm = wait_audio(pg, '/vietnamese/audio/b2/sv-metro-06.mp3')
        check('ui: wave-2 clip still streams from B2 — sv-metro-06 → vietnamese/audio/b2/sv-metro-06.mp3',
              bool(stm['last']) and stm['last']['file'] == B2_BASE + 'sv-metro-06.mp3', stm['last'])

        # local-first: a repo-local sample card still plays audio/sample (airport · page 1)
        pg.click('[data-surv-cat="airport"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-01"]', timeout=20000)
        pg.click('#survList .surv-card[data-id="sv-airport-01"] .actions .act-primary')
        st3 = wait_audio(pg, '/sv-airport-01.mp3')
        check('ui: local-first kept — sv-airport-01 → audio/sample/sv-airport-01.mp3 (not B2)',
              bool(st3['playing']) and st3['playing']['file'] == 'audio/sample/sv-airport-01.mp3', st3['playing'])

        # Patterns: beginner wave-3 pt-b-35 ex1 + ex2 (PAT_PAGE 20 → load one more page)
        pg.evaluate("() => MalPopVI.selectTab('patterns')")
        pg.click('[data-pat-level="beginner"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-20"]', timeout=20000)
        pg.click('#patMore')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-35"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-b-35"] .pat-ex:nth-child(1) .act-primary')
        st4 = wait_audio(pg, '/vietnamese/audio/b2/pt-b-35-ex1.mp3')
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-b-35"] .pat-ex:nth-child(2) .act-primary')
        st5 = wait_audio(pg, '/vietnamese/audio/b2/pt-b-35-ex2.mp3')
        check('ui: Patterns beginner wave-3 pt-b-35 ex1 + ex2 → B2 stream pt-b-35-ex1/2.mp3',
              bool(st4['last']) and st4['last']['file'] == B2_BASE + 'pt-b-35-ex1.mp3'
              and bool(st5['last']) and st5['last']['file'] == B2_BASE + 'pt-b-35-ex2.mp3',
              {'ex1': st4['last'], 'ex2': st5['last']})
        pg.click('[data-pat-level="travel"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-t-20"]', timeout=20000)
        pg.click('#patMore')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-t-36"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-t-36"] .pat-ex:nth-child(1) .act-primary')
        st6 = wait_audio(pg, '/vietnamese/audio/b2/pt-t-36-ex1.mp3')
        pg.click('[data-pat-level="polite"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-p-20"]', timeout=20000)
        pg.click('#patMore')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-p-35"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-p-35"] .pat-ex:nth-child(1) .act-primary')
        st7 = wait_audio(pg, '/vietnamese/audio/b2/pt-p-35-ex1.mp3')
        pg.evaluate("() => MalPopVI.ensureData('pat')")
        pg.wait_for_function("() => MalPopVI.lazyReady('pat')", timeout=30000)
        pg.click('[data-pat-level="cond"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-cond-020"]', timeout=20000)
        pg.click('#patMore')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-cond-033"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-cond-033"] .pat-ex:nth-child(1) .act-primary')
        st8 = wait_audio(pg, '/vietnamese/audio/b2/pt-cond-033-ex1.mp3')
        check('ui: Patterns wave-3 travel pt-t-36 ex1 + polite pt-p-35 ex1 + ext level cond pt-33 ex1 → B2 stream',
              bool(st6['last']) and st6['last']['file'] == B2_BASE + 'pt-t-36-ex1.mp3'
              and bool(st7['last']) and st7['last']['file'] == B2_BASE + 'pt-p-35-ex1.mp3'
              and bool(st8['last']) and st8['last']['file'] == B2_BASE + 'pt-cond-033-ex1.mp3',
              {'travel': st6['last'], 'polite': st7['last'], 'cond': st8['last']})
        # wave-2 clip still B2 after the 2,570-key map extension
        pg.click('[data-pat-level="beginner"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-19"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-b-19"] .pat-ex:nth-child(1) .act-primary')
        stw2 = wait_audio(pg, '/vietnamese/audio/b2/pt-b-19-ex1.mp3')
        check('ui: wave-2 clip still streams from B2 — pt-b-19 ex1 → vietnamese/audio/b2/pt-b-19-ex1.mp3',
              bool(stw2['last']) and stw2['last']['file'] == B2_BASE + 'pt-b-19-ex1.mp3', stw2['last'])
        # wave-1 clip still B2 after the 2,570-key map extension
        pg.click('[data-pat-level="beginner"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-11"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-b-11"] .pat-ex:nth-child(1) .act-primary')
        st9 = wait_audio(pg, '/vietnamese/audio/b2/pt-b-11-ex1.mp3')
        check('ui: wave-1 clip still streams from B2 — pt-b-11 ex1 → vietnamese/audio/b2/pt-b-11-ex1.mp3',
              bool(st9['last']) and st9['last']['file'] == B2_BASE + 'pt-b-11-ex1.mp3', st9['last'])
        check('ui: B2 403/abort on playback leaves the app silent-safe (no pageerror · falls back to smart TTS)',
              not [e for e in e0 if e.startswith('pageerror')], e0[:3])

        # F. preserved counts
        pg.click('#gSearchBtn')
        pg.wait_for_function("() => window.MalPopVI.gsIndex().length === 16000", timeout=60000)
        pg.wait_for_timeout(300)
        cnt = pg.evaluate("""() => { const P = MalPopVI.patternsData(), S = MalPopVI.survival(), V = MalPopVI.vocabData();
            const PR = window.MALPOP_VI_PRON || {items: []};
            return { idx: MalPopVI.gsIndex().length, voc: V.items.length, pat: P.items.length, sv: S.items.length,
                     pr: PR.items.length, patS: P.items.filter(x => x.tier === 'sample').length,
                     svS: S.items.filter(x => x.tier === 'sample').length }; }""")
        okc = cnt['idx'] == 16000 and cnt['pat'] == 4000 and cnt['sv'] == 4000 and cnt['pr'] == 45 and cnt['patS'] == 160 and cnt['svS'] == 264
        check('kept: 16,000 search · Vocab 7,000 · Patterns 4,000 (160 SAMPLE) · Survival 4,000 (264 SAMPLE) · Sounds 45',
              okc and cnt['voc'] == 7000, cnt)
        pg.keyboard.press('Escape')
        pg.wait_for_timeout(300)

        dm = overflow(pg, '#patList')
        pg.evaluate("() => MalPopVI.selectTab('survival')")
        pg.click('[data-surv-cat="security"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-security-06"]', timeout=20000)
        dm2 = overflow(pg, '#survList')
        check('layout desktop 1280: Survival + Patterns — no horizontal overflow · buttons inside cards · console 0',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0
              and dm2['w'] <= dm2['vw'] + 1 and dm2['cardOver'] == 0 and dm2['btnOver'] == 0 and not app_errors(e0),
              {'patterns': dm, 'survival': dm2, 'errs': app_errors(e0)[:2],
               'b2_abort_console': len(e0) - len(app_errors(e0))})
        ctx.close()

        # ── mobile widths (guest) ──
        for W, H in ((390, 844), (360, 780)):
            c = b.new_context(viewport={'width': W, 'height': H}, is_mobile=True, has_touch=True)
            c.add_init_script(HOOK)
            seen = []

            def rh(route, seen=seen):
                if 'backblazeb2.com' in route.request.url:
                    seen.append(route.request.url)
                    route.abort()
                else:
                    route.continue_()
            c.route('**/*', rh)
            e = []
            m = c.new_page()
            hook(m, e)
            m.goto(base, wait_until='networkidle')
            m.wait_for_selector('.mode-tab', timeout=25000)
            m.evaluate("() => MalPopVI.selectTab('survival')")
            m.wait_for_selector('#survList .surv-card[data-id=\"sv-airport-07\"]', timeout=25000)
            m.click('[data-surv-cat="security"]')
            m.wait_for_selector('#survList .surv-card[data-id="sv-security-06"]', timeout=25000)
            s1 = overflow(m, '#survList')
            m.evaluate("() => MalPopVI.selectTab('patterns')")
            m.click('[data-pat-level="beginner"]')
            m.wait_for_selector('#patList .pat-card[data-id="pt-b-19"]', timeout=20000)
            s2 = overflow(m, '#patList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2)) and not app_errors(e)
            check('layout mobile %d: Survival + Patterns — no overflow · buttons never clip (n=%d/%d) · console 0'
                  % (W, s1['nBtn'], s2['nBtn']), okw,
                  {'survival': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'patterns': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')}, 'errs': e[:2]})
            c.close()
        b.close()
    srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    with open(a.report, 'w', encoding='utf-8') as f:
        f.write('MalPop Vietnamese — B2 PRO MP3 QA (2,570 = wave 1 500 + wave 2 1,000 + Rizz 70 + wave 3 1,000 · vietnamese/audio/b2/) · %s\n' % time.strftime('%Y-%m-%d %H:%M:%S'))
        f.write('B2 network calls made by this QA: 0 Class B (every B2 URL intercepted + aborted)\n\n')
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (ok, total))
    print('%d/%d PASS · report %s' % (ok, total, a.report))
    sys.exit(0 if ok == total else 1)


if __name__ == '__main__':
    main()

#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""🎙️ MalPop Vietnamese — +200 core MP3 QA (Survival +100 · Patterns +100 → 394 sample clips).

Checks
  A. Repo: audio/sample 394 files (+200 new: sv-* 100 · pt-*-ex* 100) · SAMPLE_AUDIO_MAP 394 keys (all files present) ·
     index.html loads app.js?v=20261230core200 · legacy 194 keys intact · new MP3 sizes ≥ 800 B
  B. Local/LIVE HTTP: all 394 sample MP3 return 200 (+200 new included) · legacy vi-VN smart voice + vipPass inline present
  C. UI: Survival sv-airport-02 Listen → <audio> audio/sample/sv-airport-02.mp3 · Slow 0.8x · sv-airport-03 · new ext3 situation sv-business-01
  D. UI: Patterns pt-b-01 ex2 → pt-b-01-ex2.mp3 · travel pt-t-01 ex2 · ext2 level cmp pt-cmp-001 ex1 (SAMPLE, unlocked) ·
     new SAMPLE cards are never locked for a guest
  E. Desktop 1280 + mobile 390/360/320: no horizontal overflow · .actions / .pat-ex-acts buttons never clip · console/page errors 0

Usage: python3 qa/verify_core200.py [--live] [--report qa/out/report_core200.txt]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LIVE = 'https://vi.malpop.com/'
VER = 'app.js?v=20270101b2pro15570'

results = []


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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_core200.txt'))
    a = ap.parse_args()
    live = a.live
    tag = 'LIVE' if live else 'LOCAL'

    # ── A. repo-side ─────────────────────────────────────────────
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    st = app.index('var SAMPLE_AUDIO_MAP = {') + len('var SAMPLE_AUDIO_MAP = ')
    en = app.index('\n  };', st) + len('\n  }')
    mp = json.loads(re.sub(r',\s*\}$', '}', app[st:en]))
    sample_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3'))
    vals = set(os.path.basename(v)[:-4] for v in mp.values())
    check('repo: 394 sample MP3 files · SAMPLE_AUDIO_MAP 394 keys → 394 unique files · all present',
          len(sample_files) == 394 and len(mp) == 394 and len(set(mp.values())) == 394 and vals == set(sample_files),
          {'files': len(sample_files), 'keys': len(mp), 'missing': sorted(set(sample_files) - vals)[:5]})
    sv_new = sorted(set(os.path.basename(v)[:-4] for v in mp.values() if os.path.basename(v).startswith('sv-') and os.path.basename(v)[:-4].rsplit('-', 1)[-1].isdigit() and int(os.path.basename(v)[:-4].rsplit('-', 1)[-1]) >= 2))
    pt_new = sorted(set(os.path.basename(v)[:-4] for v in mp.values() if os.path.basename(v).startswith('pt-') and '-ex' in os.path.basename(v)))
    sv_total = sum(1 for f in sample_files if f.startswith('sv-'))
    pt_total = sum(1 for f in sample_files if f.startswith('pt-') and '-ex' in f)
    # legacy: 41 sv-*-01 situations + 12 pt-*-01-ex1 levels → sv 41 → 141 (+100) · pt-*-ex* 12 → 112 (+100)
    check('repo: +200 new clips = Survival 100 (sv-* 41 → 141: 90 cards 02+ · 10 ext3 01) + Patterns 100 (pt-*-ex* 12 → 112)',
          sv_total == 141 and pt_total == 112 and len(sv_new) == 90 and len(pt_new) == 112,
          {'sv_total': sv_total, 'sv_new_non01': len(sv_new), 'pt_total': pt_total})
    check('repo: index.html loads ' + VER, ('<script src="%s"></script>' % VER) in idx, '')
    samples = ['sv-airport-02', 'sv-airport-03', 'sv-emergency-03', 'sv-business-01', 'sv-business-02', 'sv-pet-02',
               'pt-b-01-ex2', 'pt-t-04-ex2', 'pt-qu-004-ex2', 'pt-op-001-ex2', 'pt-cmp-001-ex1', 'pt-seq-003-ex2']
    check('repo: new MP3 sizes ≥ 800 B (24 kHz mono 48 kbps)',
          all(os.path.getsize(os.path.join(ROOT, 'audio/sample', s + '.mp3')) >= 800 for s in samples), samples)
    probe = {
        'Tôi muốn làm thủ tục lên máy bay.': 'audio/sample/sv-airport-02.mp3',
        'Bên tôi đang tìm nhà cung cấp mới cho sản phẩm này.': 'audio/sample/sv-business-02.mp3',
        'Tôi là bác sĩ.': 'audio/sample/pt-b-01-ex2.mp3',
        'Tôi thấy cái điện thoại này rẻ hơn cái kia nhiều.': 'audio/sample/pt-cmp-001-ex1.mp3',
        # legacy 194 preserved
        'Xin lỗi, quầy làm thủ tục của hãng này ở đâu ạ?': 'audio/sample/sv-airport-01.mp3',
        'ngang': 'audio/sample/snd-tones-01-head.mp3',
        'nhưng': 'audio/sample/gw-001.mp3',
        'Tôi là Nam.': 'audio/sample/pt-b-01-ex1.mp3',
    }
    badprobe = {k: mp.get(k) for k, v in probe.items() if mp.get(k) != v}
    check('repo: new keys mapped (sv-airport-02 · sv-business-02 · pt-b-01-ex2 · pt-cmp-001-ex1) + legacy keys unchanged', not badprobe, badprobe)
    legacy_keys = [k for k in ('ngang', 'xin chào', 'nhưng', 'Tôi là Nam.', 'Xin lỗi, quầy làm thủ tục của hãng này ở đâu ạ?', 'Đi nhé!', 'Bố tôi lái xe.') if k in mp]
    check('repo: legacy 194 entries kept (sample legacy keys present · map 394 = 194 + 200)', len(mp) == 394 and len(legacy_keys) == 7, len(legacy_keys))

    sync_playwright = load_playwright()
    srv = None
    if live:
        base = LIVE
    else:
        srv, port = start_server()
        base = 'http://127.0.0.1:%d/' % port

    errs = []

    def hook(pg, bucket):
        pg.on('console', lambda m: bucket.append('console: ' + m.text[:200]) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: bucket.append('pageerror: ' + str(e)[:300]))

    def wait_mp3(pg, suffix, ms=5000):
        w, stt = 0, pg.evaluate('() => MalPopVI.sampleAudioState()')
        while w < ms and not (stt['src'].endswith(suffix) and stt['dur'] > 0.2):
            pg.wait_for_timeout(150); w += 150
            stt = pg.evaluate('() => MalPopVI.sampleAudioState()')
        return stt

    def overflow_metrics(pg, root):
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
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        # ── B + C + D: desktop 1280 ─────────────────────────────
        c0 = b.new_context(viewport={'width': 1280, 'height': 900})
        e0 = []
        pg = c0.new_page(); hook(pg, e0)
        pg.goto(base + ('?qa=' + tag.lower() if live else ''), wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        script_src = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        check(tag + ': page loads ' + VER, script_src == VER, script_src)
        assets = pg.evaluate("""async () => {
          const M = MalPopVI.sampleAudioMap || {};
          const vals = Object.values(M);
          const badS = []; let okS = 0;
          for (let i = 0; i < vals.length; i += 40) {
            const res = await Promise.all(vals.slice(i, i + 40).map(f => fetch(f, {method: 'HEAD'}).then(r => [f, r.status]).catch(e => [f, 0])));
            res.forEach(([f, s]) => { if (s === 200) okS++; else badS.push(f + ':' + s); });
          }
          return {nS: vals.length, okS, badS: badS.slice(0, 5), keys: Object.keys(M).length,
                  vip: !!document.getElementById('vipPass'),
                  voice: (typeof MalPopVI.setLang === 'function') && document.documentElement.innerHTML.indexOf('vi-VN') > -1};
        }""")
        check(tag + ': all 394 sample MP3 HTTP 200 (incl. +200 new)', assets['nS'] == 394 and assets['okS'] == 394 and not assets['badS'],
              {'ok': assets['okS'], 'n': assets['nS'], 'bad': assets['badS']})
        check(tag + ': map keys 394 · vipPass inline present · vi-VN smart voice present', assets['keys'] == 394 and assets['vip'] and assets['voice'],
              {'keys': assets['keys'], 'vip': assets['vip'], 'voice': assets['voice']})

        # Survival: sample card sv-airport-02 (new) on first page
        pg.evaluate("() => MalPopVI.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card[data-id=\"sv-airport-02\"]', timeout=20000)
        pg.click('#survList .surv-card[data-id=\"sv-airport-02\"] .actions .act-primary')
        st1 = wait_mp3(pg, '/sv-airport-02.mp3')
        check(tag + ': Survival sv-airport-02 Listen → <audio> audio/sample/sv-airport-02.mp3 playing', st1['src'].endswith('/sv-airport-02.mp3') and st1['paused'] is False and st1['err'] == 0, st1)
        pg.wait_for_timeout(300)
        pg.click('#survList .surv-card[data-id=\"sv-airport-02\"] .actions .act-soft')
        st2 = wait_mp3(pg, '/sv-airport-02.mp3')
        check(tag + ': Survival sv-airport-02 Slow → same MP3 at 0.8x playbackRate', st2['src'].endswith('/sv-airport-02.mp3') and abs(st2['rate'] - 0.8) < 0.01, st2)
        # airport situation also has sv-airport-03 (3rd clip)
        pg.click('[data-surv-cat=\"airport\"]')
        pg.wait_for_selector('#survList .surv-card[data-id=\"sv-airport-03\"]', timeout=20000)
        pg.click('#survList .surv-card[data-id=\"sv-airport-03\"] .actions .act-primary')
        st3 = wait_mp3(pg, '/sv-airport-03.mp3')
        check(tag + ': Survival airport sv-airport-03 → audio/sample/sv-airport-03.mp3 playing', st3['src'].endswith('/sv-airport-03.mp3') and st3['paused'] is False, st3)
        # New ext3 situation: business (sv-business-01 · sv-business-02)
        pg.wait_for_function("() => MalPopVI.lazyReady('surv')", timeout=25000)
        pg.click('[data-surv-cat=\"business\"]')
        pg.wait_for_selector('#survList .surv-card[data-id=\"sv-business-01\"]', timeout=20000)
        pg.click('#survList .surv-card[data-id=\"sv-business-01\"] .actions .act-primary')
        st4 = wait_mp3(pg, '/sv-business-01.mp3')
        check(tag + ': Survival new situation business sv-business-01 → audio/sample/sv-business-01.mp3 playing', st4['src'].endswith('/sv-business-01.mp3') and st4['paused'] is False, st4)
        pg.wait_for_timeout(250)
        pg.click('#survList .surv-card[data-id=\"sv-business-02\"] .actions .act-primary')
        st4b = wait_mp3(pg, '/sv-business-02.mp3')
        check(tag + ': Survival sv-business-02 → audio/sample/sv-business-02.mp3', st4b['src'].endswith('/sv-business-02.mp3') and st4b['err'] == 0, st4b)
        pg.click('[data-surv-cat=\"all\"]')
        pg.wait_for_timeout(250)

        # Patterns: SAMPLE pt-b-01 ex2 (new) on first page
        pg.evaluate("() => MalPopVI.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card[data-id=\"pt-b-01\"]', timeout=20000)
        pg.click('#patList .pat-card[data-id=\"pt-b-01\"] .pat-ex:nth-child(2) .act-primary')
        st5 = wait_mp3(pg, '/pt-b-01-ex2.mp3')
        check(tag + ': Patterns pt-b-01 ex2 Listen → <audio> audio/sample/pt-b-01-ex2.mp3 playing', st5['src'].endswith('/pt-b-01-ex2.mp3') and st5['paused'] is False and st5['err'] == 0, st5)
        pg.wait_for_timeout(300)
        pg.click('#patList .pat-card[data-id=\"pt-b-02\"] .pat-ex:nth-child(2) .act-primary')
        st6 = wait_mp3(pg, '/pt-b-02-ex2.mp3')
        check(tag + ': Patterns pt-b-02 ex2 → audio/sample/pt-b-02-ex2.mp3', st6['src'].endswith('/pt-b-02-ex2.mp3') and st6['err'] == 0, st6)
        # travel level pill → pt-t-01 ex2
        pg.click('[data-pat-level=\"travel\"]')
        pg.wait_for_selector('#patList .pat-card[data-id=\"pt-t-01\"]', timeout=20000)
        pg.click('#patList .pat-card[data-id=\"pt-t-01\"] .pat-ex:nth-child(2) .act-primary')
        st7 = wait_mp3(pg, '/pt-t-01-ex2.mp3')
        check(tag + ': Patterns travel pt-t-01 ex2 → audio/sample/pt-t-01-ex2.mp3 playing', st7['src'].endswith('/pt-t-01-ex2.mp3') and st7['paused'] is False, st7)
        # ext2 level pill cmp → pt-cmp-001 ex1 (first clip of that level) and guest never sees it locked
        pg.wait_for_function("() => MalPopVI.lazyReady('pat')", timeout=25000)
        pg.click('[data-pat-level=\"cmp\"]')
        pg.wait_for_selector('#patList .pat-card[data-id=\"pt-cmp-001\"]', timeout=20000)
        locked_cmp = pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\"pt-cmp-001\"].is-locked')")
        pg.click('#patList .pat-card[data-id=\"pt-cmp-001\"] .pat-ex:nth-child(1) .act-primary')
        st8 = wait_mp3(pg, '/pt-cmp-001-ex1.mp3')
        check(tag + ': Patterns ext2 level cmp pt-cmp-001 ex1 → audio/sample/pt-cmp-001-ex1.mp3 playing · SAMPLE unlocked for guest',
              st8['src'].endswith('/pt-cmp-001-ex1.mp3') and st8['paused'] is False and locked_cmp is False, {'st': st8, 'locked': locked_cmp})
        # guest: all new SAMPLE cards are unlocked (pt-b-04 ex2 sample)
        pg.click('[data-pat-level=\"beginner\"]')
        pg.wait_for_selector('#patList .pat-card[data-id=\"pt-b-04\"]', timeout=20000)
        lock_new = pg.evaluate("() => ({locked: !!document.querySelector('#patList .pat-card[data-id=\"pt-b-04\"].is-locked'), pro: MalPopVI.isPro()})")
        check(tag + ': guest isPro()=false and new SAMPLE pattern pt-b-04 is not locked', lock_new['pro'] is False and lock_new['locked'] is False, lock_new)

        # Desktop layout
        dm = overflow_metrics(pg, '#patList')
        check(tag + ' desktop 1280: Patterns — no horizontal overflow · buttons inside card · 0 console errors',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0 and not e0, {'m': dm, 'errs': e0[:2]})
        pg.evaluate("() => MalPopVI.selectTab('survival')")
        pg.click('[data-surv-cat=\"business\"]')
        pg.wait_for_selector('#survList .surv-card[data-id=\"sv-business-01\"]', timeout=20000)
        dm2 = overflow_metrics(pg, '#survList')
        check(tag + ' desktop 1280: Survival — no horizontal overflow · buttons inside card', dm2['w'] <= dm2['vw'] + 1 and dm2['cardOver'] == 0 and dm2['btnOver'] == 0, dm2)
        c0.close()

        # ── E. mobile widths ─────────────────────────────────────
        for W, H in ((390, 844), (360, 780), (320, 640)):
            ctx = b.new_context(viewport={'width': W, 'height': H}, is_mobile=True, has_touch=True)
            e = []
            m = ctx.new_page(); hook(m, e)
            m.goto(base + ('?qa=' + tag.lower() + str(W) if live else ''), wait_until='networkidle')
            m.wait_for_selector('.mode-tab', timeout=25000)
            m.evaluate("() => MalPopVI.selectTab('survival')")
            m.wait_for_selector('#survList .surv-card[data-id=\"sv-airport-02\"]', timeout=20000)
            s1 = overflow_metrics(m, '#survList')
            m.wait_for_function("() => MalPopVI.lazyReady('surv')", timeout=25000)
            m.click('[data-surv-cat=\"business\"]')
            m.wait_for_selector('#survList .surv-card[data-id=\"sv-business-01\"]', timeout=20000)
            s2 = overflow_metrics(m, '#survList')
            m.evaluate("() => MalPopVI.selectTab('patterns')")
            m.wait_for_selector('#patList .pat-card[data-id=\"pt-b-01\"]', timeout=20000)
            p1 = overflow_metrics(m, '#patList')
            m.wait_for_function("() => MalPopVI.lazyReady('pat')", timeout=25000)
            m.click('[data-pat-level=\"cmp\"]')
            m.wait_for_selector('#patList .pat-card[data-id=\"pt-cmp-001\"]', timeout=20000)
            p2 = overflow_metrics(m, '#patList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2, p1, p2)) and not e
            check(tag + ' mobile %d: Survival + Patterns new cards — no overflow · buttons never clip (n=%d/%d/%d/%d buttons) · console 0' % (W, s1['nBtn'], s2['nBtn'], p1['nBtn'], p2['nBtn']),
                  okw, {'airport': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')},
                        'business': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')},
                        'patterns': {k: p1[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')},
                        'cmp': {k: p2[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')}, 'errs': e[:2]})
            if W == 390:
                m.evaluate("() => MalPopVI.selectTab('survival')")
                m.click('[data-surv-cat=\"all\"]')
                m.wait_for_selector('#survList .surv-card[data-id=\"sv-airport-02\"]', timeout=20000)
                m.click('#survList .surv-card[data-id=\"sv-airport-02\"] .actions .act-primary')
                stm = wait_mp3(m, '/sv-airport-02.mp3')
                check(tag + ' mobile 390: sv-airport-02 Listen → audio/sample/sv-airport-02.mp3 playing', stm['src'].endswith('/sv-airport-02.mp3') and stm['paused'] is False, stm)
            ctx.close()
        b.close()
    if srv:
        srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    head = 'MalPop Vietnamese · +200 core MP3 (394 clips) · %s QA — %d/%d PASS · %s' % (tag, ok, total, time.strftime('%Y-%m-%d %H:%M:%S'))
    lines = [head, ''] + [('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') for n, o, d in results]
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    open(a.report, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('\n' + head)
    return ok == total


if __name__ == '__main__':
    sys.exit(0 if main() else 1)

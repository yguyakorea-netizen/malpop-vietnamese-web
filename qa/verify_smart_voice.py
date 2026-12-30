#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop vi — Smart voice QA (Playwright local + --live).

Checks the smart voice picker (voiceQuality / pickVoice / voiceFor / applyVoice):
  A. quality mix      — eSpeak / plain / Google / Microsoft Natural + exact locale → picks the Natural voice
  B. robot vs quality — eSpeak exact vs Google alternate region → quality wins
  C. exact beats alt  — Google exact vs Google alternate region → exact locale wins
  D. empty voices []  — one toast (ttsNoVoice) per session, no alert, speak still called, 2nd click stays quiet
  E. wrong language   — only en-US voices → one toast per session, silent fallback (voice = null)
  F. voiceschanged    — async load: empty → voices arrive via voiceschanged → next click picks the smart voice
  G. normal load      — no console/page errors, hero total __HERO_T__, [data-speak] click without errors
  --live : same A/D/E against https://vi.malpop.com/ + app.js ??voiceQuality proof + evidence screenshot
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
SITE = 'vi'
LIVE = 'https://vi.malpop.com/'
TARGET = 'vi-VN'
ALT = 'vi'
HERO_TOTAL = '16,000'
TOAST_EN = "🔈 No voice for this language on this device yet — using the default. Add voices in your device's text-to-speech settings."
LIVE_SHOT = '/workspace/downloads/malpop-smart-voice-vi-live-2026-12-30.png'

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:300]) if detail != '' else ''))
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


FAKE_TTS = r'''
(() => {
  if (window.__FAKE_TTS_INSTALLED) return;
  window.__FAKE_TTS_INSTALLED = true;
  window.__ttsLog = [];
  window.__toastLog = [];
  if (!window.__FAKE_TTS_CFG) window.__FAKE_TTS_CFG = { voices: [] };
  const listeners = { voiceschanged: [] };
  function FakeUtterance(text) { this.text = text; this.lang = ''; this.voice = null; this.rate = 1; this.pitch = 1; this.onend = null; this.onerror = null; }
  const fake = {
    speaking: false, pending: false, paused: false,
    getVoices: function () { return (window.__FAKE_TTS_CFG.voices || []).slice(); },
    speak: function (u) {
      window.__ttsLog.push({ text: String(u.text), lang: u.lang, voice: u.voice ? u.voice.name : null, voiceLang: u.voice ? u.voice.lang : null });
      setTimeout(function () { try { if (typeof u.onend === 'function') u.onend({}); } catch (e) {} }, 20);
    },
    cancel: function () {}, pause: function () {}, resume: function () {},
    addEventListener: function (t, fn) { (listeners[t] = listeners[t] || []).push(fn); },
    removeEventListener: function (t, fn) { var a = listeners[t] || []; var i = a.indexOf(fn); if (i >= 0) a.splice(i, 1); }
  };
  window.__setVoices = function (vs) {
    window.__FAKE_TTS_CFG.voices = vs;
    (listeners.voiceschanged || []).forEach(function (fn) { try { fn(); } catch (e) {} });
  };
  Object.defineProperty(window, 'speechSynthesis', { configurable: true, get: function () { return fake; } });
  window.SpeechSynthesisUtterance = FakeUtterance;
  window.addEventListener('DOMContentLoaded', function () {
    var el = document.getElementById('toast');
    if (!el) return;
    var last = null;
    function snap() {
      if (el.classList.contains('show')) {
        var t = el.textContent || '';
        if (t !== last) { last = t; window.__toastLog.push(t); }
      } else { last = null; }
    }
    new MutationObserver(snap).observe(el, { attributes: true, childList: true, characterData: true, subtree: true });
  });
})();
'''


def ctx_with_fake(b, voices, viewport=(390, 844)):
    ctx = b.new_context(viewport={'width': viewport[0], 'height': viewport[1]})
    ctx.add_init_script("window.__FAKE_TTS_CFG = " + json.dumps({'voices': voices}) + ";")
    ctx.add_init_script(FAKE_TTS)
    pg = ctx.new_page()
    cerr, perr = [], []
    pg.on('console', lambda m: cerr.append(m.text) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: perr.append(str(e)))
    return ctx, pg, cerr, perr


def first_speak_click(pg):
    pg.wait_for_function("() => Array.from(document.querySelectorAll('[data-speak]')).some(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; })", timeout=8000)
    okc = pg.evaluate("() => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }; const free = e => !(window.MalPopVI && MalPopVI.sampleAudioFile && MalPopVI.sampleAudioFile(e.getAttribute('data-speak'))); const els = Array.from(document.querySelectorAll('[data-speak]')); const el = els.find(e => vis(e) && free(e)) || els.find(vis); if (!el) return false; el.scrollIntoView({ block: 'center' }); el.click(); return true; }")
    pg.wait_for_timeout(200)
    return okc


def voices_mix():
    return [
        {'name': 'eSpeak NG 1.51 ' + TARGET, 'lang': TARGET, 'localService': True, 'default': True},
        {'name': 'Microsoft Pablo - ' + TARGET, 'lang': TARGET, 'localService': True},
        {'name': 'Google ' + TARGET, 'lang': TARGET, 'localService': False},
        {'name': 'Microsoft Alvaro Online (Natural) - ' + TARGET, 'lang': TARGET, 'localService': False},
        {'name': 'Samantha', 'lang': 'en-US', 'localService': True},
    ]


def run(live=False, report_name='report-smart-voice.txt'):
    os.makedirs(OUTDIR, exist_ok=True)
    os.makedirs('/workspace/downloads', exist_ok=True)
    sync_playwright = load_playwright()
    srv = None
    if live:
        base = LIVE + '?v=20261230voice'
    else:
        srv, port = start_server()
        base = 'http://127.0.0.1:%d/index.html' % port
    try:
        with sync_playwright() as p:
            b = p.chromium.launch()

            # ── A. quality mix: Natural Online wins over eSpeak / plain / Google (exact locale) ──
            ctx, pg, cerr, perr = ctx_with_fake(b, voices_mix())
            pg.goto(base, wait_until='load'); pg.wait_for_timeout(900)
            first_speak_click(pg)
            log = pg.evaluate('() => window.__ttsLog')
            exp = 'Microsoft Alvaro Online (Natural) - ' + TARGET
            check('A1 quality mix → picks Natural Online voice (exact)', bool(log) and log[-1]['voice'] == exp, log[-1] if log else None)
            check('A2 utterance carries exact locale lang', bool(log) and log[-1]['lang'] == TARGET, log[-1]['lang'] if log else None)
            check('A3 no toast when a voice exists', pg.evaluate('() => window.__toastLog.length') == 0, pg.evaluate('() => window.__toastLog'))
            check('A4 console/page errors 0', not cerr and not perr, (cerr[:2], perr[:2]))
            ctx.close()

            # ── B. robot exact (eSpeak) vs Google alternate region → quality beats region ──
            ctx, pg, cerr, perr = ctx_with_fake(b, [
                {'name': 'eSpeak NG 1.51 ' + TARGET, 'lang': TARGET, 'localService': True, 'default': True},
                {'name': 'Google ' + ALT, 'lang': ALT, 'localService': False},
            ])
            pg.goto(base, wait_until='load'); pg.wait_for_timeout(900)
            first_speak_click(pg)
            log = pg.evaluate('() => window.__ttsLog')
            check('B1 eSpeak exact vs Google %s → Google picked' % ALT, bool(log) and log[-1]['voice'] == 'Google ' + ALT, log[-1] if log else None)
            check('B2 console/page errors 0', not cerr and not perr, (cerr[:2], perr[:2]))
            ctx.close()

            # ── C. exact locale beats same-language alternate region (both quality) ──
            ctx, pg, cerr, perr = ctx_with_fake(b, [
                {'name': 'Google ' + ALT, 'lang': ALT, 'localService': False},
                {'name': 'Google ' + TARGET, 'lang': TARGET, 'localService': False},
            ])
            pg.goto(base, wait_until='load'); pg.wait_for_timeout(900)
            first_speak_click(pg)
            log = pg.evaluate('() => window.__ttsLog')
            check('C1 exact %s beats %s' % (TARGET, ALT), bool(log) and log[-1]['voice'] == 'Google ' + TARGET, log[-1] if log else None)
            ctx.close()

            # ── D. empty voices [] → one friendly toast per session, no alert, speak still called ──
            ctx, pg, cerr, perr = ctx_with_fake(b, [])
            dialogs = []
            pg.on('dialog', lambda d: (dialogs.append(d.message), d.dismiss()))
            pg.goto(base, wait_until='load'); pg.wait_for_timeout(900)
            first_speak_click(pg)
            tlogs = pg.evaluate('() => window.__toastLog')
            ttss = pg.evaluate('() => window.__ttsLog')
            check('D1 empty voices → ttsNoVoice toast shown once', tlogs == [TOAST_EN], tlogs)
            check('D2 speak() still called with no voice (quiet fallback)', len(ttss) >= 1 and ttss[-1]['voice'] is None, ttss[-1] if ttss else None)
            check('D3 no alert() dialog', not dialogs, dialogs)
            pg.wait_for_timeout(2700)   # toast auto-hides (2.2–2.4 s)
            first_speak_click(pg)
            tlogs2 = pg.evaluate('() => window.__toastLog')
            check('D4 2nd click → no repeat toast (session once)', tlogs2 == [TOAST_EN], tlogs2)
            check('D5 console/page errors 0', not cerr and not perr, (cerr[:2], perr[:2]))
            ctx.close()

            # ── E. wrong language only (en-US) → toast once, silent fallback with voice = null ──
            ctx, pg, cerr, perr = ctx_with_fake(b, [
                {'name': 'Google US English', 'lang': 'en-US', 'localService': False},
                {'name': 'Samantha', 'lang': 'en-US', 'localService': True},
            ])
            pg.goto(base, wait_until='load'); pg.wait_for_timeout(900)
            first_speak_click(pg)
            tlogs = pg.evaluate('() => window.__toastLog')
            ttss = pg.evaluate('() => window.__ttsLog')
            check('E1 only en-US voices → ttsNoVoice toast once', tlogs == [TOAST_EN], tlogs)
            check('E2 wrong-language → no mismatched voice attached', bool(ttss) and ttss[-1]['voice'] is None, ttss[-1] if ttss else None)
            pg.wait_for_timeout(2700)
            first_speak_click(pg)
            check('E3 2nd click → still only 1 toast', pg.evaluate('() => window.__toastLog') == [TOAST_EN], pg.evaluate('() => window.__toastLog'))
            ctx.close()

            # ── F. async voices load: empty first → voiceschanged → next click picks smart voice ──
            ctx, pg, cerr, perr = ctx_with_fake(b, [])
            pg.goto(base, wait_until='load'); pg.wait_for_timeout(900)
            first_speak_click(pg)
            check('F1 before voices load: no voice chosen', pg.evaluate('() => window.__ttsLog[window.__ttsLog.length - 1].voice') is None, pg.evaluate('() => window.__ttsLog[window.__ttsLog.length - 1]'))
            pg.evaluate("(vs) => window.__setVoices(vs)", [
                {'name': 'eSpeak NG ' + TARGET, 'lang': TARGET, 'localService': True},
                {'name': 'Google ' + TARGET, 'lang': TARGET, 'localService': False},
            ])
            pg.wait_for_timeout(150)
            first_speak_click(pg)
            log = pg.evaluate('() => window.__ttsLog')
            check('F2 after voiceschanged → smart voice picked (cache cleared)', bool(log) and log[-1]['voice'] == 'Google ' + TARGET, log[-1] if log else None)
            ctx.close()

            # ── G. normal load (real Chromium TTS) — no errors, 16,000 hero preserved, speak click safe ──
            ctx = b.new_context(viewport={'width': 390, 'height': 844})
            pg = ctx.new_page()
            cerr, perr = [], []
            pg.on('console', lambda m: cerr.append(m.text) if m.type == 'error' else None)
            pg.on('pageerror', lambda e: perr.append(str(e)))
            pg.goto(base, wait_until='load'); pg.wait_for_timeout(1200)
            body = pg.evaluate('() => document.body.innerText')
            total_ok = HERO_TOTAL in body
            if not total_ok:
                # some sites show the 16,000 total inside the global-search sheet instead of the hero
                pg.evaluate("() => { const b = document.querySelector('#gSearchBtn'); if (b) b.click(); }")
                pg.wait_for_timeout(700)
                total_ok = HERO_TOTAL in pg.evaluate('() => document.body.innerText')
                pg.evaluate("() => { const c = document.querySelector('#gSearchClose'); if (c) c.click(); }")
                pg.wait_for_timeout(200)
            check('G1 %s total preserved (hero or global search)' % HERO_TOTAL, total_ok, total_ok)
            first_speak_click(pg)
            pg.wait_for_timeout(300)
            check('G2 normal load → console errors 0', not cerr, cerr[:3])
            check('G3 normal load → page errors 0', not perr, perr[:3])
            if live:
                pg.screenshot(path=LIVE_SHOT, full_page=False)
                check('G4 live evidence screenshot saved', os.path.exists(LIVE_SHOT), LIVE_SHOT)
            ctx.close()

            if live:
                # live app.js must be the new smart-voice build
                c2 = b.new_context()
                p2 = c2.new_page()
                p2.goto(LIVE + 'app.js?v=20261230voice', wait_until='load')
                txt = p2.evaluate('() => document.body.innerText')
                check('L1 live app.js has smart voice picker', 'voiceQuality' in txt and 'pickVoice' in txt, len(txt))
                c2.close()

            b.close()
    finally:
        if srv:
            srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    tot = len(results)
    head = 'MalPop %s · smart voice %s QA — %d/%d PASS · %s' % (SITE, 'LIVE' if live else 'LOCAL', ok, tot, time.strftime('%Y-%m-%d %H:%M:%S'))
    lines = [head, ''] + [('PASS ' if o else 'FAIL ') + n + ((' — ' + str(dt)[:300]) if dt != '' else '') for n, o, dt in results]
    open(os.path.join(OUTDIR, report_name), 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('\n' + head)
    return ok == tot, ok, tot


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--report', default=None)
    a = ap.parse_args()
    good, ok, n = run(live=a.live, report_name=a.report or ('report-smart-voice-live.txt' if a.live else 'report-smart-voice.txt'))
    sys.exit(0 if good else 1)

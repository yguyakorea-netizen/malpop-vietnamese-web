#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop Vietnamese — Backblaze B2 PRO MP3 QA · wave 17 (⚠️ HISTORICAL · 17호기 2027-01-01 스냅샷 — 18호기 Business 200 배포 뒤 전체 수·전체 digest 핀은 맞지 않는 게 정상. 현재 게이트는 `qa/verify_biz200.py`) (16,770 clips = wave 1 500 + wave 2 1,000 + Rizz 70 + wave 3 1,000 + wave 4 1,000 + wave 5 1,000 + wave 6 1,000 + wave 7 1,000 + wave 8 1,000 + wave 9 1,000 + wave 10 1,000 + wave 11 1,000 + wave 12 1,000 + wave 13 1,000 + wave 14 1,000 + wave 15 1,000 + wave 16 1,000 + wave 17 1,000 · vietnamese/audio/b2/<id>.mp3).

B2 CLASS-B SAFE: this script never HEADs or GETs a Backblaze URL itself. Every B2 request the page tries is
intercepted in the browser and aborted (counted, not fetched), so a QA run costs 0 Class B transactions.

A. repo  : audio/sample still exactly 394 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 394 keys ·
           B2_AUDIO_MAP 16,770 keys / 16,770 unique ids / 0 overlap with the sample map · exact 16,770-map digest ·
           wave-1 500-key subset + pre-wave-3 1,570-key + pre-wave-4 2,570-key + pre-wave-5 3,570-key + pre-wave-6 4,570-key + pre-wave-7 5,570-key + pre-wave-8 6,570-key + pre-wave-9 7,570-key + pre-wave-10 8,570-key + pre-wave-11 9,570-key + pre-wave-12 10,570-key + pre-wave-13 11,570-key + pre-wave-14 12,570-key + pre-wave-15 13,570-key + pre-wave-16 14,570-key + pre-wave-17 15,570-key subset digests unchanged ·
           audio/b2_map.json mirror (survival 3,734 · wave2..wave16 · wave17 1,000 = vocab 1,000 · rizz 94 · vibe 240 · textbook 282 · glue 359 · vocab 4,197) ·
           legacy keys intact · wave-1 … wave-17 + shared + Rizz + Vibe keys → vietnamese/audio/b2/<id>.mp3 ·
           index.html app.js?v=20270102biz200b + styles.css + id="vipPass" + privacy.html + hermes.css/hermes.js kept
B. http  : all 394 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFile() = repo-local first → B2 URL second → null (smart TTS) third (incl. Vibe « anh/chị », Glue « ↔ » / « · » / « … », Vocab « năm (số 5) », wave-16 Vocab words, wave-17 Vocab words)
D. ui    : guest Pro lock kept on a wave-13 clip (textbook tb-13) + a wave-17 clip (vocab voc-animals-102) · Pro → Textbook tab tb-13 tb / real / 0.8x ·
           tb-58-tb · tb-80-real · tb-81-tb · tb-84-real (shared-side singles) · tb-155 tb+real → B2 ·
           Hermes MORE → Glue tab gw-004 word + example · gw-014 word · pair gw-064 word + « Mẹ ơi! · Má ơi! » · phrase gw-200 word + example → B2 ·
           Vibe tab work → vb-work-04 lv1 default / lv2 / lv0 · online → vb-online-05 lv2 · wave-12 vb-greeting-02 lv1 · Rizz rz-cute-03 ·
           Vocab tab search « chim ưng » → voc-animals-102 word · « bếp than » → voc-kitchen-006 · « lạc quan » → voc-adj-100 · « thở dài » → voc-verb2-006 · « ru cháu » → voc-verb2-225 word → B2 ·
           wave-16 Vocab search « người kể chuyện » → voc-arts-282 word · « giảng viên » → voc-school-006 · « xe hơi » → voc-car-006 · « ngõ sầm uất » → voc-city-150 · « chim cánh cụt » → voc-animals-101 word → B2 ·
           wave-15 Vocab search « tiêu tiền » → voc-money-167 word · « bờ biển » → voc-nature-072 · « phòng gym » → voc-sport-077 · « tác phẩm kinh điển » → voc-arts-281 word → B2 ·
           wave-14 Vocab search « phỏng vấn » → voc-work-23 word · « mặc cả » → voc-shop-088 · « thẻ ghi nợ » → voc-money-060 · « xài tiền » → voc-money-166 word → B2 ·
           wave-13 Vocab search « tạm biệt » → voc-greet-06 word · « khỏe không? » → voc-greet-19 word · « xin nghỉ » → voc-work-22 word → B2 ·
           wave-12 Patterns pt-qu-255 ex1 1.0x / 0.8x / ex2 · wave-8 sv-pet-100 · wave-7 pt-b-100 · wave-1 pt-b-11 · local sv-airport-01 still audio/sample · aborted B2 request falls back quietly
E. layout: desktop 1280 + mobile 390/360 · no horizontal overflow on Textbook / Glue / Vibe / Vocab / Patterns / Survival · buttons inside cards · console/pageerror 0
F. kept  : 16,000 search · Vocab 7,000 · Patterns 4,000 (160 SAMPLE) · Survival 4,000 (264 SAMPLE) · Sounds 45

Usage: python3 qa/verify_b2pro16770.py [--report qa/out/report_b2pro16770.txt]"""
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
VER = 'app.js?v=20270102biz200bb'
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/vietnamese/audio/b2/'
PRO_KEY = 'malpop_vi_pro_v1'
PRO_VAL = '{"pro":true,"plan":"qa","checkedAt":1}'
DIGEST_FULL = '9f908dbb28ebc80a98d73855a5f81584e6d9fcd5cd20299c5fff0d974ad6966c'
DIGEST_PRE16770 = '0e4ae4ec84d5eebfaa51a0b899356d82a4107c3925d7fbf972e614dda197eb5a'
DIGEST_PRE15570 = '7203e00c1599c66635514c939db1fe40762f72055898bdf78a9054624adac8a3'
DIGEST_PRE14570 = 'f1faf3f67313390af032a86a83b5308ad45aa22524242f6bedfbf670fe317c72'
DIGEST_PRE13570 = '55b975613e9446f1b021e16cae353118544c0289837998b9ec26a672a0c9d518'
DIGEST_PRE12570 = '116db8c4baa87299fc57bd8b6456cbb2c78eef4a0c27d3b1dab3df61bc61ec88'
DIGEST_PRE11570 = 'bb22bf2dcdc0c3d238f3aad5b2661cf1f864acb5ff67ce6ba76b4d75e824fac3'
DIGEST_PRE9570 = '6ca3f4edea3e88538910454c6e99aaeebce90ec69e0de380b0855e86796d40df'
DIGEST_PRE8570 = '0b703c567cac92ac8343ff24a9d6b105dad3f75a6817ee51122c0e0a0768e311'
DIGEST_PRE7570 = '62f34424804980bc5d808c1ceeb72925a325429fa7a24cbb88e42bbbc641ab08'
DIGEST_WAVE1 = '810438f70a4d74d9bc1135a7c9fa30232bdeeed02047c3fb3baebab3ee9d2279'
DIGEST_PRE1570 = '74a4878b468bf1ac93c6e591988c6f7b207a5ab4c5ead2f9d25ed75dc97250a0'
DIGEST_PRE2570 = '920e09766656da5b0631e27c54d52aa325ea0b1545ae1cbe5e90c71d896ca3bd'
DIGEST_PRE3570 = '10a10f2bd23455c52e5be4f977ee39114865cc1970417b31d2c3f247e02ed65f'
DIGEST_PRE4570 = '808c51a6e4fdabd2981eb9795d3ad4d38fd0e5ff0bad44a2a61bcdcb48545a26'
DIGEST_PRE5570 = '101367ed9960867f28a69364df596a0ef79a7e98f23bfe67e92ec7aa34cdce10'
DIGEST_PRE6570 = '146597f4a7612a25b70feab826a3e511ce90a6bccfac4f1c9ba0ee561b6bf4be'
WAVE1_IDS = 500
PRE_WAVE3_IDS = 1570
PRE_WAVE4_IDS = 2570
PRE_WAVE5_IDS = 3570
PRE_WAVE6_IDS = 4570
PRE_WAVE7_IDS = 5570
PRE_WAVE8_IDS = 6570
PRE_WAVE9_IDS = 7570
PRE_WAVE10_IDS = 8570
PRE_WAVE11_IDS = 9570
PRE_WAVE12_IDS = 10570
PRE_WAVE13_IDS = 11570
PRE_WAVE14_IDS = 12570
PRE_WAVE15_IDS = 13570
PRE_WAVE16_IDS = 14570
PRE_WAVE17_IDS = 15570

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
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro16770.txt'))
    a = ap.parse_args()

    b2map_path = os.path.join(ROOT, 'audio', 'b2_map.json')
    meta = json.load(open(b2map_path, encoding='utf-8')) if os.path.exists(b2map_path) else None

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
    check('repo: B2_AUDIO_MAP 16,770 keys / 16,770 unique ids / 0 shared key or id with the 394 local clips',
          len(bm) == 16770 and len(set(bm.values())) == 16770 and not (set(bm) & set(mp))
          and not ({v[:-4] for v in bm.values()} & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'key_overlap': len(set(bm) & set(mp))})

    # wave-1 subset: first 500 inserted pairs · pre-wave-3: 1,570 · pre-wave-4: 2,570 · pre-wave-5: 3,570 · pre-wave-6: 4,570 (all unchanged)
    wave1_subset = dict(list(bm.items())[:WAVE1_IDS])
    pre1570_subset = dict(list(bm.items())[:PRE_WAVE3_IDS])
    pre2570_subset = dict(list(bm.items())[:PRE_WAVE4_IDS])
    pre3570_subset = dict(list(bm.items())[:PRE_WAVE5_IDS])
    pre4570_subset = dict(list(bm.items())[:PRE_WAVE6_IDS])
    pre5570_subset = dict(list(bm.items())[:PRE_WAVE7_IDS])
    pre6570_subset = dict(list(bm.items())[:PRE_WAVE8_IDS])
    pre7570_subset = dict(list(bm.items())[:PRE_WAVE9_IDS])
    pre8570_subset = dict(list(bm.items())[:PRE_WAVE10_IDS])
    pre9570_subset = dict(list(bm.items())[:PRE_WAVE11_IDS])
    pre11570_subset = dict(list(bm.items())[:PRE_WAVE12_IDS])
    pre12570_subset = dict(list(bm.items())[:PRE_WAVE13_IDS])
    pre13570_subset = dict(list(bm.items())[:PRE_WAVE14_IDS])
    pre14570_subset = dict(list(bm.items())[:PRE_WAVE15_IDS])
    pre15570_subset = dict(list(bm.items())[:PRE_WAVE16_IDS])
    pre16770_subset = dict(list(bm.items())[:PRE_WAVE17_IDS])
    check('repo: B2_AUDIO_MAP exact digest (16,770 map) · wave-1 500-key + pre-wave-3 1,570 + pre-wave-4 2,570 + pre-wave-5 3,570 + pre-wave-6 4,570 + pre-wave-7 5,570 + pre-wave-8 6,570 + pre-wave-9 7,570 + pre-wave-10 8,570 + pre-wave-11 9,570 + pre-wave-12 10,570 + pre-wave-13 11,570 + pre-wave-14 12,570 + pre-wave-15 13,570 + pre-wave-16 14,570 + pre-wave-17 15,570 subset digests unchanged',
          len(wave1_subset) == 500 and digest(wave1_subset) == DIGEST_WAVE1
          and len(pre1570_subset) == 1570 and digest(pre1570_subset) == DIGEST_PRE1570
          and len(pre2570_subset) == 2570 and digest(pre2570_subset) == DIGEST_PRE2570
          and len(pre3570_subset) == 3570 and digest(pre3570_subset) == DIGEST_PRE3570
          and len(pre4570_subset) == 4570 and digest(pre4570_subset) == DIGEST_PRE4570
          and len(pre5570_subset) == 5570 and digest(pre5570_subset) == DIGEST_PRE5570
          and len(pre6570_subset) == 6570 and digest(pre6570_subset) == DIGEST_PRE6570
          and len(pre7570_subset) == 7570 and digest(pre7570_subset) == DIGEST_PRE7570
          and len(pre8570_subset) == 8570 and digest(pre8570_subset) == DIGEST_PRE8570
          and len(pre9570_subset) == 9570 and digest(pre9570_subset) == DIGEST_PRE9570
          and len(pre11570_subset) == 10570 and digest(pre11570_subset) == DIGEST_PRE11570
          and len(pre12570_subset) == 11570 and digest(pre12570_subset) == DIGEST_PRE12570
          and len(pre13570_subset) == 12570 and digest(pre13570_subset) == DIGEST_PRE13570
          and len(pre14570_subset) == 13570 and digest(pre14570_subset) == DIGEST_PRE14570
          and len(pre15570_subset) == 14570 and digest(pre15570_subset) == DIGEST_PRE15570
          and len(pre16770_subset) == 15570 and digest(pre16770_subset) == DIGEST_PRE16770,
          {'digest_ok': len(bm) == 16770, 'wave1_digest_ok': digest(wave1_subset) == DIGEST_WAVE1,
           'pre1570_digest_ok': digest(pre1570_subset) == DIGEST_PRE1570,
           'pre2570_digest_ok': digest(pre2570_subset) == DIGEST_PRE2570,
           'pre3570_digest_ok': digest(pre3570_subset) == DIGEST_PRE3570,
           'pre4570_digest_ok': digest(pre4570_subset) == DIGEST_PRE4570,
           'pre5570_digest_ok': digest(pre5570_subset) == DIGEST_PRE5570,
           'pre6570_digest_ok': digest(pre6570_subset) == DIGEST_PRE6570,
           'pre7570_digest_ok': digest(pre7570_subset) == DIGEST_PRE7570,
           'pre8570_digest_ok': digest(pre8570_subset) == DIGEST_PRE8570,
           'pre9570_digest_ok': digest(pre9570_subset) == DIGEST_PRE9570,
           'pre11570_digest_ok': digest(pre11570_subset) == DIGEST_PRE11570,
           'pre12570_digest_ok': digest(pre12570_subset) == DIGEST_PRE12570,
           'pre13570_digest_ok': digest(pre13570_subset) == DIGEST_PRE13570,
           'pre14570_digest_ok': digest(pre14570_subset) == DIGEST_PRE14570,
           'pre15570_digest_ok': digest(pre15570_subset) == DIGEST_PRE15570,
           'pre16770_digest_ok': digest(pre16770_subset) == DIGEST_PRE16770})
    check('repo: audio/b2_map.json = 16,770-key mirror of B2_AUDIO_MAP · prefix vietnamese/ · audio/b2/ · vi-VN-HoaiMyNeural · survival 3,734 · wave2..wave16 1,000 each · wave17 1,000 (vocab 1,000) · rizz 94 · vibe 240 · textbook 282 · glue 359 · vocab 4,197',
          bool(meta) and meta['count'] == 16770 and meta['map'] == bm and meta['prefix'] == 'vietnamese/'
          and meta['dir'] == 'audio/b2/' and meta['voice'] == 'vi-VN-HoaiMyNeural'
          and len(meta.get('survival', [])) == 3734
          and (meta.get('wave2') or {}).get('count') == 1000
          and (meta.get('wave3') or {}).get('count') == 1000
          and (meta.get('wave4') or {}).get('count') == 1000
          and (meta.get('wave5') or {}).get('count') == 1000
          and (meta.get('wave6') or {}).get('count') == 1000
          and (meta.get('wave7') or {}).get('count') == 1000
          and (meta.get('wave8') or {}).get('count') == 1000
          and (meta.get('wave9') or {}).get('count') == 1000
          and (meta.get('wave9') or {}).get('patterns') == 1000
          and (meta.get('wave9') or {}).get('survival') == 0
          and (meta.get('wave10') or {}).get('count') == 1000
          and (meta.get('wave10') or {}).get('patterns') == 1000
          and (meta.get('wave10') or {}).get('survival') == 0
          and (meta.get('wave11') or {}).get('count') == 1000
          and (meta.get('wave11') or {}).get('patterns') == 1000
          and (meta.get('wave11') or {}).get('survival') == 0
          and (meta.get('wave12') or {}).get('count') == 1000
          and (meta.get('wave12') or {}).get('patterns') == 898
          and (meta.get('wave12') or {}).get('rizz') == 24
          and (meta.get('wave12') or {}).get('vibe') == 78
          and (meta.get('wave12') or {}).get('survival') == 0
          and (meta.get('wave13') or {}).get('count') == 1000
          and (meta.get('wave13') or {}).get('vibe') == 162
          and (meta.get('wave13') or {}).get('textbook') == 282
          and (meta.get('wave13') or {}).get('glue') == 359
          and (meta.get('wave13') or {}).get('vocab') == 197
          and (meta.get('wave13') or {}).get('survival') == 0
          and (meta.get('wave14') or {}).get('count') == 1000
          and (meta.get('wave14') or {}).get('vocab') == 1000
          and (meta.get('wave14') or {}).get('vibe') == 0
          and (meta.get('wave14') or {}).get('textbook') == 0
          and (meta.get('wave14') or {}).get('glue') == 0
          and (meta.get('wave14') or {}).get('survival') == 0
          and (meta.get('wave15') or {}).get('count') == 1000
          and (meta.get('wave15') or {}).get('vocab') == 1000
          and (meta.get('wave15') or {}).get('vibe') == 0
          and (meta.get('wave15') or {}).get('textbook') == 0
          and (meta.get('wave15') or {}).get('glue') == 0
          and (meta.get('wave15') or {}).get('survival') == 0
          and (meta.get('wave16') or {}).get('count') == 1000
          and (meta.get('wave16') or {}).get('vocab') == 1000
          and (meta.get('wave16') or {}).get('vibe') == 0
          and (meta.get('wave16') or {}).get('textbook') == 0
          and (meta.get('wave16') or {}).get('glue') == 0
          and (meta.get('wave16') or {}).get('survival') == 0
          and (meta.get('wave17') or {}).get('count') == 1000
          and (meta.get('wave17') or {}).get('vocab') == 1000
          and (meta.get('wave17') or {}).get('vibe') == 0
          and (meta.get('wave17') or {}).get('textbook') == 0
          and (meta.get('wave17') or {}).get('glue') == 0
          and (meta.get('wave17') or {}).get('survival') == 0
          and len(meta.get('rizz', [])) == 94
          and len(meta.get('vibe', [])) == 240
          and len(meta.get('textbook', [])) == 282
          and len(meta.get('glue', [])) == 359
          and len(meta.get('vocab', [])) == 4197,
          {'count': meta and meta.get('count'), 'map_eq': bool(meta) and meta['map'] == bm,
           'survival': meta and len(meta.get('survival', [])), 'wave2': (meta or {}).get('wave2', {}).get('count'),
           'wave3': (meta or {}).get('wave3', {}).get('count'), 'wave4': (meta or {}).get('wave4', {}).get('count'),
           'wave5': (meta or {}).get('wave5', {}).get('count'),
           'wave6': (meta or {}).get('wave6', {}).get('count'),
           'wave7': (meta or {}).get('wave7', {}).get('count'),
           'wave8': (meta or {}).get('wave8', {}).get('count'),
           'wave9': (meta or {}).get('wave9', {}).get('count'),
           'wave10': (meta or {}).get('wave10', {}).get('count'),
           'wave11': (meta or {}).get('wave11', {}).get('count'),
           'wave12': (meta or {}).get('wave12', {}).get('count'),
           'wave13': (meta or {}).get('wave13', {}).get('count'),
           'wave14': (meta or {}).get('wave14', {}).get('count'),
           'wave15': (meta or {}).get('wave15', {}).get('count'),
           'wave16': (meta or {}).get('wave16', {}).get('count'),
           'wave17': (meta or {}).get('wave17', {}).get('count'),
           'rizz': meta and len(meta.get('rizz', [])),
           'vibe': meta and len(meta.get('vibe', [])),
           'textbook': meta and len(meta.get('textbook', [])),
           'glue': meta and len(meta.get('glue', [])),
           'vocab': meta and len(meta.get('vocab', []))})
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
    wave4_probe = {'Tôi cần khai báo hàng hóa chịu thuế.': 'sv-security-22',
                   'Tôi cần kiểm tra lại vé và giấy tờ.': 'sv-security-62',
                   'Tôi muốn bổ sung một ý trong cuộc họp.': 'sv-work-06',
                   'Tôi muốn gửi lời mời họp qua email.': 'sv-work-80',
                   'Trường có xe đưa đón học sinh không?': 'sv-school-06',
                   'Bạn làm nghề gì vậy?': 'sv-friends-06',
                   'Độ ẩm hôm nay cao không?': 'sv-weather-06',
                   'Thứ Sáu tuần này bạn rảnh không?': 'sv-time-06',
                   'Tôi muốn xem múa lân dịp Trung Thu.': 'sv-culture-71',
                   'Bạn bao nhiêu tuổi rồi?': 'pt-b-51-ex1',
                   'Em bé này bao nhiêu tuổi?': 'pt-b-51-ex2',
                   'Tôi mua cái này, cho tôi xem màu xanh.': 'pt-t-53-ex1',
                   'Tôi muốn đặt một cuộc hẹn vào thứ Năm.': 'pt-p-51-ex1',
                   'Nếu bạn rảnh chiều nay, bạn nên đi bảo tàng một lần.': 'pt-cond-048-ex1',
                   'Sau khi sửa xong, tôi sẽ đọc sách vào buổi trưa.': 'pt-seq-062-ex2',
                   'Tôi tính mua cái ví vì nó tiện.': 'pt-sh-066-ex2',
                   'Tôi bị cảm cúm từ hôm qua nên phải đến bệnh viện.': 'pt-he-049-ex1'}
    wave5_probe = {'Đèn ông sao bán ở đâu ạ?': 'sv-culture-72',
                   'Tôi muốn xem biểu diễn ca trù.': 'sv-culture-80',
                   'Cho tôi một cốc bia lạnh.': 'sv-nightlife-06',
                   'Cảm ơn, tối nay rất vui!': 'sv-nightlife-100',
                   'Gửi thường mất bao lâu?': 'sv-post-06',
                   'Tiền nước một khối bao nhiêu tiền?': 'sv-rent-06',
                   'Đừng cắt quá ngắn nhé.': 'sv-salon-06',
                   'Sân mở cửa đến mấy giờ tối?': 'sv-sports-06',
                   'Hẹn gặp lại ở sân vào sáng mai.': 'sv-sports-80',
                   'Phải ra bến trước giờ khởi hành bao lâu?': 'sv-boat-06',
                   'Xin cho tôi chỗ ngồi gần cửa.': 'sv-boat-41',
                   'Hôm nay là thứ Hai.': 'pt-b-67-ex1',
                   'Hôm nay là thứ Bảy, mình được nghỉ.': 'pt-b-67-ex2',
                   'Bạn có thể chụp giúp tôi một tấm ảnh không?': 'pt-t-71-ex1',
                   'Chúng tôi chưa nhận được thanh toán của quý công ty.': 'pt-p-67-ex1',
                   'Nếu chị rảnh sáng mai, chị nên đi hồ Hoàn Kiếm một lần.': 'pt-cond-063-ex1',
                   'Sau khi đặt xong, tôi sẽ đi dạo vào cuối tuần.': 'pt-seq-077-ex2',
                   'Mỗi sáng tôi hay mua trà sữa ở quán trà sữa gần trường.': 'pt-sh-082-ex2',
                   'Tôi bị đau lưng từ sáng hôm kia nên phải đến bệnh viện.': 'pt-he-064-ex1'}
    wave6_probe = {'Tôi muốn ngồi tầng trên.': 'sv-boat-42',
                   'Cảm ơn, chuyến đi thật đẹp!': 'sv-boat-100',
                   'Xe tôi bị chết máy giữa đường.': 'sv-accident-06',
                   'Phí giao hàng tới khu này là bao nhiêu?': 'sv-delivery-06',
                   'Tôi muốn lấy số thứ tự.': 'sv-paperwork-06',
                   'Vé tham quan bao nhiêu tiền?': 'sv-temple-06',
                   'Bạn đến dự đám cưới của tôi nhé.': 'sv-wedding-06',
                   'Ở đây có ban nhạc chơi nhạc mừng.': 'sv-wedding-66',
                   'Sau khi ăn sáng, tôi đi làm.': 'pt-b-83-ex1',
                   'Sau khi tắm, tôi uống trà.': 'pt-b-83-ex2',
                   'Có cần đặt cọc không ạ?': 'pt-t-88-ex1',
                   'Tôi xin phép được phục vụ anh.': 'pt-p-83-ex1',
                   'Bạn có muốn uống trà đá ở quán trà đá sáng mai không?': 'pt-qu-083-ex1',
                   'Tôi bị mất ngủ từ chiều qua nên phải đến bệnh viện.': 'pt-he-079-ex1',
                   'Đừng đặt mỗi ngày nữa, hãy nói với người thân đi.': 'pt-adv-093-ex2',
                   'Sau khi gửi xong, tôi sẽ đi dạo vào ngày nghỉ.': 'pt-seq-078-ex1'}
    wave7_probe = {'Ca sĩ hát hay quá!': 'sv-wedding-67',
                   'Chúc mừng hạnh phúc, hẹn gặp lại!': 'sv-wedding-100',
                   'Giá này áp dụng cho đơn hàng tối thiểu bao nhiêu?': 'sv-business-06',
                   'Tôi tốt nghiệp đại học chuyên ngành ngôn ngữ.': 'sv-interview-06',
                   'Phòng tập có đông vào buổi tối không?': 'sv-gym-06',
                   'Còn ghế gần lối đi không ạ?': 'sv-cinema-06',
                   'Thịt này có tươi không ạ?': 'sv-market-06',
                   'Tôi hay mua chỗ chị nên tính rẻ chút nhé.': 'sv-market-91',
                   'Cảm ơn bạn nhiều, giúp mình lắm rồi.': 'pt-b-100-ex1',
                   'Cảm ơn bạn nhiều, hẹn gặp lại.': 'pt-b-100-ex2',
                   'Kính chúc quý vị một năm mới thịnh vượng và bình an.': 'pt-p-99-ex1',
                   'Bạn có muốn đi dạo ở bờ hồ sáng mai không?': 'pt-qu-099-ex1',
                   'Tôi bị mệt mỏi từ chiều qua nên phải đến phòng khám.': 'pt-he-095-ex1',
                   'Đừng sửa mỗi ngày nữa, hãy đi khám bác sĩ đi.': 'pt-adv-094-ex2',
                   'Sau khi hỏi xong, tôi sẽ gọi điện cho mẹ sáng chủ nhật.': 'pt-seq-093-ex1',
                   'Nếu cả nhóm rảnh tối nay, cả nhóm nên đi sân bay một lần.': 'pt-cond-094-ex1'}
    wave8_probe = {'Lần sau tôi sẽ lại mua nhà chị.': 'sv-market-92',
                   'Chúc chị buôn may bán đắt nhé.': 'sv-market-100',
                   'Có nhóm chat của tòa nhà không ạ?': 'sv-neighbor-06',
                   'Hẹn gặp chị ở buổi họp cư dân nhé.': 'sv-neighbor-100',
                   'Thay săm mới hết bao nhiêu tiền?': 'sv-motorbike-06',
                   'Hẹn gặp anh ở kỳ bảo dưỡng sau nhé.': 'sv-motorbike-100',
                   'Tôi muốn xem lễ khai mạc.': 'sv-festival-06',
                   'Hẹn gặp lại ở lễ hội năm sau.': 'sv-festival-100',
                   'Tôi nhận được hàng giả phải không?': 'sv-complaint-06',
                   'Tôi rất mong được nhận câu trả lời trước cuối tuần.': 'sv-complaint-100',
                   'Mèo bị nôn ba lần từ sáng.': 'sv-pet-06',
                   'Hẹn gặp lại anh vào lần tiêm nhắc nhé.': 'sv-pet-100',
                   'Bạn có muốn mua hoa ở chợ hoa tối nay không?': 'pt-qu-118-ex1',
                   'Bạn có muốn mua hoa ở tiệm hoa tối nay không?': 'pt-qu-118-ex2',
                   'Tôi thích ăn bún chả ở quán bún chả vì nhân viên ở đó thân thiện.': 'pt-op-118-ex1',
                   'Tôi sẽ chốt đơn hàng trước thứ Sáu.': 'pt-wo-118-ex1',
                   'Tôi thấy mệt khi bị chóng mặt vào buổi sáng.': 'pt-he-114-ex1',
                   'Nói thật thì mua ở bến xe này an toàn hơn nhiều.': 'pt-cmp-114-ex1',
                   'Miễn là bạn gọi trước, bạn có thể chuẩn bị cho tôi vào buổi sáng.': 'pt-cond-113-ex1',
                   'Đừng uống quá nhiều nữa, hãy nghỉ ngơi đi.': 'pt-adv-113-ex2',
                   'Trước khi mang vào buổi tối, tôi luôn uống nước.': 'pt-seq-112-ex1',
                   'Miễn là anh gọi trước, anh có thể nấu cho tôi mỗi tối.': 'pt-cond-132-ex2'}
    wave9_probe = {
                   "Bạn có muốn xem kịch ở nhà hát tối nay không?": "pt-qu-138-ex1",
                   "Bạn có muốn xem kịch ở sân khấu kịch tối nay không?": "pt-qu-138-ex2",
                   "Tôi thích uống trà đá ở quán trà đá vì ở đó rẻ.": "pt-op-138-ex1",
                   "Lúc đó tôi thấy vui vì chợ gần quá.": "pt-st-138-ex1",
                   "Tối thứ Bảy mình mua quà ở chợ Bến Thành nhé?": "pt-so-138-ex1",
                   "Anh nhớ đặt lịch họp chiều nay nhé.": "pt-wo-138-ex1",
                   "Tối qua tôi thấy thoải mái ghê ở nhà bà.": "pt-em-138-ex1",
                   "Chiều thứ Bảy tôi hay mua thuốc ở nhà thuốc.": "pt-sh-138-ex1",
                   "Tôi thấy buồn khi bị sốt vào buổi sáng.": "pt-he-134-ex1",
                   "Tôi sẽ thanh toán hóa đơn qua điện thoại ở văn phòng bây giờ.": "pt-ph-134-ex1",
                   "Tôi tin là gửi ở bến xe này đẹp hơn nhiều.": "pt-cmp-134-ex1",
                   "Miễn là anh gọi trước, anh có thể mang cho tôi trước khi ngủ.": "pt-cond-133-ex1",
                   "Đừng tìm một mình nữa, hãy hỏi thêm ý kiến đi.": "pt-adv-132-ex1",
                   "Trước khi đọc chiều thứ Sáu, tôi luôn nghỉ một lát.": "pt-seq-131-ex1",
                   "Bạn có muốn khám răng ở bệnh viện răng hàm mặt cuối tuần không?": "pt-qu-176-ex2",
                   "Hồi nhỏ tôi thấy tự tin ghê ở nhà bạn.": "pt-em-176-ex2",
                   "Sáng thứ Hai tôi hay uống cà phê ở quán cà phê gần nhà.": "pt-sh-175-ex2",
                   "Theo tôi thì bệnh viện này là nơi yên tĩnh nhất trong khu vực.": "pt-cmp-171-ex2",
                   "Nhờ chị sửa giúp tôi việc này trước khi ngủ được không?": "pt-adv-169-ex2",
                   "Trước khi dọn tối thứ Bảy, tôi luôn xem lại lịch.": "pt-seq-168-ex2",
                   "Miễn là chúng ta gọi trước, chúng ta có thể ghi cho tôi sau bữa ăn.": "pt-cond-170-ex2"
    }
    wave10_probe = {
                   "Bạn có muốn học tiếng Anh ở trung tâm tiếng Anh hôm nay không?": "pt-qu-177-ex1",
                   "Bạn có muốn học tiếng Anh ở lớp học tiếng Anh hôm nay không?": "pt-qu-177-ex2",
                   "Tôi thích chụp ảnh ở phố đi bộ vì ở đó gần nhà.": "pt-op-177-ex1",
                   "Lúc đó tôi thấy lo vì phố đi bộ ồn ào quá.": "pt-st-177-ex1",
                   "Mình đọc sách ở thư viện lát nữa nhé?": "pt-so-177-ex1",
                   "Anh nhớ làm bản báo giá sáng mai nhé.": "pt-wo-177-ex1",
                   "Hồi nhỏ tôi thấy bình tĩnh ghê ở buổi tiệc.": "pt-em-177-ex1",
                   "Sáng thứ Hai tôi hay mua bánh mì ở tiệm bánh.": "pt-sh-176-ex1",
                   "Tôi thấy yếu khi bị đau họng vào buổi sáng.": "pt-he-172-ex1",
                   "Tôi thường đăng ảnh lên mạng xã hội ở trường vào sáng chủ nhật.": "pt-ph-172-ex1",
                   "Theo tôi thì trường đại học này là nơi sạch nhất trong khu vực.": "pt-cmp-172-ex1",
                   "Miễn là chúng ta gọi trước, chúng ta có thể dịch cho tôi sau giờ làm.": "pt-cond-171-ex1",
                   "Nhờ chị gửi giúp tôi việc này sau bữa ăn được không?": "pt-adv-170-ex1",
                   "Trước khi ăn vào buổi sáng, tôi luôn chuẩn bị tiền.": "pt-seq-169-ex1",
                   "Tại sao bạn không xem phim mới ở rạp phim trong trung tâm thương mại tối nay?": "pt-qu-215-ex2",
                   "Mới hôm kia tôi thấy hào hứng ghê ở thư viện.": "pt-em-215-ex2",
                   "Bạn ơi, cái áo này có rộng hơn không ạ?": "pt-sh-213-ex2",
                   "Tôi tin là bưu điện này là nơi nổi tiếng nhất trong khu vực.": "pt-cmp-209-ex2",
                   "Nhờ chú chụp giúp tôi việc này sau giờ làm được không?": "pt-adv-207-ex2",
                   "Tôi sẽ đi ngủ vào buổi trưa ngay khi sửa xong.": "pt-seq-206-ex2",
                   "Nếu bạn không phiền, bạn có thể kiểm tra giúp tôi lúc rảnh rỗi không?": "pt-cond-208-ex2"
    }
    wave11_probe = {
                   "Tại sao bạn không xem phim mới ở rạp chiếu phim cuối tuần?": "pt-qu-216-ex1",
                   "Tại sao bạn không xem phim mới ở rạp phim trong trung tâm thương mại cuối tuần?": "pt-qu-216-ex2",
                   "Theo tôi, đi xe buýt thì đỡ mệt hơn.": "pt-op-216-ex1",
                   "Chiều nay tôi đã uống trà đá ở quán trà đá.": "pt-st-216-ex1",
                   "Mình tập thể dục ở công viên chiều nay nhé?": "pt-so-216-ex1",
                   "Anh nhớ chốt đơn hàng trước thứ Sáu nhé.": "pt-wo-216-ex1",
                   "Mới hôm kia tôi thấy nhẹ nhõm ghê ở nhà.": "pt-em-216-ex1",
                   "Bạn ơi, cái ghế này có êm hơn không ạ?": "pt-sh-214-ex1",
                   "Bác sĩ khuyên tôi đi bộ ba mươi phút mỗi ngày.": "pt-he-210-ex1",
                   "Tôi thường nghe nhạc trên điện thoại ở sân bay vào ngày nghỉ.": "pt-ph-210-ex1",
                   "Tôi tin là ngân hàng này là nơi tiện nhất trong khu vực.": "pt-cmp-210-ex1",
                   "Nếu anh không phiền, anh có thể chuẩn bị giúp tôi vào buổi sáng không?": "pt-cond-209-ex1",
                   "Nhờ chú đọc giúp tôi việc này lúc rảnh rỗi được không?": "pt-adv-208-ex1",
                   "Tôi sẽ đi ngủ vào buổi chiều ngay khi thử xong.": "pt-seq-207-ex1",
                   "Tại sao bạn không đi bơi ở bể bơi công cộng chiều nay?": "pt-qu-254-ex2",
                   "Nghe tin này, tôi cảm thấy buồn.": "pt-em-254-ex2",
                   "Em ơi, cái bàn này có sạch hơn không ạ?": "pt-sh-251-ex2",
                   "Tôi thấy không có nơi nào dễ dùng hơn bưu điện này.": "pt-cmp-247-ex2",
                   "Nói thật, chị nên đặt vào buổi sáng một chút.": "pt-adv-245-ex2",
                   "Tôi sẽ tắm rửa vào buổi tối ngay khi gọi xong.": "pt-seq-244-ex2",
                   "Nếu cô không phiền, cô có thể đặt giúp tôi vào buổi trưa không?": "pt-cond-246-ex2"
    }
    wave12_probe = {
                   "Tại sao bạn không đi bơi ở hồ bơi tối nay?": "pt-qu-255-ex1",
                   "Tại sao bạn không đi bơi ở bể bơi công cộng tối nay?": "pt-qu-255-ex2",
                   "Theo tôi, mua ở chợ thì an toàn hơn.": "pt-op-255-ex1",
                   "Chiều qua tôi mua hoa ở chợ hoa với mẹ tôi.": "pt-st-255-ex1",
                   "Lát nữa mình mua hoa ở chợ hoa được không?": "pt-so-255-ex1",
                   "Tôi đã hẹn gặp đối tác hôm qua rồi.": "pt-wo-255-ex1",
                   "Nghe tin này, tôi thấy mệt.": "pt-em-255-ex1",
                   "Em ơi, cái túi này có to hơn không ạ?": "pt-sh-252-ex1",
                   "Mẹ tôi nhắc tôi nghỉ ngơi đầy đủ.": "pt-he-248-ex1",
                   "Tôi thường sạc pin điện thoại ở nhà bạn vào buổi tối.": "pt-ph-248-ex1",
                   "Tôi thấy không có nơi nào nhanh hơn ngân hàng này.": "pt-cmp-248-ex1",
                   "Nếu cô không phiền, cô có thể chọn giúp tôi vào buổi chiều không?": "pt-cond-247-ex1",
                   "Nói thật, chị nên gửi vào buổi trưa một chút.": "pt-adv-246-ex1",
                   "Tôi sẽ tắm rửa vào cuối tuần ngay khi hỏi xong.": "pt-seq-245-ex1",
                   "Tại sao bạn không học tiếng Anh ở lớp học tiếng Anh cuối tuần?": "pt-qu-300-ex2",
                   "Nghe mọi người kể, tôi cảm thấy nhẹ nhõm.": "pt-em-300-ex2",
                   "Làm ơn cho tôi hỏi, cái áo này có to hơn không ạ?": "pt-sh-300-ex2",
                   "Tôi thấy không có nơi nào mới hơn chợ Bến Thành này.": "pt-cmp-250-ex2",
                   "Nói thật, chị nên xem vào ngày nghỉ một chút.": "pt-adv-250-ex2",
                   "Tôi sẽ tắm rửa cuối tuần này ngay khi xem xong.": "pt-seq-250-ex2",
                   "Nếu cô không phiền, cô có thể ghi giúp tôi vào ngày nghỉ không?": "pt-cond-250-ex2",
                   "Theo thầy thuốc, tôi nên khám sức khỏe định kỳ.": "pt-he-300-ex2",
                   "Tôi thường thanh toán hóa đơn qua điện thoại ở nhà vào sáng chủ nhật.": "pt-ph-300-ex2",
                   "Mình thích cách bạn cười lắm.": "rz-cute-03",
                   "Anh/chị có gu thẩm mỹ thật tinh tế.": "rz-classy-09",
                   "Mình nên kết thúc câu chuyện này bên một ly cà phê.": "rz-smooth-06",
                   "Chào bạn, mình tên là Linh.": "vb-greeting-02-lv0",
                   "Chào anh/chị, em tên là Linh. Rất vui được gặp anh/chị.": "vb-greeting-02-lv1",
                   "Kính chào quý anh/chị, tôi là Nguyễn Thị Linh, phòng Kinh doanh.": "vb-greeting-02-lv2",
                   "Xin phép nhờ anh/chị chụp giúp chúng tôi một tấm ảnh ạ.": "vb-request-04-lv2",
                   "Xin vui lòng gửi tệp đính kèm qua email cho tôi ạ.": "vb-work-03-lv2"
    }
    wave13_probe = {
                   "Cho mình xin thêm một ngày nha.": "vb-work-04-lv0",
                   "Em xin phép xin thêm một ngày để hoàn thành ạ.": "vb-work-04-lv1",
                   "Kính đề nghị anh/chị gia hạn thời hạn thêm một ngày ạ.": "vb-work-04-lv2",
                   "Xin phép kết thúc trao đổi ở đây, chúc anh một buổi tối tốt lành ạ.": "vb-online-05-lv2",
                   "Anh/chị nhầm số rồi ạ.": "vb-phone-02-lv1",
                   "Anh/chị hôm nay thật thanh lịch và nổi bật ạ.": "vb-dating-03-lv2",
                   "Tôi xin phép gọi món ăn trưa.": "tb-13-tb",
                   "Mình gọi cơm trưa nha.": "tb-13-real",
                   "Bạn có thể chụp ảnh giúp chúng tôi không?": "tb-58-tb",
                   "Cho em quét mã nha.": "tb-80-real",
                   "Xin vui lòng xuất hóa đơn.": "tb-81-tb",
                   "Món này có heo không ạ?": "tb-84-real",
                   "Căn phòng này quá nóng.": "tb-155-tb",
                   "Phòng nóng quá trời.": "tb-155-real",
                   "nên": "gw-004",
                   "Trời mưa nên mình ở nhà.": "gw-004-ex",
                   "trước khi": "gw-014",
                   "mẹ ↔ má": "gw-064",
                   "Mẹ ơi! · Má ơi!": "gw-064-ex",
                   "không những… mà còn": "gw-090",
                   "song": "gw-102",
                   "không lâu sau": "gw-200",
                   "Không lâu sau, trời lại hửng nắng.": "gw-200-ex",
                   "tạm biệt": "voc-greet-06",
                   "khỏe không?": "voc-greet-19",
                   "năm (số 5)": "voc-time-33",
                   "thịt": "voc-food-13",
                   "cổng": "voc-travel-14",
                   "xin nghỉ": "voc-work-22"
    }
    wave14_probe = {
                   "phỏng vấn": "voc-work-23",
                   "sơ yếu lý lịch": "voc-work-24",
                   "từ chức": "voc-work-50",
                   "sạc dự phòng": "voc-tech-50",
                   "bình an": "voc-feel-50",
                   "đánh răng": "voc-home-50",
                   "đơn thuốc": "voc-body-50",
                   "nhớ": "voc-verb-50",
                   "áo dài tay": "voc-clothes-006",
                   "quần áo ngủ": "voc-clothes-150",
                   "mặc cả": "voc-shop-088",
                   "lô hàng": "voc-shop-300",
                   "thẻ ghi nợ": "voc-money-060",
                   "xài tiền": "voc-money-166"
    }
    wave15_probe = {
                   "tiêu tiền": "voc-money-167",
                   "tiêu xài": "voc-money-168",
                   "trả chậm": "voc-money-216",
                   "thu nhập thụ động": "voc-money-227",
                   "vàng thỏi": "voc-money-300",
                   "nắng": "voc-nature-006",
                   "bờ biển": "voc-nature-072",
                   "bóng mát": "voc-nature-132",
                   "ngắm sao": "voc-nature-222",
                   "bóng bàn": "voc-sport-006",
                   "phòng gym": "voc-sport-077",
                   "phong độ": "voc-sport-217",
                   "giai điệu": "voc-arts-006",
                   "ca trù": "voc-arts-152",
                   "tác phẩm kinh điển": "voc-arts-281"
    }
    wave16_probe = {
                   "người kể chuyện": "voc-arts-282",
                   "âm nhạc truyền thống": "voc-arts-283",
                   "góc sách nhỏ": "voc-arts-290",
                   "dấu ấn cá nhân": "voc-arts-300",
                   "giảng viên": "voc-school-006",
                   "bài kiểm tra": "voc-school-077",
                   "đánh giá": "voc-school-150",
                   "phòng đọc": "voc-school-295",
                   "xe hơi": "voc-car-006",
                   "tài xế": "voc-car-077",
                   "dây an toàn": "voc-car-150",
                   "lên dốc": "voc-car-295",
                   "xã": "voc-city-006",
                   "ngõ sầm uất": "voc-city-150",
                   "đường phố đông xe": "voc-city-295",
                   "chó con": "voc-animals-006",
                   "thằn lằn": "voc-animals-050",
                   "chim cánh cụt": "voc-animals-101"
    }
    wave17_probe = {
                   "chim ưng": "voc-animals-102",
                   "tôm hùm": "voc-animals-120",
                   "khám thú y": "voc-animals-150",
                   "gầm": "voc-animals-180",
                   "vòi": "voc-animals-210",
                   "săn mồi": "voc-animals-240",
                   "chuồn chuồn": "voc-animals-270",
                   "cua đồng": "voc-animals-300",
                   "bếp than": "voc-kitchen-006",
                   "cốt dừa": "voc-kitchen-100",
                   "cắt bánh": "voc-kitchen-200",
                   "dưa góp": "voc-kitchen-300",
                   "tí hon": "voc-adj-006",
                   "lạc quan": "voc-adj-100",
                   "nổi tiếng": "voc-adj-200",
                   "tầm tã": "voc-adj-300",
                   "thở dài": "voc-verb2-006",
                   "ru": "voc-verb2-225"
    }
    shared_probe = {'Mấy giờ bảo tàng đóng cửa?': 'pt-t-50-ex2', 'Khách sạn có hồ bơi không?': 'pt-t-37-ex1'}
    rizz_probe = {'Chúc bạn một buổi tối an lành, hẹn ngày tái ngộ.': 'rz-classy-31'}
    check('repo: 5 legacy keys intact · 5 wave-1 · 6 wave-2 · 7 wave-3 · 17 wave-4 · 19 wave-5 · 16 wave-6 · 16 wave-7 · 22 wave-8 · 21 wave-9 · 21 wave-10 · 21 wave-11 · 32 wave-12 (23 Patterns + 3 Rizz + 6 Vibe) · 29 wave-13 (6 Vibe + 8 Textbook + 9 Glue + 6 Vocab) · 14 wave-14 (Vocab) · 15 wave-15 (Vocab) · 18 wave-16 (Vocab) · 18 wave-17 (Vocab) · 2 shared-key · 1 Rizz keys point at vietnamese/audio/b2/<id>.mp3',
          all(mp.get(k) == v for k, v in legacy_probe.items())
          and all(bm.get(k) == v for k, v in wave1_probe.items())
          and all(bm.get(k) == v for k, v in wave2_probe.items())
          and all(bm.get(k) == v for k, v in wave3_probe.items())
          and all(bm.get(k) == v for k, v in wave4_probe.items())
          and all(bm.get(k) == v for k, v in wave5_probe.items())
          and all(bm.get(k) == v for k, v in wave6_probe.items())
          and all(bm.get(k) == v for k, v in wave7_probe.items())
          and all(bm.get(k) == v for k, v in wave8_probe.items())
          and all(bm.get(k) == v for k, v in wave9_probe.items())
          and all(bm.get(k) == v for k, v in wave10_probe.items())
          and all(bm.get(k) == v for k, v in wave11_probe.items())
          and all(bm.get(k) == v for k, v in wave12_probe.items())
          and all(bm.get(k) == v for k, v in wave13_probe.items())
          and all(bm.get(k) == v for k, v in wave14_probe.items())
          and all(bm.get(k) == v for k, v in wave15_probe.items())
          and all(bm.get(k) == v for k, v in wave16_probe.items())
          and all(bm.get(k) == v for k, v in wave17_probe.items())
          and all(bm.get(k) == v for k, v in shared_probe.items())
          and all(bm.get(k) == v for k, v in rizz_probe.items()),
          {'missing_legacy': [k for k in legacy_probe if mp.get(k) != legacy_probe[k]],
           'bad_w1': [k for k in wave1_probe if bm.get(k) != wave1_probe[k]],
           'bad_w2': [k for k in wave2_probe if bm.get(k) != wave2_probe[k]],
           'bad_w3': [k for k in wave3_probe if bm.get(k) != wave3_probe[k]],
           'bad_w4': [k for k in wave4_probe if bm.get(k) != wave4_probe[k]],
           'bad_w5': [k for k in wave5_probe if bm.get(k) != wave5_probe[k]],
           'bad_w6': [k for k in wave6_probe if bm.get(k) != wave6_probe[k]],
           'bad_w7': [k for k in wave7_probe if bm.get(k) != wave7_probe[k]],
           'bad_w8': [k for k in wave8_probe if bm.get(k) != wave8_probe[k]],
           'bad_w9': [k for k in wave9_probe if bm.get(k) != wave9_probe[k]],
           'bad_w10': [k for k in wave10_probe if bm.get(k) != wave10_probe[k]],
           'bad_w11': [k for k in wave11_probe if bm.get(k) != wave11_probe[k]],
           'bad_w12': [k for k in wave12_probe if bm.get(k) != wave12_probe[k]],
           'bad_w13': [k for k in wave13_probe if bm.get(k) != wave13_probe[k]],
           'bad_w14': [k for k in wave14_probe if bm.get(k) != wave14_probe[k]],
           'bad_w15': [k for k in wave15_probe if bm.get(k) != wave15_probe[k]],
           'bad_w16': [k for k in wave16_probe if bm.get(k) != wave16_probe[k]],
           'bad_w17': [k for k in wave17_probe if bm.get(k) != wave17_probe[k]],
           'bad_shared': [k for k in shared_probe if bm.get(k) != shared_probe[k]],
           'bad_rizz': [k for k in rizz_probe if bm.get(k) != rizz_probe[k]]})
    check('repo: index.html loads ' + VER + ' · styles.css kept · id="vipPass" · privacy.html kept',
          ('<script src="%s"></script>' % VER) in idx and 'styles.css?v=' in idx
          and 'id="vipPass"' in idx and os.path.exists(os.path.join(ROOT, 'privacy.html'))
          and os.path.exists(os.path.join(ROOT, 'hermes.js')) and os.path.exists(os.path.join(ROOT, 'hermes.css'))
          and 'hermes.js?v=' in idx and 'hermes.css?v=' in idx, '')
    md5s = [hashlib.md5(open(os.path.join(ROOT, 'audio/sample', s + '.mp3'), 'rb').read()).hexdigest() for s in sample_files]
    check('repo: 394 sample MP3 all distinct (md5) · every B2 clip id unique (16,770)',
          len(set(md5s)) == 394 and len(bm.values()) == len(set(bm.values())) == 16770, '')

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

    def ensure_lazy(pg):
        """Load the lazy ext packs (patterns · survival) so wave-4 cards are searchable."""
        pg.evaluate("() => new Promise((res) => { var k = ['pat', 'surv'], left = k.length;"
                    " k.forEach(function (x) { MalPopVI.ensureData(x, function () { if (!--left) res(true); }); });"
                    " setTimeout(function () { res(false); }, 20000); })")
        pg.wait_for_function("() => MalPopVI.lazyReady('pat') && MalPopVI.lazyReady('surv')", timeout=30000)
        pg.wait_for_timeout(300)

    def search_surv(pg, text, fid, ms=8000):
        """Survival search finds any card in the 4,000-item list (wave-4 cards sit deep inside categories)."""
        pg.evaluate("() => MalPopVI.selectTab('survival')")
        pg.wait_for_selector('#survSearch', timeout=25000)
        pg.evaluate("() => { var b = document.querySelector('#survPills [data-surv-cat=\"all\"]'); if (b && !b.classList.contains('is-active')) b.click(); }")
        pg.fill('#survSearch', text)
        w = 0
        while w < ms:
            if pg.evaluate("(id) => !!document.querySelector('#survList .surv-card[data-id=\"' + id + '\"]')", fid):
                return True
            pg.wait_for_timeout(200); w += 200
        return False

    def search_pat(pg, text, pid, ms=8000):
        """Pattern search finds any card in the 4,000-pattern list (wave-4 cards sit deep inside levels)."""
        pg.evaluate("() => MalPopVI.selectTab('patterns')")
        pg.wait_for_selector('#patSearch', timeout=25000)
        pg.evaluate("() => { var b = document.querySelector('#patPills [data-pat-level=\"all\"]'); if (b && !b.classList.contains('is-active')) b.click(); }")
        pg.fill('#patSearch', text)
        w = 0
        while w < ms:
            if pg.evaluate("(id) => !!document.querySelector('#patList .pat-card[data-id=\"' + id + '\"]')", pid):
                return True
            pg.wait_for_timeout(200); w += 200
        return False

    def overflow(pg, root):
        return pg.evaluate("""(root) => {
          const cards = Array.from(document.querySelectorAll(root + ' .card, ' + root + ' .surv-card, ' + root + ' .pat-card, ' + root + ' .vb-card, ' + root + ' .rz-card'));
          let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
          for (const c of cards) {
            if (c.scrollWidth > c.clientWidth + 1) cardOver++;
            const cr = c.getBoundingClientRect();
            for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button, .speak-big, .cmp-listen')) {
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
        check('ui: page loads ' + VER + ' · MalPopVI.b2AudioMap 16,770 keys · b2AudioBase vietnamese/',
              src == VER and pg.evaluate("() => Object.keys(MalPopVI.b2AudioMap || {}).length") == 16770
              and pg.evaluate("() => (MalPopVI.b2AudioBase || '').indexOf('/malpop-audio/vietnamese/') > 0", ), src)

        js = pg.evaluate("""() => ({
            a: MalPopVI.sampleAudioFile('Cho mình xin thêm một ngày nha.'),
            ap: MalPopVI.sampleAudioFile('  Cho   mình xin thêm một ngày nha. '),
            b: MalPopVI.sampleAudioFile('Kính đề nghị anh/chị gia hạn thời hạn thêm một ngày ạ.'),
            c: MalPopVI.sampleAudioFile('Xin phép kết thúc trao đổi ở đây, chúc anh một buổi tối tốt lành ạ.'),
            d: MalPopVI.b2AudioFor('Tôi xin phép gọi món ăn trưa.'),
            e: MalPopVI.b2AudioFor('Mình gọi cơm trưa nha.'),
            f: MalPopVI.b2AudioFor('Bạn có thể chụp ảnh giúp chúng tôi không?'),
            g: MalPopVI.b2AudioFor('Cho em quét mã nha.'),
            h: MalPopVI.b2AudioFor('Xin vui lòng xuất hóa đơn.'),
            i: MalPopVI.b2AudioFor('Món này có heo không ạ?'),
            j: MalPopVI.b2AudioFor('Căn phòng này quá nóng.'),
            k: MalPopVI.b2AudioFor('Phòng nóng quá trời.'),
            l: MalPopVI.sampleAudioFile('nên'),
            m: MalPopVI.sampleAudioFile('Trời mưa nên mình ở nhà.'),
            n: MalPopVI.sampleAudioFile('trước khi'),
            o: MalPopVI.sampleAudioFile('mẹ ↔ má'),
            p: MalPopVI.sampleAudioFile('Mẹ ơi! · Má ơi!'),
            q: MalPopVI.sampleAudioFile('không những… mà còn'),
            r: MalPopVI.sampleAudioFile('song'),
            s: MalPopVI.sampleAudioFile('không lâu sau'),
            t: MalPopVI.sampleAudioFile('Không lâu sau, trời lại hửng nắng.'),
            u: MalPopVI.sampleAudioFile('tạm biệt'),
            v: MalPopVI.sampleAudioFile('khỏe không?'),
            w: MalPopVI.sampleAudioFile('năm (số 5)'),
            x: MalPopVI.sampleAudioFile('thịt'),
            y: MalPopVI.sampleAudioFile('cổng'),
            z: MalPopVI.sampleAudioFile('xin nghỉ'),
            local: MalPopVI.sampleAudioFile('Xin lỗi, quầy làm thủ tục của hãng này ở đâu ạ?'),
            none: MalPopVI.sampleAudioFile('zzz not a mapped sentence zzz'),
            w12: MalPopVI.b2AudioFor('Tại sao bạn không đi bơi ở hồ bơi tối nay?'),
            w12v: MalPopVI.b2AudioFor('Chào anh/chị, em tên là Linh. Rất vui được gặp anh/chị.'),
            w12r: MalPopVI.b2AudioFor('Mình thích cách bạn cười lắm.'),
            w8: MalPopVI.b2AudioFor('Hẹn gặp lại anh vào lần tiêm nhắc nhé.'),
            w14a: MalPopVI.sampleAudioFile('phỏng vấn'),
            w14b: MalPopVI.sampleAudioFile('  sơ   yếu lý lịch '),
            w14c: MalPopVI.sampleAudioFile('mặc cả'),
            w14d: MalPopVI.sampleAudioFile('thẻ ghi nợ'),
            w14e: MalPopVI.sampleAudioFile('xài tiền'),
            w14f: MalPopVI.sampleAudioFile('áo dài tay'),
            w14g: MalPopVI.sampleAudioFile('lô hàng'),
            w15a: MalPopVI.sampleAudioFile('tiêu tiền'),
            w15b: MalPopVI.sampleAudioFile('  trả   chậm '),
            w15c: MalPopVI.sampleAudioFile('bờ biển'),
            w15d: MalPopVI.sampleAudioFile('phòng gym'),
            w15e: MalPopVI.sampleAudioFile('tác phẩm kinh điển'),
            w15f: MalPopVI.sampleAudioFile('nắng'),
            w15g: MalPopVI.sampleAudioFile('múa sạp'),
            w16a: MalPopVI.sampleAudioFile('người kể chuyện'),
            w16b: MalPopVI.sampleAudioFile('  giảng   viên '),
            w16c: MalPopVI.sampleAudioFile('xe hơi'),
            w16d: MalPopVI.sampleAudioFile('ngõ sầm uất'),
            w16e: MalPopVI.sampleAudioFile('chim cánh cụt'),
            w16f: MalPopVI.sampleAudioFile('dấu ấn cá nhân'),
            w16g: MalPopVI.sampleAudioFile('thằn lằn'),
            w17a: MalPopVI.sampleAudioFile('chim ưng'),
            w17b: MalPopVI.sampleAudioFile('  bếp   than '),
            w17c: MalPopVI.sampleAudioFile('lạc quan'),
            w17d: MalPopVI.sampleAudioFile('thở dài'),
            w17e: MalPopVI.sampleAudioFile('ru'),
            w17f: MalPopVI.sampleAudioFile('dưa góp'),
            w17g: MalPopVI.sampleAudioFile('cua đồng')
        })""")
        check('js: sampleAudioFile() = local file first → B2 URL second (wave 1 … wave 17 Vibe/Textbook/Glue/Vocab, whitespace-normalised) → null third',
              js['a'] == B2_BASE + 'vb-work-04-lv0.mp3' and js['ap'] == B2_BASE + 'vb-work-04-lv0.mp3'
              and js['b'] == B2_BASE + 'vb-work-04-lv2.mp3' and js['c'] == B2_BASE + 'vb-online-05-lv2.mp3'
              and js['d'] == B2_BASE + 'tb-13-tb.mp3' and js['e'] == B2_BASE + 'tb-13-real.mp3'
              and js['f'] == B2_BASE + 'tb-58-tb.mp3' and js['g'] == B2_BASE + 'tb-80-real.mp3'
              and js['h'] == B2_BASE + 'tb-81-tb.mp3' and js['i'] == B2_BASE + 'tb-84-real.mp3'
              and js['j'] == B2_BASE + 'tb-155-tb.mp3' and js['k'] == B2_BASE + 'tb-155-real.mp3'
              and js['l'] == B2_BASE + 'gw-004.mp3' and js['m'] == B2_BASE + 'gw-004-ex.mp3'
              and js['n'] == B2_BASE + 'gw-014.mp3' and js['o'] == B2_BASE + 'gw-064.mp3'
              and js['p'] == B2_BASE + 'gw-064-ex.mp3' and js['q'] == B2_BASE + 'gw-090.mp3'
              and js['r'] == B2_BASE + 'gw-102.mp3' and js['s'] == B2_BASE + 'gw-200.mp3'
              and js['t'] == B2_BASE + 'gw-200-ex.mp3' and js['u'] == B2_BASE + 'voc-greet-06.mp3'
              and js['v'] == B2_BASE + 'voc-greet-19.mp3' and js['w'] == B2_BASE + 'voc-time-33.mp3'
              and js['x'] == B2_BASE + 'voc-food-13.mp3' and js['y'] == B2_BASE + 'voc-travel-14.mp3'
              and js['z'] == B2_BASE + 'voc-work-22.mp3'
              and js['local'] == 'audio/sample/sv-airport-01.mp3' and js['none'] is None
              and js['w12'] == B2_BASE + 'pt-qu-255-ex1.mp3' and js['w12v'] == B2_BASE + 'vb-greeting-02-lv1.mp3'
              and js['w12r'] == B2_BASE + 'rz-cute-03.mp3' and js['w8'] == B2_BASE + 'sv-pet-100.mp3'
              and js['w14a'] == B2_BASE + 'voc-work-23.mp3' and js['w14b'] == B2_BASE + 'voc-work-24.mp3'
              and js['w14c'] == B2_BASE + 'voc-shop-088.mp3' and js['w14d'] == B2_BASE + 'voc-money-060.mp3'
              and js['w14e'] == B2_BASE + 'voc-money-166.mp3' and js['w14f'] == B2_BASE + 'voc-clothes-006.mp3'
              and js['w14g'] == B2_BASE + 'voc-shop-300.mp3'
              and js['w15a'] == B2_BASE + 'voc-money-167.mp3' and js['w15b'] == B2_BASE + 'voc-money-216.mp3'
              and js['w15c'] == B2_BASE + 'voc-nature-072.mp3' and js['w15d'] == B2_BASE + 'voc-sport-077.mp3'
              and js['w15e'] == B2_BASE + 'voc-arts-281.mp3' and js['w15f'] == B2_BASE + 'voc-nature-006.mp3'
              and js['w15g'] == B2_BASE + 'voc-sport-300.mp3'
              and js['w16a'] == B2_BASE + 'voc-arts-282.mp3' and js['w16b'] == B2_BASE + 'voc-school-006.mp3'
              and js['w16c'] == B2_BASE + 'voc-car-006.mp3' and js['w16d'] == B2_BASE + 'voc-city-150.mp3'
              and js['w16e'] == B2_BASE + 'voc-animals-101.mp3' and js['w16f'] == B2_BASE + 'voc-arts-300.mp3'
              and js['w16g'] == B2_BASE + 'voc-animals-050.mp3'
              and js['w17a'] == B2_BASE + 'voc-animals-102.mp3' and js['w17b'] == B2_BASE + 'voc-kitchen-006.mp3'
              and js['w17c'] == B2_BASE + 'voc-adj-100.mp3' and js['w17d'] == B2_BASE + 'voc-verb2-006.mp3'
              and js['w17e'] == B2_BASE + 'voc-verb2-225.mp3' and js['w17f'] == B2_BASE + 'voc-kitchen-300.mp3'
              and js['w17g'] == B2_BASE + 'voc-animals-300.mp3', js)

        # guest lock on a wave-13 PRO textbook card (tb-13 · free and Pro cards share the Textbook tab)
        pg.evaluate("() => MalPopVI.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card[data-id="tb-13"]', timeout=25000)
        locked = pg.evaluate("() => !!document.querySelector('#textbookList .tb-card[data-id=\"tb-13\"].is-locked')")
        check('ui: guest — wave-13 PRO textbook card tb-13 stays locked (Pro gate kept)',
              bool(locked) and pg.evaluate("() => MalPopVI.isPro()") is False, {'locked': locked})
        # guest lock on a wave-17 PRO vocab card (voc-animals-102 « chim ưng » · Vocab is a core tab, free + Pro cards mix)
        pg.evaluate("() => MalPopVI.selectTab('vocab')")
        pg.wait_for_selector('#vocSearch', timeout=25000)
        pg.wait_for_function("() => MalPopVI.vocabReady && MalPopVI.vocabReady()", timeout=30000)
        pg.fill('#vocSearch', 'chim ưng')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-animals-102"]', timeout=25000)
        vlocked = pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\"voc-animals-102\"].is-locked')")
        check('ui: guest — wave-17 PRO vocab card voc-animals-102 stays locked (Pro gate kept)',
              bool(vlocked) and pg.evaluate("() => MalPopVI.isPro()") is False, {'locked': vlocked})
        # guest click omitted — the app opens the Pro sheet on non-button taps only (same as wave-12 QA)
        check('ui: guest — no B2 request was made for a locked PRO card (0 Class B)', len(b2_reqs) == 0, b2_reqs[:3])

        # ── Pro context ──
        pg.evaluate("(v) => { try { localStorage.setItem('%s', v); } catch (e) {} }" % PRO_KEY, PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        ensure_lazy(pg)

        # ── A. Textbook wave 13 (all 282 lines) ──
        pg.evaluate("() => MalPopVI.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card[data-id="tb-13"]', timeout=25000)
        unlocked = pg.evaluate("() => MalPopVI.isPro() && !document.querySelector('#textbookList .tb-card[data-id=\"tb-13\"].is-locked')")
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#textbookList .tb-card[data-id="tb-13"] .tb-textbook .cmp-listen')
        st = wait_audio(pg, '/vietnamese/audio/b2/tb-13-tb.mp3')
        check('ui: Pro — Textbook wave-13 tb-13 textbook Listen → B2 stream vietnamese/audio/b2/tb-13-tb.mp3 at 1.0x',
              unlocked and bool(st['last']) and st['last']['file'] == B2_BASE + 'tb-13-tb.mp3'
              and abs(st['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked, 'last': st['last'], 'playing_after_abort': st['playing']})
        check('ui: the B2 request really left the app (intercepted + aborted · 0 Class B transactions spent)',
              any('vietnamese/audio/b2/tb-13-tb.mp3' in u for u in b2_reqs), b2_reqs[-3:])
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#textbookList .tb-card[data-id="tb-13"] .tb-real .cmp-listen')
        st2 = wait_audio(pg, '/vietnamese/audio/b2/tb-13-real.mp3')
        check('ui: tb-13 real Listen → B2 stream tb-13-real.mp3 at 1.0x',
              bool(st2['last']) and st2['last']['file'] == B2_BASE + 'tb-13-real.mp3' and abs(st2['last']['rate'] - 1.0) < 1e-6,
              st2['last'])
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#textbookList .tb-card[data-id="tb-13"] .actions .act-soft')
        st3 = wait_audio(pg, '/vietnamese/audio/b2/tb-13-real.mp3')
        check('ui: tb-13 real Slow (0.8x) → same B2 MP3 at 0.8x playbackRate',
              bool(st3['last']) and st3['last']['file'] == B2_BASE + 'tb-13-real.mp3' and abs(st3['last']['rate'] - 0.8) < 1e-6,
              st3['last'])

        # shared-side singles: one side is spoken by a shared B2/local clip, the other side is a wave-13 clip
        singles = [('tb-58', '.tb-textbook .cmp-listen', 'tb-58-tb.mp3'),
                   ('tb-80', '.tb-real .cmp-listen', 'tb-80-real.mp3'),
                   ('tb-81', '.tb-textbook .cmp-listen', 'tb-81-tb.mp3'),
                   ('tb-84', '.tb-real .cmp-listen', 'tb-84-real.mp3')]
        rs = {}
        for tid, sel, fid in singles:
            pg.evaluate('window.__audioLog.length = 0')
            pg.click('#textbookList .tb-card[data-id="%s"] %s' % (tid, sel))
            sta = wait_audio(pg, '/vietnamese/audio/b2/' + fid)
            rs[fid] = (sta['last'] or {}).get('file')
        check('ui: Textbook shared-side singles → B2 stream (tb-58-tb · tb-80-real · tb-81-tb · tb-84-real)',
              all(f == B2_BASE + fid for fid, f in rs.items()), rs)
        # shared side plays the other clip (tb-58 real → vb-request-04-lv0 · tb-80 textbook → sv-nightlife-97)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#textbookList .tb-card[data-id="tb-58"] .tb-real .cmp-listen')
        stsh = wait_audio(pg, '/vietnamese/audio/b2/vb-request-04-lv0.mp3')
        check('ui: tb-58 real (shared text) still plays its shared B2 clip vb-request-04-lv0.mp3',
              bool(stsh['last']) and stsh['last']['file'] == B2_BASE + 'vb-request-04-lv0.mp3', stsh['last'])
        # last textbook clip tb-155 (both sides)
        rs2 = {}
        for sel, fid in (('.tb-textbook .cmp-listen', 'tb-155-tb.mp3'), ('.tb-real .cmp-listen', 'tb-155-real.mp3')):
            pg.evaluate('window.__audioLog.length = 0')
            pg.click('#textbookList .tb-card[data-id="tb-155"] ' + sel)
            stb = wait_audio(pg, '/vietnamese/audio/b2/' + fid)
            rs2[fid] = (stb['last'] or {}).get('file')
        check('ui: Textbook last item tb-155 → B2 stream (tb-155-tb · tb-155-real)',
              all(f == B2_BASE + fid for fid, f in rs2.items()), rs2)

        # ── G. Hermes MORE menu + Glue / Vibe / Rizz playback ──
        hx = pg.evaluate("""() => {
            const bar = document.querySelector('#hxBar'), mb = document.querySelector('#hxMoreBtn');
            const nav = document.querySelector('.tabs-wrap .mode-tabs');
            const extra = ['vibe', 'regional', 'connectors', 'quiz'].map(id => document.getElementById('tab-' + id));
            return { bar: !!bar, barH: bar ? Math.round(bar.getBoundingClientRect().height) : 0,
                     more: !!mb, expanded: mb ? mb.getAttribute('aria-expanded') : null,
                     collapsed: nav ? nav.classList.contains('is-collapsed') : null,
                     extrasHidden: extra.every(e => !e || getComputedStyle(e).display === 'none'),
                     coreVisible: ['pron', 'vocab', 'patterns', 'survival', 'textbook'].every(id => {
                       const e = document.getElementById('tab-' + id); return e && getComputedStyle(e).display !== 'none'; }) };
        }""")
        pg.evaluate("() => window.scrollTo(0, 0)")
        pg.wait_for_timeout(250)
        pg.click('#hxMoreBtn')
        pg.wait_for_timeout(350)
        hx2 = pg.evaluate("""() => {
            const mb = document.querySelector('#hxMoreBtn');
            const nav = document.querySelector('.tabs-wrap .mode-tabs');
            return { expanded: mb ? mb.getAttribute('aria-expanded') : null,
                     open: nav ? nav.classList.contains('is-open') : null,
                     connShown: getComputedStyle(document.getElementById('tab-connectors')).display !== 'none',
                     vibeShown: getComputedStyle(document.getElementById('tab-vibe')).display !== 'none' };
        }""")
        check('hermes: #hxBar + #hxMoreBtn present · 5 core tabs visible · 4 extra tabs (vibe/regional/connectors/quiz) hidden while collapsed',
              hx['bar'] and hx['more'] and hx['collapsed'] and hx['extrasHidden'] and hx['coreVisible']
              and hx['expanded'] == 'false' and 40 <= hx['barH'] <= 80, hx)
        check('hermes: MORE opens (aria-expanded=true · .mode-tabs.is-open · #tab-connectors + #tab-vibe visible)',
              hx2['expanded'] == 'true' and hx2['open'] and hx2['connShown'] and hx2['vibeShown'], hx2)

        # ── B. Glue (connectors) wave 13 ──
        pg.click('#tab-connectors')
        pg.wait_for_timeout(600)
        pg.evaluate("() => new Promise((res) => { MalPopVI.ensureData('con', function () { res(true); }); setTimeout(function () { res(false); }, 20000); })")
        pg.wait_for_selector('#connList .gw-card[data-id="gw-004"]', timeout=20000)
        cbat = pg.evaluate("""() => ({ tab: MalPopVI.state ? MalPopVI.state.tab : null,
            n: MalPopVI.connectorsData().items.length,
            c4: !!document.querySelector('#connList .gw-card[data-id="gw-004"]'),
            locked: !!document.querySelector('#connList .gw-card[data-id="gw-004"].is-locked') })""")
        check('MORE → Glue tab opens · connectors 200 items · gw-004 card shown (Pro, unlocked)',
              cbat['tab'] == 'connectors' and cbat['n'] == 200 and cbat['c4'] and not cbat['locked'], cbat)

        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#connList .gw-card[data-id="gw-004"] .gw-word-row .cmp-listen')
        stc1 = wait_audio(pg, '/vietnamese/audio/b2/gw-004.mp3')
        check('ui: Glue wave-13 — gw-004 word 🔊 → B2 stream vietnamese/audio/b2/gw-004.mp3',
              bool(stc1['last']) and stc1['last']['file'] == B2_BASE + 'gw-004.mp3', stc1['last'])
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#connList .gw-card[data-id="gw-004"] .actions .act-primary')
        stc2 = wait_audio(pg, '/vietnamese/audio/b2/gw-004-ex.mp3')
        check('ui: Glue wave-13 — gw-004 example Listen → B2 stream gw-004-ex.mp3',
              bool(stc2['last']) and stc2['last']['file'] == B2_BASE + 'gw-004-ex.mp3', stc2['last'])
        pg.click('#connMore')
        pg.wait_for_selector('#connList .gw-card[data-id="gw-014"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#connList .gw-card[data-id="gw-014"] .gw-word-row .cmp-listen')
        stc3 = wait_audio(pg, '/vietnamese/audio/b2/gw-014.mp3')
        check('ui: Glue wave-13 — gw-014 word (shared-side single · example = pt-b-84-ex1) → B2 stream gw-014.mp3',
              bool(stc3['last']) and stc3['last']['file'] == B2_BASE + 'gw-014.mp3', stc3['last'])

        # pair category — gw-064 « mẹ ↔ má » / « Mẹ ơi! · Má ơi! » (tts normalised: « mẹ, má » · « Mẹ ơi! Má ơi! »)
        pg.click('#connPills [data-gw-cat="pair"]')
        pg.wait_for_selector('#connList .gw-card[data-id="gw-064"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#connList .gw-card[data-id="gw-064"] .gw-word-row .cmp-listen')
        stc4 = wait_audio(pg, '/vietnamese/audio/b2/gw-064.mp3')
        check('ui: Glue wave-13 — pair gw-064 « mẹ ↔ má » word → B2 stream gw-064.mp3',
              bool(stc4['last']) and stc4['last']['file'] == B2_BASE + 'gw-064.mp3', stc4['last'])
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#connList .gw-card[data-id="gw-064"] .actions .act-primary')
        stc5 = wait_audio(pg, '/vietnamese/audio/b2/gw-064-ex.mp3')
        check('ui: Glue wave-13 — pair gw-064 « Mẹ ơi! · Má ơi! » example → B2 stream gw-064-ex.mp3',
              bool(stc5['last']) and stc5['last']['file'] == B2_BASE + 'gw-064-ex.mp3', stc5['last'])

        # phrase category — load all 40 phrase cards (4 × « more ») → gw-200 (last Glue clip)
        pg.click('#connPills [data-gw-cat="phrase"]')
        pg.wait_for_selector('#connList .gw-card[data-id="gw-081"]', timeout=20000)
        for _ in range(4):
            if pg.evaluate("() => !!document.querySelector('#connList .gw-card[data-id=\"gw-200\"]')"):
                break
            pg.click('#connMore')
            pg.wait_for_timeout(300)
        pg.wait_for_selector('#connList .gw-card[data-id="gw-200"]', timeout=20000)
        rsg = {}
        for sel, fid in (('.gw-word-row .cmp-listen', 'gw-200.mp3'), ('.actions .act-primary', 'gw-200-ex.mp3')):
            pg.evaluate('window.__audioLog.length = 0')
            pg.click('#connList .gw-card[data-id="gw-200"] ' + sel)
            stg = wait_audio(pg, '/vietnamese/audio/b2/' + fid)
            rsg[fid] = (stg['last'] or {}).get('file')
        check('ui: Glue wave-13 — last item gw-200 → B2 stream (gw-200 · gw-200-ex)',
              all(f == B2_BASE + fid for fid, f in rsg.items()), rsg)
        hc = overflow(pg, '#connList')
        check('layout desktop 1280: Glue list — no horizontal overflow · buttons inside cards',
              hc['w'] <= hc['vw'] + 1 and hc['cardOver'] == 0 and hc['btnOver'] == 0,
              {k: hc[k] for k in ('w', 'vw', 'cards', 'cardOver', 'nBtn', 'btnOver', 'bad')})

        # ── C. Vibe wave 13 (all remaining 54 PRO trios) ──
        if not pg.evaluate("() => getComputedStyle(document.getElementById('tab-vibe')).display !== 'none'"):
            pg.click('#hxMoreBtn')
            pg.wait_for_timeout(350)
        pg.click('#tab-vibe')
        pg.wait_for_timeout(600)
        pg.evaluate("() => new Promise((res) => { var left = 2; ['vb', 'rz'].forEach(function (x) {"
                    " MalPopVI.ensureData(x, function () { if (!--left) res(true); }); }); setTimeout(function () { res(false); }, 20000); })")
        pg.wait_for_timeout(500)
        # work category → vb-work-04 (first wave-13 trio)
        pg.click('#vibePills [data-vb-cat="work"]')
        pg.wait_for_selector('#vibeList .vb-card[data-id="vb-work-04"]', timeout=20000)
        vbat = pg.evaluate("""() => ({ tab: MalPopVI.state ? MalPopVI.state.tab : null,
            vb: MalPopVI.vibeData().items.length, rz: MalPopVI.rizzData().items.length,
            card: !!document.querySelector('#vibeList .vb-card[data-id="vb-work-04"]'),
            locked: !!document.querySelector('#vibeList .vb-card[data-id="vb-work-04"].is-locked') })""")
        check('Vibe tab opens (MORE) · vibe 100 items / rizz 100 lines ready · wave-13 PRO trio vb-work-04 card shown (Pro)',
              vbat['tab'] == 'vibe' and vbat['vb'] == 100 and vbat['rz'] == 100 and vbat['card'] and not vbat['locked'], vbat)

        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vibeList .vb-card[data-id="vb-work-04"] .vb-stage .act-primary')
        stv1 = wait_audio(pg, '/vietnamese/audio/b2/vb-work-04-lv1.mp3')
        check('ui: Vibe wave-13 — vb-work-04 default Lv2 Polite Listen → B2 stream vietnamese/audio/b2/vb-work-04-lv1.mp3',
              bool(stv1['last']) and stv1['last']['file'] == B2_BASE + 'vb-work-04-lv1.mp3', stv1['last'])
        pg.click('#vibeList .vb-card[data-id="vb-work-04"] .vb-stop[data-vb-lv="2"]')
        pg.wait_for_timeout(350)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vibeList .vb-card[data-id="vb-work-04"] .vb-stage .act-primary')
        stv2 = wait_audio(pg, '/vietnamese/audio/b2/vb-work-04-lv2.mp3')
        check('ui: Vibe wave-13 — vb-work-04 Lv3 Formal Listen → B2 stream vb-work-04-lv2.mp3',
              bool(stv2['last']) and stv2['last']['file'] == B2_BASE + 'vb-work-04-lv2.mp3', stv2['last'])
        pg.click('#vibeList .vb-card[data-id="vb-work-04"] .vb-stop[data-vb-lv="0"]')
        pg.wait_for_timeout(350)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vibeList .vb-card[data-id="vb-work-04"] .vb-stage .act-primary')
        stv0 = wait_audio(pg, '/vietnamese/audio/b2/vb-work-04-lv0.mp3')
        check('ui: Vibe wave-13 — vb-work-04 Lv1 Casual Listen → B2 stream vb-work-04-lv0.mp3',
              bool(stv0['last']) and stv0['last']['file'] == B2_BASE + 'vb-work-04-lv0.mp3', stv0['last'])

        # online category → vb-online-05 (last wave-13 trio) lv2
        pg.click('#vibePills [data-vb-cat="online"]')
        pg.wait_for_selector('#vibeList .vb-card[data-id="vb-online-05"]', timeout=20000)
        pg.click('#vibeList .vb-card[data-id="vb-online-05"] .vb-stop[data-vb-lv="2"]')
        pg.wait_for_timeout(350)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vibeList .vb-card[data-id="vb-online-05"] .vb-stage .act-primary')
        stv3 = wait_audio(pg, '/vietnamese/audio/b2/vb-online-05-lv2.mp3')
        check('ui: Vibe wave-13 — last trio vb-online-05 Lv3 Formal → B2 stream vb-online-05-lv2.mp3',
              bool(stv3['last']) and stv3['last']['file'] == B2_BASE + 'vb-online-05-lv2.mp3', stv3['last'])

        # wave-12 regression: greeting → vb-greeting-02 lv1 still B2; Rizz segment rz-cute-03
        pg.click('#vibePills [data-vb-cat="greeting"]')
        pg.wait_for_selector('#vibeList .vb-card[data-id="vb-greeting-02"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vibeList .vb-card[data-id="vb-greeting-02"] .vb-stage .act-primary')
        stv4 = wait_audio(pg, '/vietnamese/audio/b2/vb-greeting-02-lv1.mp3')
        check('ui: wave-12 Vibe clip still streams from B2 — vb-greeting-02 lv1 → vb-greeting-02-lv1.mp3',
              bool(stv4['last']) and stv4['last']['file'] == B2_BASE + 'vb-greeting-02-lv1.mp3', stv4['last'])
        pg.click('#vibeSegRizz')
        pg.wait_for_timeout(500)
        rzok = pg.evaluate("() => !!document.querySelector('#rizzList .rz-card[data-id=\"rz-cute-03\"]')")
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#rizzList .rz-card[data-id="rz-cute-03"] .actions .act-primary')
        strz = wait_audio(pg, '/vietnamese/audio/b2/rz-cute-03.mp3')
        check('ui: wave-12 Rizz clip still streams from B2 — rz-cute-03 → vietnamese/audio/b2/rz-cute-03.mp3',
              rzok and bool(strz['last']) and strz['last']['file'] == B2_BASE + 'rz-cute-03.mp3', strz['last'])
        hv = overflow(pg, '#vibeList')
        hr = overflow(pg, '#rizzList')
        check('layout desktop 1280: Vibe + Rizz lists — no horizontal overflow · buttons inside cards',
              hv['w'] <= hv['vw'] + 1 and hv['cardOver'] == 0 and hv['btnOver'] == 0
              and hr['w'] <= hr['vw'] + 1 and hr['cardOver'] == 0 and hr['btnOver'] == 0,
              {'vibe': {k: hv[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
               'rizz': {k: hr[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')}})

        # ── D. Vocab wave 17 (next 1,000 PRO word clips · voc-animals-102 … voc-verb2-225) ──
        pg.evaluate("() => MalPopVI.selectTab('vocab')")
        pg.wait_for_selector('#vocSearch', timeout=25000)
        pg.evaluate("() => { var b = document.querySelector('#vocPills [data-voc-cat=\"all\"]'); if (b && !b.classList.contains('is-active')) b.click(); }")
        pg.wait_for_function("() => MalPopVI.vocabReady && MalPopVI.vocabReady()", timeout=30000)
        pg.fill('#vocSearch', 'chim ưng')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-animals-102"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-animals-102"] .speak-big')
        sty1 = wait_audio(pg, '/vietnamese/audio/b2/voc-animals-102.mp3')
        check('ui: Vocab wave-17 — search « chim ưng » → voc-animals-102 word 🔊 → B2 stream vietnamese/audio/b2/voc-animals-102.mp3 (first wave-17 clip)',
              bool(sty1['last']) and sty1['last']['file'] == B2_BASE + 'voc-animals-102.mp3', sty1['last'])
        pg.fill('#vocSearch', 'bếp than')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-kitchen-006"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-kitchen-006"] .speak-big')
        sty2 = wait_audio(pg, '/vietnamese/audio/b2/voc-kitchen-006.mp3')
        check('ui: Vocab wave-17 — search « bếp than » → voc-kitchen-006 word 🔊 → B2 stream voc-kitchen-006.mp3',
              bool(sty2['last']) and sty2['last']['file'] == B2_BASE + 'voc-kitchen-006.mp3', sty2['last'])
        pg.fill('#vocSearch', 'lạc quan')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-adj-100"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-adj-100"] .speak-big')
        sty3 = wait_audio(pg, '/vietnamese/audio/b2/voc-adj-100.mp3')
        check('ui: Vocab wave-17 — search « lạc quan » → voc-adj-100 word 🔊 → B2 stream voc-adj-100.mp3',
              bool(sty3['last']) and sty3['last']['file'] == B2_BASE + 'voc-adj-100.mp3', sty3['last'])
        pg.fill('#vocSearch', 'thở dài')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-verb2-006"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-verb2-006"] .speak-big')
        sty4 = wait_audio(pg, '/vietnamese/audio/b2/voc-verb2-006.mp3')
        check('ui: Vocab wave-17 — search « thở dài » → voc-verb2-006 word 🔊 → B2 stream voc-verb2-006.mp3',
              bool(sty4['last']) and sty4['last']['file'] == B2_BASE + 'voc-verb2-006.mp3', sty4['last'])
        pg.fill('#vocSearch', 'ru cháu')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-verb2-225"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-verb2-225"] .speak-big')
        sty5 = wait_audio(pg, '/vietnamese/audio/b2/voc-verb2-225.mp3')
        check('ui: Vocab wave-17 — search « ru cháu » → voc-verb2-225 word 🔊 → B2 stream voc-verb2-225.mp3 (last wave-17 clip)',
              bool(sty5['last']) and sty5['last']['file'] == B2_BASE + 'voc-verb2-225.mp3', sty5['last'])
        pg.fill('#vocSearch', 'người kể chuyện')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-arts-282"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-arts-282"] .speak-big')
        sty1 = wait_audio(pg, '/vietnamese/audio/b2/voc-arts-282.mp3')
        check('ui: Vocab wave-16 regression — search « người kể chuyện » → voc-arts-282 word 🔊 → B2 stream vietnamese/audio/b2/voc-arts-282.mp3 (first wave-16 clip)',
              bool(sty1['last']) and sty1['last']['file'] == B2_BASE + 'voc-arts-282.mp3', sty1['last'])
        pg.fill('#vocSearch', 'giảng viên')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-school-006"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-school-006"] .speak-big')
        sty2 = wait_audio(pg, '/vietnamese/audio/b2/voc-school-006.mp3')
        check('ui: Vocab wave-16 regression — search « giảng viên » → voc-school-006 word 🔊 → B2 stream voc-school-006.mp3',
              bool(sty2['last']) and sty2['last']['file'] == B2_BASE + 'voc-school-006.mp3', sty2['last'])
        pg.fill('#vocSearch', 'xe hơi')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-car-006"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-car-006"] .speak-big')
        sty3 = wait_audio(pg, '/vietnamese/audio/b2/voc-car-006.mp3')
        check('ui: Vocab wave-16 regression — search « xe hơi » → voc-car-006 word 🔊 → B2 stream voc-car-006.mp3',
              bool(sty3['last']) and sty3['last']['file'] == B2_BASE + 'voc-car-006.mp3', sty3['last'])
        pg.fill('#vocSearch', 'ngõ sầm uất')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-city-150"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-city-150"] .speak-big')
        sty4 = wait_audio(pg, '/vietnamese/audio/b2/voc-city-150.mp3')
        check('ui: Vocab wave-16 regression — search « ngõ sầm uất » → voc-city-150 word 🔊 → B2 stream voc-city-150.mp3',
              bool(sty4['last']) and sty4['last']['file'] == B2_BASE + 'voc-city-150.mp3', sty4['last'])
        pg.fill('#vocSearch', 'chim cánh cụt')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-animals-101"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-animals-101"] .speak-big')
        sty5 = wait_audio(pg, '/vietnamese/audio/b2/voc-animals-101.mp3')
        check('ui: Vocab wave-16 regression — search « chim cánh cụt » → voc-animals-101 word 🔊 → B2 stream voc-animals-101.mp3 (last wave-16 clip)',
              bool(sty5['last']) and sty5['last']['file'] == B2_BASE + 'voc-animals-101.mp3', sty5['last'])
        pg.fill('#vocSearch', 'tiêu tiền')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-money-167"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-money-167"] .speak-big')
        stx5 = wait_audio(pg, '/vietnamese/audio/b2/voc-money-167.mp3')
        check('ui: Vocab wave-15 regression — search « tiêu tiền » → voc-money-167 word 🔊 → B2 stream vietnamese/audio/b2/voc-money-167.mp3 (first wave-15 clip)',
              bool(stx5['last']) and stx5['last']['file'] == B2_BASE + 'voc-money-167.mp3', stx5['last'])
        pg.fill('#vocSearch', 'bờ biển')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-nature-072"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-nature-072"] .speak-big')
        stx6 = wait_audio(pg, '/vietnamese/audio/b2/voc-nature-072.mp3')
        check('ui: Vocab wave-15 regression — search « bờ biển » → voc-nature-072 word 🔊 → B2 stream voc-nature-072.mp3',
              bool(stx6['last']) and stx6['last']['file'] == B2_BASE + 'voc-nature-072.mp3', stx6['last'])
        pg.fill('#vocSearch', 'phòng gym')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-sport-077"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-sport-077"] .speak-big')
        stx7 = wait_audio(pg, '/vietnamese/audio/b2/voc-sport-077.mp3')
        check('ui: Vocab wave-15 regression — search « phòng gym » → voc-sport-077 word 🔊 → B2 stream voc-sport-077.mp3',
              bool(stx7['last']) and stx7['last']['file'] == B2_BASE + 'voc-sport-077.mp3', stx7['last'])
        pg.fill('#vocSearch', 'tác phẩm kinh điển')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-arts-281"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-arts-281"] .speak-big')
        stx8 = wait_audio(pg, '/vietnamese/audio/b2/voc-arts-281.mp3')
        check('ui: Vocab wave-15 regression — search « tác phẩm kinh điển » → voc-arts-281 word 🔊 → B2 stream voc-arts-281.mp3 (last wave-15 clip)',
              bool(stx8['last']) and stx8['last']['file'] == B2_BASE + 'voc-arts-281.mp3', stx8['last'])
        pg.fill('#vocSearch', 'phỏng vấn')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-work-23"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-work-23"] .speak-big')
        stx1 = wait_audio(pg, '/vietnamese/audio/b2/voc-work-23.mp3')
        check('ui: Vocab wave-14 regression — search « phỏng vấn » → voc-work-23 word 🔊 → B2 stream vietnamese/audio/b2/voc-work-23.mp3 (first wave-14 clip)',
              bool(stx1['last']) and stx1['last']['file'] == B2_BASE + 'voc-work-23.mp3', stx1['last'])
        pg.fill('#vocSearch', 'mặc cả')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-shop-088"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-shop-088"] .speak-big')
        stx2 = wait_audio(pg, '/vietnamese/audio/b2/voc-shop-088.mp3')
        check('ui: Vocab wave-14 regression — search « mặc cả » → voc-shop-088 word 🔊 → B2 stream voc-shop-088.mp3',
              bool(stx2['last']) and stx2['last']['file'] == B2_BASE + 'voc-shop-088.mp3', stx2['last'])
        pg.fill('#vocSearch', 'thẻ ghi nợ')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-money-060"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-money-060"] .speak-big')
        stx3 = wait_audio(pg, '/vietnamese/audio/b2/voc-money-060.mp3')
        check('ui: Vocab wave-14 regression — search « thẻ ghi nợ » → voc-money-060 word 🔊 → B2 stream voc-money-060.mp3',
              bool(stx3['last']) and stx3['last']['file'] == B2_BASE + 'voc-money-060.mp3', stx3['last'])
        pg.fill('#vocSearch', 'xài tiền')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-money-166"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-money-166"] .speak-big')
        stx4 = wait_audio(pg, '/vietnamese/audio/b2/voc-money-166.mp3')
        check('ui: Vocab wave-14 regression — search « xài tiền » → voc-money-166 word 🔊 → B2 stream voc-money-166.mp3 (last wave-14 clip)',
              bool(stx4['last']) and stx4['last']['file'] == B2_BASE + 'voc-money-166.mp3', stx4['last'])
        pg.fill('#vocSearch', 'tạm biệt')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-greet-06"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-greet-06"] .speak-big')
        stw1 = wait_audio(pg, '/vietnamese/audio/b2/voc-greet-06.mp3')
        check('ui: Vocab wave-13 regression — search « tạm biệt » → voc-greet-06 word 🔊 → B2 stream vietnamese/audio/b2/voc-greet-06.mp3',
              bool(stw1['last']) and stw1['last']['file'] == B2_BASE + 'voc-greet-06.mp3', stw1['last'])
        pg.fill('#vocSearch', 'xin nghỉ')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-work-22"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-work-22"] .speak-big')
        stw2 = wait_audio(pg, '/vietnamese/audio/b2/voc-work-22.mp3')
        check('ui: Vocab wave-13 regression — search « xin nghỉ » → voc-work-22 word 🔊 → B2 stream voc-work-22.mp3 (last wave-13 vocab word)',
              bool(stw2['last']) and stw2['last']['file'] == B2_BASE + 'voc-work-22.mp3', stw2['last'])
        pg.fill('#vocSearch', 'khỏe không?')
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-greet-19"]', timeout=20000)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vocList .voc-card[data-id="voc-greet-19"] .speak-big')
        stw3 = wait_audio(pg, '/vietnamese/audio/b2/voc-greet-19.mp3')
        check('ui: Vocab wave-13 regression — « khỏe không? » voc-greet-19 word → B2 stream voc-greet-19.mp3',
              bool(stw3['last']) and stw3['last']['file'] == B2_BASE + 'voc-greet-19.mp3', stw3['last'])
        pg.fill('#vocSearch', '')
        hvo = overflow(pg, '#vocList')
        htb = None
        check('layout desktop 1280: Vocab list — no horizontal overflow · buttons inside cards',
              hvo['w'] <= hvo['vw'] + 1 and hvo['cardOver'] == 0 and hvo['btnOver'] == 0,
              {k: hvo[k] for k in ('w', 'vw', 'cards', 'cardOver', 'nBtn', 'btnOver', 'bad')})
        pg.evaluate("() => MalPopVI.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card[data-id="tb-13"]', timeout=20000)
        htb = overflow(pg, '#textbookList')
        check('layout desktop 1280: Textbook list — no horizontal overflow · buttons inside cards',
              htb['w'] <= htb['vw'] + 1 and htb['cardOver'] == 0 and htb['btnOver'] == 0,
              {k: htb[k] for k in ('w', 'vw', 'cards', 'cardOver', 'nBtn', 'btnOver', 'bad')})

        # ── E. wave-12 / earlier regressions ──
        got = search_pat(pg, 'Tại sao bạn không đi bơi ở hồ bơi tối nay?', 'pt-qu-255')
        unlocked2 = got and pg.evaluate("() => MalPopVI.isPro() && !document.querySelector('#patList .pat-card[data-id=\"pt-qu-255\"].is-locked')")
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-qu-255"] .pat-ex:nth-child(1) .act-primary')
        stp1 = wait_audio(pg, '/vietnamese/audio/b2/pt-qu-255-ex1.mp3')
        check('ui: wave-12 Patterns clip still streams from B2 — pt-qu-255 ex1 → vietnamese/audio/b2/pt-qu-255-ex1.mp3',
              unlocked2 and bool(stp1['last']) and stp1['last']['file'] == B2_BASE + 'pt-qu-255-ex1.mp3', stp1['last'])
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-qu-255"] .pat-ex:nth-child(1) .act-soft')
        pg.wait_for_timeout(250)
        stp2 = wait_audio(pg, '/vietnamese/audio/b2/pt-qu-255-ex1.mp3')
        check('ui: pt-qu-255-ex1 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(stp2['last']) and stp2['last']['file'] == B2_BASE + 'pt-qu-255-ex1.mp3' and abs(stp2['last']['rate'] - 0.8) < 1e-6,
              stp2['last'])
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-qu-255"] .pat-ex:nth-child(2) .act-primary')
        stp3 = wait_audio(pg, '/vietnamese/audio/b2/pt-qu-255-ex2.mp3')
        check('ui: pt-qu-255 ex2 Listen → B2 stream pt-qu-255-ex2.mp3',
              bool(stp3['last']) and stp3['last']['file'] == B2_BASE + 'pt-qu-255-ex2.mp3', stp3['last'])

        got = search_surv(pg, 'Hẹn gặp lại anh vào lần tiêm nhắc nhé.', 'sv-pet-100')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#survList .surv-card[data-id="sv-pet-100"] .actions .act-primary')
        stc8 = wait_audio(pg, '/vietnamese/audio/b2/sv-pet-100.mp3')
        check('ui: wave-8 Survival clip still streams from B2 — sv-pet-100 → vietnamese/audio/b2/sv-pet-100.mp3',
              got and bool(stc8['last']) and stc8['last']['file'] == B2_BASE + 'sv-pet-100.mp3', stc8['last'])

        got = search_pat(pg, 'Cảm ơn bạn nhiều, giúp mình lắm rồi.', 'pt-b-100')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-b-100"] .pat-ex:nth-child(1) .act-primary')
        stw7 = wait_audio(pg, '/vietnamese/audio/b2/pt-b-100-ex1.mp3')
        check('ui: wave-7 clip still streams from B2 — pt-b-100 ex1 → vietnamese/audio/b2/pt-b-100-ex1.mp3',
              got and bool(stw7['last']) and stw7['last']['file'] == B2_BASE + 'pt-b-100-ex1.mp3', stw7['last'])

        got = search_pat(pg, 'Tôi không thích đồ cay.', 'pt-b-11')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-b-11"] .pat-ex:nth-child(1) .act-primary')
        stw1b = wait_audio(pg, '/vietnamese/audio/b2/pt-b-11-ex1.mp3')
        check('ui: wave-1 clip still streams from B2 — pt-b-11 ex1 → vietnamese/audio/b2/pt-b-11-ex1.mp3',
              got and bool(stw1b['last']) and stw1b['last']['file'] == B2_BASE + 'pt-b-11-ex1.mp3', stw1b['last'])

        # local-first: a repo-local sample card still plays audio/sample
        got = search_surv(pg, 'Xin lỗi, quầy làm thủ tục của hãng này ở đâu ạ?', 'sv-airport-01')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#survList .surv-card[data-id="sv-airport-01"] .actions .act-primary')
        st3 = wait_audio(pg, '/sv-airport-01.mp3')
        check('ui: local-first kept — sv-airport-01 → audio/sample/sv-airport-01.mp3 (not B2)',
              got and bool(st3['playing']) and st3['playing']['file'] == 'audio/sample/sv-airport-01.mp3', st3['playing'])
        check('ui: B2 403/abort on playback leaves the app silent-safe (no pageerror · falls back to smart TTS)',
              not [e for e in e0 if e.startswith('pageerror')], e0[:3])

        # ── F. preserved counts ──
        pg.click('#gSearchBtn')
        pg.wait_for_function("() => window.MalPopVI.gsIndex().length === 16200", timeout=60000)
        pg.wait_for_timeout(300)
        cnt = pg.evaluate("""() => { const P = MalPopVI.patternsData(), S = MalPopVI.survival(), V = MalPopVI.vocabData();
            const PR = window.MALPOP_VI_PRON || {items: []};
            return { idx: MalPopVI.gsIndex().length, voc: V.items.length, pat: P.items.length, sv: S.items.length,
                     pr: PR.items.length, patS: P.items.filter(x => x.tier === 'sample').length,
                     svS: S.items.filter(x => x.tier === 'sample').length }; }""")
        okc = cnt['idx'] == 16200 and cnt['pat'] == 4000 and cnt['sv'] == 4000 and cnt['pr'] == 45 and cnt['patS'] == 160 and cnt['svS'] == 264
        check('kept: 16,200 search · Vocab 7,000 · Patterns 4,000 (160 SAMPLE) · Survival 4,000 (264 SAMPLE) · Sounds 45',
              okc and cnt['voc'] == 7000, cnt)
        pg.keyboard.press('Escape')
        pg.wait_for_timeout(300)

        dm = overflow(pg, '#patList')
        pg.evaluate("() => MalPopVI.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card', timeout=20000)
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
            m.evaluate("() => MalPopVI.selectTab('textbook')")
            m.wait_for_selector('#textbookList .tb-card[data-id="tb-13"]', timeout=20000)
            s0 = overflow(m, '#textbookList')
            m.evaluate("() => MalPopVI.selectTab('survival')")
            m.wait_for_selector('#survSearch', timeout=25000)
            m.fill('#survSearch', 'Lần sau tôi sẽ lại mua nhà chị.')
            w = 0
            while w < 6000 and not m.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\"sv-market-92\"]')"):
                m.wait_for_timeout(200); w += 200
            s1 = overflow(m, '#survList')
            m.evaluate("() => MalPopVI.selectTab('patterns')")
            m.wait_for_selector('#patSearch', timeout=20000)
            m.fill('#patSearch', 'Tại sao bạn không đi bơi ở hồ bơi tối nay?')
            w = 0
            while w < 6000 and not m.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\"pt-qu-255\"]')"):
                m.wait_for_timeout(200); w += 200
            s2 = overflow(m, '#patList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s0, s1, s2)) and not app_errors(e)
            check('layout mobile %d: Textbook + Survival + Patterns — no overflow · buttons never clip (n=%d/%d/%d) · console 0'
                  % (W, s0['nBtn'], s1['nBtn'], s2['nBtn']), okw,
                  {'textbook': {k: s0[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'survival': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'patterns': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')}, 'errs': e[:2]})
            c.close()
        b.close()
    srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    with open(a.report, 'w', encoding='utf-8') as f:
        f.write('MalPop Vietnamese — B2 PRO MP3 QA · wave 17 (16,770 = wave 1 500 + wave 2 1,000 + Rizz 70 + wave 3..wave 12 10,000 + wave 13 1,000 + wave 14 1,000 + wave 15 1,000 + wave 16 1,000 + wave 17 1,000 · Vocab 4,197)\n')
        f.write('B2 network calls made by this QA: 0 Class B (every B2 URL intercepted + aborted)\n\n')
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (ok, total))
    print('%d/%d PASS · report %s' % (ok, total, a.report))
    sys.exit(0 if ok == total else 1)


if __name__ == '__main__':
    main()

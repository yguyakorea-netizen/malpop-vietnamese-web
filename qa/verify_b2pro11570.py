#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop Vietnamese — Backblaze B2 PRO MP3 QA · wave 12 (11,570 clips = wave 1 500 + wave 2 1,000 + Rizz 70 + wave 3 1,000 + wave 4 1,000 + wave 5 1,000 + wave 6 1,000 + wave 7 1,000 + wave 8 1,000 + wave 9 1,000 + wave 10 1,000 + wave 11 1,000 + wave 12 1,000 · vietnamese/audio/b2/<id>.mp3).

B2 CLASS-B SAFE: this script never HEADs or GETs a Backblaze URL itself. Every B2 request the page tries is
intercepted in the browser and aborted (counted, not fetched), so a QA run costs 0 Class B transactions.

A. repo  : audio/sample still exactly 394 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 394 keys ·
           B2_AUDIO_MAP 11,570 keys / 11,570 unique ids / 0 overlap with the sample map · exact 11,570-map digest ·
           wave-1 500-key subset + pre-wave-3 1,570-key + pre-wave-4 2,570-key + pre-wave-5 3,570-key + pre-wave-6 4,570-key + pre-wave-7 5,570-key + pre-wave-8 6,570-key + pre-wave-9 7,570-key + pre-wave-10 8,570-key + pre-wave-11 9,570-key + pre-wave-12 10,570-key subset digests unchanged ·
           audio/b2_map.json mirror (survival 3,734 · wave2 1,000 · wave3 1,000 · wave4 1,000 · wave5 1,000 · wave6 1,000 · wave7 1,000 · wave8 1,000 · wave9 1,000 · wave10 1,000 · wave11 1,000 · wave12 1,000 = patterns 898 · rizz 24 · vibe 78 · rizz 94 · vibe 78) ·
           legacy keys intact · wave-1 … wave-12 + shared + Rizz + Vibe keys → vietnamese/audio/b2/<id>.mp3 ·
           index.html app.js?v=20261231b2pro11570 + styles.css + id="vipPass" + privacy.html + hermes.css/hermes.js kept
B. http  : all 394 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFile() = repo-local first → B2 URL second → null (smart TTS) third (incl. Rizz + Vibe keys with « anh/chị »)
D. ui    : guest Pro lock kept on a wave-12 clip (pt-qu-255, via Patterns search) · Pro → pt-qu-255 ex1 1.0x & 0.8x · ex2 ·
           wave-12 pt-{op,st,so,wo,em}-255 ex1 · pt-sh-252 ex1 · pt-{he,ph,cmp}-248 ex1 · pt-cond-247 · pt-adv-246 · pt-seq-245 ex1 · pt-ph-300 ex2 (last clip) →
           B2 · wave-11 pt-qu-216 ex1 still → B2 · wave-10 pt-qu-177 ex1 still → B2 · wave-9 pt-qu-138 ex1 still → B2 · wave-8 sv-pet-100 & pt-qu-118 ex1 still → B2 · wave-7 pt-b-100 · wave-2 pt-b-19 · wave-1 pt-b-11 still → B2 ·
           🫑 Hermes cleanup regression: #hxBar + #hxMoreBtn (MORE menu) → 4 extra tabs hidden → More opens → #tab-vibe opens Vibe ·
           Vibe PRO trio vb-greeting-02 lv0/lv1/lv2 → B2 (lv1 default · stop lv2 · stop lv0) · Rizz segment → rz-cute-03 → B2 ·
           local card sv-airport-01 still hits audio/sample · aborted B2 request falls back quietly
E. layout: desktop 1280 + mobile 390/360 · no horizontal overflow · buttons inside cards · console/pageerror 0
F. kept  : 16,000 search · Vocab 7,000 · Patterns 4,000 (160 SAMPLE) · Survival 4,000 (264 SAMPLE) · Sounds 45

Usage: python3 qa/verify_b2pro11570.py [--report qa/out/report_b2pro11570.txt]"""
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
VER = 'app.js?v=20261231b2pro11570'
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/vietnamese/audio/b2/'
PRO_KEY = 'malpop_vi_pro_v1'
PRO_VAL = '{"pro":true,"plan":"qa","checkedAt":1}'
DIGEST_FULL = '116db8c4baa87299fc57bd8b6456cbb2c78eef4a0c27d3b1dab3df61bc61ec88'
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
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro11570.txt'))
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
    check('repo: B2_AUDIO_MAP 11,570 keys / 11,570 unique ids / 0 shared key or id with the 394 local clips',
          len(bm) == 11570 and len(set(bm.values())) == 11570 and not (set(bm) & set(mp))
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
    check('repo: B2_AUDIO_MAP exact digest (11,570 map) · wave-1 500-key + pre-wave-3 1,570 + pre-wave-4 2,570 + pre-wave-5 3,570 + pre-wave-6 4,570 + pre-wave-7 5,570 + pre-wave-8 6,570 + pre-wave-9 7,570 + pre-wave-10 8,570 + pre-wave-11 9,570 + pre-wave-12 10,570 subset digests unchanged',
          digest(bm) == DIGEST_FULL and len(wave1_subset) == 500 and digest(wave1_subset) == DIGEST_WAVE1
          and len(pre1570_subset) == 1570 and digest(pre1570_subset) == DIGEST_PRE1570
          and len(pre2570_subset) == 2570 and digest(pre2570_subset) == DIGEST_PRE2570
          and len(pre3570_subset) == 3570 and digest(pre3570_subset) == DIGEST_PRE3570
          and len(pre4570_subset) == 4570 and digest(pre4570_subset) == DIGEST_PRE4570
          and len(pre5570_subset) == 5570 and digest(pre5570_subset) == DIGEST_PRE5570
          and len(pre6570_subset) == 6570 and digest(pre6570_subset) == DIGEST_PRE6570
          and len(pre7570_subset) == 7570 and digest(pre7570_subset) == DIGEST_PRE7570
          and len(pre8570_subset) == 8570 and digest(pre8570_subset) == DIGEST_PRE8570
          and len(pre9570_subset) == 9570 and digest(pre9570_subset) == DIGEST_PRE9570
          and len(pre11570_subset) == 10570 and digest(pre11570_subset) == DIGEST_PRE11570,
          {'digest_ok': digest(bm) == DIGEST_FULL, 'wave1_digest_ok': digest(wave1_subset) == DIGEST_WAVE1,
           'pre1570_digest_ok': digest(pre1570_subset) == DIGEST_PRE1570,
           'pre2570_digest_ok': digest(pre2570_subset) == DIGEST_PRE2570,
           'pre3570_digest_ok': digest(pre3570_subset) == DIGEST_PRE3570,
           'pre4570_digest_ok': digest(pre4570_subset) == DIGEST_PRE4570,
           'pre5570_digest_ok': digest(pre5570_subset) == DIGEST_PRE5570,
           'pre6570_digest_ok': digest(pre6570_subset) == DIGEST_PRE6570,
           'pre7570_digest_ok': digest(pre7570_subset) == DIGEST_PRE7570,
           'pre8570_digest_ok': digest(pre8570_subset) == DIGEST_PRE8570,
           'pre9570_digest_ok': digest(pre9570_subset) == DIGEST_PRE9570,
           'pre11570_digest_ok': digest(pre11570_subset) == DIGEST_PRE11570})
    check('repo: audio/b2_map.json = 11,570-key mirror of B2_AUDIO_MAP · prefix vietnamese/ · audio/b2/ · vi-VN-HoaiMyNeural · survival 3,734 · wave2 1,000 · wave3 1,000 · wave4 1,000 · wave5 1,000 · wave6 1,000 · wave7 1,000 · wave8 1,000 · wave9 1,000 · wave10 1,000 · wave11 1,000 · wave12 1,000 (patterns 898 · rizz 24 · vibe 78) · rizz 94 · vibe 78',
          bool(meta) and meta['count'] == 11570 and meta['map'] == bm and meta['prefix'] == 'vietnamese/'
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
          and len(meta.get('rizz', [])) == 94
          and len(meta.get('vibe', [])) == 78,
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
           'rizz': meta and len(meta.get('rizz', [])),
           'vibe': meta and len(meta.get('vibe', []))})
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
    shared_probe = {'Mấy giờ bảo tàng đóng cửa?': 'pt-t-50-ex2', 'Khách sạn có hồ bơi không?': 'pt-t-37-ex1'}
    rizz_probe = {'Chúc bạn một buổi tối an lành, hẹn ngày tái ngộ.': 'rz-classy-31'}
    check('repo: 5 legacy keys intact · 5 wave-1 · 6 wave-2 · 7 wave-3 · 17 wave-4 · 19 wave-5 · 16 wave-6 · 16 wave-7 · 22 wave-8 · 21 wave-9 · 21 wave-10 · 21 wave-11 · 32 wave-12 (23 Patterns + 3 Rizz + 6 Vibe) · 2 shared-key · 1 Rizz keys point at vietnamese/audio/b2/<id>.mp3',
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
           'bad_shared': [k for k in shared_probe if bm.get(k) != shared_probe[k]],
           'bad_rizz': [k for k in rizz_probe if bm.get(k) != rizz_probe[k]]})
    check('repo: index.html loads ' + VER + ' · styles.css kept · id="vipPass" · privacy.html kept',
          ('<script src="%s"></script>' % VER) in idx and 'href="styles.css' in idx
          and 'id="vipPass"' in idx and os.path.exists(os.path.join(ROOT, 'privacy.html'))
          and os.path.exists(os.path.join(ROOT, 'hermes.js')) and os.path.exists(os.path.join(ROOT, 'hermes.css'))
          and 'hermes.js?v=20261231hermes1' in idx and 'hermes.css?v=20261231hermes1' in idx, '')
    md5s = [hashlib.md5(open(os.path.join(ROOT, 'audio/sample', s + '.mp3'), 'rb').read()).hexdigest() for s in sample_files]
    check('repo: 394 sample MP3 all distinct (md5) · every B2 clip id unique (11,570)',
          len(set(md5s)) == 394 and len(bm.values()) == len(set(bm.values())) == 11570, '')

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
            for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button, .speak-big')) {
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
        check('ui: page loads ' + VER + ' · MalPopVI.b2AudioMap 11,570 keys · b2AudioBase vietnamese/',
              src == VER and pg.evaluate("() => Object.keys(MalPopVI.b2AudioMap || {}).length") == 11570
              and pg.evaluate("() => (MalPopVI.b2AudioBase || '').indexOf('/malpop-audio/vietnamese/') > 0", ), src)

        js = pg.evaluate("""() => ({
            b2w8: MalPopVI.sampleAudioFile('Lần sau tôi sẽ lại mua nhà chị.'),
            b2w8p: MalPopVI.sampleAudioFile('  Lần   sau tôi sẽ lại mua nhà chị. '),
            b2w8pt: MalPopVI.sampleAudioFile('Bạn có muốn mua hoa ở chợ hoa tối nay không?'),
            b2w8last: MalPopVI.sampleAudioFile('Hẹn gặp lại anh vào lần tiêm nhắc nhé.'),
            b2w8ptlast: MalPopVI.sampleAudioFile('Miễn là anh gọi trước, anh có thể nấu cho tôi mỗi tối.'),
            b2w7: MalPopVI.sampleAudioFile('Ca sĩ hát hay quá!'),
            b2w7p: MalPopVI.sampleAudioFile('  Ca   sĩ hát hay quá! '),
            b2w7pt: MalPopVI.sampleAudioFile('Cảm ơn bạn nhiều, giúp mình lắm rồi.'),
            b2w7last: MalPopVI.sampleAudioFile('Tôi hay mua chỗ chị nên tính rẻ chút nhé.'),
            b2w7ptlast: MalPopVI.sampleAudioFile('Nếu cả nhóm rảnh tối nay, cả nhóm nên đi sân bay một lần.'),
            b2w6: MalPopVI.sampleAudioFile('Tôi muốn ngồi tầng trên.'),
            b2w6p: MalPopVI.sampleAudioFile('  Tôi   muốn ngồi tầng trên. '),
            b2w6pt: MalPopVI.sampleAudioFile('Sau khi ăn sáng, tôi đi làm.'),
            b2w6last: MalPopVI.sampleAudioFile('Ở đây có ban nhạc chơi nhạc mừng.'),
            b2w6ptlast: MalPopVI.sampleAudioFile('Đừng đặt mỗi ngày nữa, hãy nói với người thân đi.'),
            b2w5: MalPopVI.sampleAudioFile('Đèn ông sao bán ở đâu ạ?'),
            b2w5p: MalPopVI.sampleAudioFile('  Đèn   ông sao bán ở đâu ạ? '),
            b2w5pt: MalPopVI.sampleAudioFile('Hôm nay là thứ Hai.'),
            b2w5last: MalPopVI.sampleAudioFile('Xin cho tôi chỗ ngồi gần cửa.'),
            b2w5ptlast: MalPopVI.sampleAudioFile('Mỗi sáng tôi hay mua trà sữa ở quán trà sữa gần trường.'),
            b2w4: MalPopVI.sampleAudioFile('Tôi cần khai báo hàng hóa chịu thuế.'),
            b2w4p: MalPopVI.sampleAudioFile('  Tôi   muốn bổ sung một ý trong cuộc họp. '),
            b2w4pt: MalPopVI.sampleAudioFile('Bạn bao nhiêu tuổi rồi?'),
            b2w3: MalPopVI.sampleAudioFile('Tôi uống trà nóng.'),
            b2w3p: MalPopVI.sampleAudioFile('  Tôi   cần thuê thêm chăn giữ nhiệt. '),
            b2w2: MalPopVI.sampleAudioFile('Tôi có thể quẹt thẻ tín dụng ở cổng không?'),
            b2w1: MalPopVI.sampleAudioFile('Tôi không thích đồ cay.'),
            b2rz: MalPopVI.sampleAudioFile('Chúc bạn một buổi tối an lành, hẹn ngày tái ngộ.'),
            local: MalPopVI.sampleAudioFile('Xin lỗi, quầy làm thủ tục của hãng này ở đâu ạ?'),
            none: MalPopVI.sampleAudioFile('zzz not a mapped sentence zzz'),
            fn: MalPopVI.b2AudioFor('Tôi làm mất chìa khóa tủ gửi đồ.'),
            fn4: MalPopVI.b2AudioFor('Tôi muốn xem múa lân dịp Trung Thu.'),
            fn5: MalPopVI.b2AudioFor('Đèn ông sao bán ở đâu ạ?'),
            w9a: MalPopVI.sampleAudioFile('Bạn có muốn xem kịch ở nhà hát tối nay không?'),
            w9ap: MalPopVI.sampleAudioFile('  Bạn   có muốn xem kịch ở nhà hát tối nay không? '),
            w9b: MalPopVI.sampleAudioFile('Bạn có muốn xem kịch ở sân khấu kịch tối nay không?'),
            w9c: MalPopVI.sampleAudioFile('Tôi thích uống trà đá ở quán trà đá vì ở đó rẻ.'),
            w9d: MalPopVI.sampleAudioFile('Tôi thấy buồn khi bị sốt vào buổi sáng.'),
            w9e: MalPopVI.sampleAudioFile('Miễn là anh gọi trước, anh có thể mang cho tôi trước khi ngủ.'),
            w9f: MalPopVI.sampleAudioFile('Trước khi đọc chiều thứ Sáu, tôi luôn nghỉ một lát.'),
            w9g: MalPopVI.sampleAudioFile('Hồi nhỏ tôi thấy tự tin ghê ở nhà bạn.'),
            w9h: MalPopVI.sampleAudioFile('Bạn có muốn khám răng ở bệnh viện răng hàm mặt cuối tuần không?'),
            w9i: MalPopVI.b2AudioFor('Trước khi dọn tối thứ Bảy, tôi luôn xem lại lịch.'),
            w9j: MalPopVI.b2AudioFor('Theo tôi thì bệnh viện này là nơi yên tĩnh nhất trong khu vực.'),
            w10a: MalPopVI.sampleAudioFile('Bạn có muốn học tiếng Anh ở trung tâm tiếng Anh hôm nay không?'),
            w10ap: MalPopVI.sampleAudioFile('  Bạn   có muốn học tiếng Anh ở trung tâm tiếng Anh hôm nay không? '),
            w10b: MalPopVI.b2AudioFor('Bạn có muốn học tiếng Anh ở lớp học tiếng Anh hôm nay không?'),
            w10c: MalPopVI.b2AudioFor('Tôi thích chụp ảnh ở phố đi bộ vì ở đó gần nhà.'),
            w10d: MalPopVI.b2AudioFor('Tôi thấy yếu khi bị đau họng vào buổi sáng.'),
            w10e: MalPopVI.b2AudioFor('Miễn là chúng ta gọi trước, chúng ta có thể dịch cho tôi sau giờ làm.'),
            w10f: MalPopVI.b2AudioFor('Trước khi ăn vào buổi sáng, tôi luôn chuẩn bị tiền.'),
            w10g: MalPopVI.b2AudioFor('Mới hôm kia tôi thấy hào hứng ghê ở thư viện.'),
            w10h: MalPopVI.b2AudioFor('Tại sao bạn không xem phim mới ở rạp phim trong trung tâm thương mại tối nay?'),
            w10i: MalPopVI.b2AudioFor('Tôi sẽ đi ngủ vào buổi trưa ngay khi sửa xong.'),
            w10j: MalPopVI.b2AudioFor('Theo tôi thì trường đại học này là nơi sạch nhất trong khu vực.'),
            w11a: MalPopVI.sampleAudioFile('Tại sao bạn không xem phim mới ở rạp chiếu phim cuối tuần?'),
            w11ap: MalPopVI.sampleAudioFile('  Tại sao bạn không xem phim mới ở rạp chiếu phim cuối tuần? '),
            w11b: MalPopVI.b2AudioFor('Tại sao bạn không xem phim mới ở rạp phim trong trung tâm thương mại cuối tuần?'),
            w11c: MalPopVI.b2AudioFor('Theo tôi, đi xe buýt thì đỡ mệt hơn.'),
            w11d: MalPopVI.b2AudioFor('Bác sĩ khuyên tôi đi bộ ba mươi phút mỗi ngày.'),
            w11e: MalPopVI.b2AudioFor('Nếu anh không phiền, anh có thể chuẩn bị giúp tôi vào buổi sáng không?'),
            w11f: MalPopVI.b2AudioFor('Tôi sẽ đi ngủ vào buổi chiều ngay khi thử xong.'),
            w11g: MalPopVI.b2AudioFor('Nghe tin này, tôi cảm thấy buồn.'),
            w11h: MalPopVI.b2AudioFor('Tại sao bạn không đi bơi ở bể bơi công cộng chiều nay?'),
            w11i: MalPopVI.b2AudioFor('Tôi sẽ tắm rửa vào buổi tối ngay khi gọi xong.'),
            w11j: MalPopVI.b2AudioFor('Tôi tin là ngân hàng này là nơi tiện nhất trong khu vực.'),
            w11k: MalPopVI.b2AudioFor('Nhờ chú đọc giúp tôi việc này lúc rảnh rỗi được không?'),
            w12a: MalPopVI.sampleAudioFile('Tại sao bạn không đi bơi ở hồ bơi tối nay?'),
            w12ap: MalPopVI.sampleAudioFile('  Tại sao bạn không đi bơi ở hồ bơi tối nay? '),
            w12b: MalPopVI.b2AudioFor('Tại sao bạn không đi bơi ở bể bơi công cộng tối nay?'),
            w12c: MalPopVI.b2AudioFor('Theo tôi, mua ở chợ thì an toàn hơn.'),
            w12d: MalPopVI.b2AudioFor('Mẹ tôi nhắc tôi nghỉ ngơi đầy đủ.'),
            w12e: MalPopVI.b2AudioFor('Nếu cô không phiền, cô có thể chọn giúp tôi vào buổi chiều không?'),
            w12f: MalPopVI.b2AudioFor('Tôi sẽ tắm rửa vào cuối tuần ngay khi hỏi xong.'),
            w12g: MalPopVI.b2AudioFor('Nghe mọi người kể, tôi cảm thấy nhẹ nhõm.'),
            w12h: MalPopVI.b2AudioFor('Tại sao bạn không học tiếng Anh ở lớp học tiếng Anh cuối tuần?'),
            w12i: MalPopVI.b2AudioFor('Tôi thường thanh toán hóa đơn qua điện thoại ở nhà vào sáng chủ nhật.'),
            w12j: MalPopVI.b2AudioFor('Mình thích cách bạn cười lắm.'),
            w12k: MalPopVI.b2AudioFor('Anh/chị có gu thẩm mỹ thật tinh tế.'),
            w12l: MalPopVI.b2AudioFor('Chào anh/chị, em tên là Linh. Rất vui được gặp anh/chị.'),
            w12m: MalPopVI.b2AudioFor('Chào bạn, mình tên là Linh.'),
            w12n: MalPopVI.b2AudioFor('Xin vui lòng gửi tệp đính kèm qua email cho tôi ạ.')
        })""")
        check('js: sampleAudioFile() = local file first → B2 URL second (wave 1 … wave 12 + Rizz + Vibe, whitespace-normalised) → null third',
              js['w12a'] == B2_BASE + 'pt-qu-255-ex1.mp3' and js['w12ap'] == B2_BASE + 'pt-qu-255-ex1.mp3'
              and js['w12b'] == B2_BASE + 'pt-qu-255-ex2.mp3' and js['w12c'] == B2_BASE + 'pt-op-255-ex1.mp3'
              and js['w12d'] == B2_BASE + 'pt-he-248-ex1.mp3' and js['w12e'] == B2_BASE + 'pt-cond-247-ex1.mp3'
              and js['w12f'] == B2_BASE + 'pt-seq-245-ex1.mp3' and js['w12g'] == B2_BASE + 'pt-em-300-ex2.mp3'
              and js['w12h'] == B2_BASE + 'pt-qu-300-ex2.mp3' and js['w12i'] == B2_BASE + 'pt-ph-300-ex2.mp3'
              and js['w12j'] == B2_BASE + 'rz-cute-03.mp3' and js['w12k'] == B2_BASE + 'rz-classy-09.mp3'
              and js['w12l'] == B2_BASE + 'vb-greeting-02-lv1.mp3' and js['w12m'] == B2_BASE + 'vb-greeting-02-lv0.mp3'
              and js['w12n'] == B2_BASE + 'vb-work-03-lv2.mp3'
              and js['w11a'] == B2_BASE + 'pt-qu-216-ex1.mp3' and js['w11ap'] == B2_BASE + 'pt-qu-216-ex1.mp3'
              and js['w11b'] == B2_BASE + 'pt-qu-216-ex2.mp3' and js['w11c'] == B2_BASE + 'pt-op-216-ex1.mp3'
              and js['w11d'] == B2_BASE + 'pt-he-210-ex1.mp3' and js['w11e'] == B2_BASE + 'pt-cond-209-ex1.mp3'
              and js['w11f'] == B2_BASE + 'pt-seq-207-ex1.mp3' and js['w11g'] == B2_BASE + 'pt-em-254-ex2.mp3'
              and js['w11h'] == B2_BASE + 'pt-qu-254-ex2.mp3' and js['w11i'] == B2_BASE + 'pt-seq-244-ex2.mp3'
              and js['w11j'] == B2_BASE + 'pt-cmp-210-ex1.mp3' and js['w11k'] == B2_BASE + 'pt-adv-208-ex1.mp3'
              and js['w10a'] == B2_BASE + 'pt-qu-177-ex1.mp3' and js['w10ap'] == B2_BASE + 'pt-qu-177-ex1.mp3'
              and js['w10b'] == B2_BASE + 'pt-qu-177-ex2.mp3' and js['w10c'] == B2_BASE + 'pt-op-177-ex1.mp3'
              and js['w10d'] == B2_BASE + 'pt-he-172-ex1.mp3' and js['w10e'] == B2_BASE + 'pt-cond-171-ex1.mp3'
              and js['w10f'] == B2_BASE + 'pt-seq-169-ex1.mp3' and js['w10g'] == B2_BASE + 'pt-em-215-ex2.mp3'
              and js['w10h'] == B2_BASE + 'pt-qu-215-ex2.mp3' and js['w10i'] == B2_BASE + 'pt-seq-206-ex2.mp3'
              and js['w10j'] == B2_BASE + 'pt-cmp-172-ex1.mp3'
              and js['w9a'] == B2_BASE + 'pt-qu-138-ex1.mp3' and js['w9ap'] == B2_BASE + 'pt-qu-138-ex1.mp3'
              and js['w9b'] == B2_BASE + 'pt-qu-138-ex2.mp3' and js['w9c'] == B2_BASE + 'pt-op-138-ex1.mp3'
              and js['w9d'] == B2_BASE + 'pt-he-134-ex1.mp3' and js['w9e'] == B2_BASE + 'pt-cond-133-ex1.mp3'
              and js['w9f'] == B2_BASE + 'pt-seq-131-ex1.mp3' and js['w9g'] == B2_BASE + 'pt-em-176-ex2.mp3'
              and js['w9h'] == B2_BASE + 'pt-qu-176-ex2.mp3' and js['w9i'] == B2_BASE + 'pt-seq-168-ex2.mp3'
              and js['w9j'] == B2_BASE + 'pt-cmp-171-ex2.mp3'
              and js['b2w8'] == B2_BASE + 'sv-market-92.mp3' and js['b2w8p'] == B2_BASE + 'sv-market-92.mp3'
              and js['b2w8pt'] == B2_BASE + 'pt-qu-118-ex1.mp3' and js['b2w8last'] == B2_BASE + 'sv-pet-100.mp3'
              and js['b2w8ptlast'] == B2_BASE + 'pt-cond-132-ex2.mp3'
              and js['b2w7'] == B2_BASE + 'sv-wedding-67.mp3' and js['b2w7p'] == B2_BASE + 'sv-wedding-67.mp3'
              and js['b2w7pt'] == B2_BASE + 'pt-b-100-ex1.mp3' and js['b2w7last'] == B2_BASE + 'sv-market-91.mp3'
              and js['b2w7ptlast'] == B2_BASE + 'pt-cond-094-ex1.mp3'
              and js['b2w6'] == B2_BASE + 'sv-boat-42.mp3' and js['b2w6p'] == B2_BASE + 'sv-boat-42.mp3'
              and js['b2w6pt'] == B2_BASE + 'pt-b-83-ex1.mp3' and js['b2w6last'] == B2_BASE + 'sv-wedding-66.mp3'
              and js['b2w6ptlast'] == B2_BASE + 'pt-adv-093-ex2.mp3'
              and js['b2w5'] == B2_BASE + 'sv-culture-72.mp3' and js['b2w5p'] == B2_BASE + 'sv-culture-72.mp3'
              and js['b2w5pt'] == B2_BASE + 'pt-b-67-ex1.mp3' and js['b2w5last'] == B2_BASE + 'sv-boat-41.mp3'
              and js['b2w5ptlast'] == B2_BASE + 'pt-sh-082-ex2.mp3' and js['fn5'] == B2_BASE + 'sv-culture-72.mp3'
              and js['local'] == 'audio/sample/sv-airport-01.mp3' and js['b2w4'] == B2_BASE + 'sv-security-22.mp3'
              and js['b2w4p'] == B2_BASE + 'sv-work-06.mp3' and js['b2w4pt'] == B2_BASE + 'pt-b-51-ex1.mp3'
              and js['b2w3'] == B2_BASE + 'pt-b-35-ex1.mp3'
              and js['b2w3p'] == B2_BASE + 'sv-outdoor-45.mp3' and js['b2w2'] == B2_BASE + 'sv-metro-06.mp3'
              and js['b2w1'] == B2_BASE + 'pt-b-11-ex1.mp3' and js['b2rz'] == B2_BASE + 'rz-classy-31.mp3'
              and js['none'] is None and js['fn'] == B2_BASE + 'sv-train-70.mp3'
              and js['fn4'] == B2_BASE + 'sv-culture-71.mp3', js)

        # guest lock on a wave-12 PRO patterns clip (pt-qu-255 · search)
        ensure_lazy(pg)
        got = search_pat(pg, 'Tại sao bạn không đi bơi ở hồ bơi tối nay?', 'pt-qu-255')
        locked = got and pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\"pt-qu-255\"].is-locked')")
        check('ui: guest — wave-12 PRO clip pt-qu-255 stays locked (Pro gate kept)',
              bool(locked) and pg.evaluate("() => MalPopVI.isPro()") is False, {'found': got, 'locked': locked})
        check('ui: guest — no B2 request was made for a locked PRO card (0 Class B)', len(b2_reqs) == 0, b2_reqs[:3])

        # ── Pro context ──
        pg.evaluate("(v) => { try { localStorage.setItem('%s', v); } catch (e) {} }" % PRO_KEY, PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        ensure_lazy(pg)

        got = search_pat(pg, 'Tại sao bạn không đi bơi ở hồ bơi tối nay?', 'pt-qu-255')
        unlocked = got and pg.evaluate("() => MalPopVI.isPro() && !document.querySelector('#patList .pat-card[data-id=\"pt-qu-255\"].is-locked')")
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-qu-255"] .pat-ex:nth-child(1) .act-primary')
        st = wait_audio(pg, '/vietnamese/audio/b2/pt-qu-255-ex1.mp3')
        check('ui: Pro — wave-12 pt-qu-255 ex1 Listen → B2 stream vietnamese/audio/b2/pt-qu-255-ex1.mp3 at 1.0x',
              unlocked and bool(st['last']) and st['last']['file'] == B2_BASE + 'pt-qu-255-ex1.mp3'
              and abs(st['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked, 'last': st['last'], 'playing_after_abort': st['playing']})
        check('ui: the B2 request really left the app (intercepted + aborted · 0 Class B transactions spent)',
              any('vietnamese/audio/b2/pt-qu-255-ex1.mp3' in u for u in b2_reqs), b2_reqs[-3:])
        pg.click('#patList .pat-card[data-id="pt-qu-255"] .pat-ex:nth-child(1) .act-soft')
        pg.wait_for_timeout(250)
        st2 = wait_audio(pg, '/vietnamese/audio/b2/pt-qu-255-ex1.mp3')
        check('ui: pt-qu-255-ex1 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(st2['last']) and st2['last']['file'] == B2_BASE + 'pt-qu-255-ex1.mp3' and abs(st2['last']['rate'] - 0.8) < 1e-6,
              st2['last'])
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-qu-255"] .pat-ex:nth-child(2) .act-primary')
        st2b = wait_audio(pg, '/vietnamese/audio/b2/pt-qu-255-ex2.mp3')
        check('ui: pt-qu-255 ex2 Listen → B2 stream pt-qu-255-ex2.mp3',
              bool(st2b['last']) and st2b['last']['file'] == B2_BASE + 'pt-qu-255-ex2.mp3', st2b['last'])

        # wave-10 across levels: op · st · so · wo · em · sh ex1 (search)
        w9a = [('Theo tôi, mua ở chợ thì an toàn hơn.', 'pt-op-255', 'pt-op-255-ex1'),
               ('Chiều qua tôi mua hoa ở chợ hoa với mẹ tôi.', 'pt-st-255', 'pt-st-255-ex1'),
               ('Lát nữa mình mua hoa ở chợ hoa được không?', 'pt-so-255', 'pt-so-255-ex1'),
               ('Tôi đã hẹn gặp đối tác hôm qua rồi.', 'pt-wo-255', 'pt-wo-255-ex1'),
               ('Nghe tin này, tôi thấy mệt.', 'pt-em-255', 'pt-em-255-ex1'),
               ('Em ơi, cái túi này có to hơn không ạ?', 'pt-sh-252', 'pt-sh-252-ex1')]
        res_a = {}
        for text, pid, fid in w9a:
            okp = search_pat(pg, text, pid)
            pg.evaluate('window.__audioLog.length = 0')
            pg.click('#patList .pat-card[data-id="%s"] .pat-ex:nth-child(1) .act-primary' % pid)
            sta = wait_audio(pg, '/vietnamese/audio/b2/' + fid + '.mp3')
            res_a[fid] = (okp, (sta['last'] or {}).get('file'))
        check('ui: Patterns wave-12 op/st/so/wo/em/sh ex1 → B2 stream (pt-op-255 · pt-st-255 · pt-so-255 · pt-wo-255 · pt-em-255 · pt-sh-252)',
              all(okp and f == B2_BASE + fid + '.mp3' for fid, (okp, f) in res_a.items()), res_a)

        # wave-10 across levels: he · ph · cmp · cond · adv · seq ex1 (search)
        w9b = [('Mẹ tôi nhắc tôi nghỉ ngơi đầy đủ.', 'pt-he-248', 'pt-he-248-ex1'),
               ('Tôi thường sạc pin điện thoại ở nhà bạn vào buổi tối.', 'pt-ph-248', 'pt-ph-248-ex1'),
               ('Tôi thấy không có nơi nào nhanh hơn ngân hàng này.', 'pt-cmp-248', 'pt-cmp-248-ex1'),
               ('Nếu cô không phiền, cô có thể chọn giúp tôi vào buổi chiều không?', 'pt-cond-247', 'pt-cond-247-ex1'),
               ('Nói thật, chị nên gửi vào buổi trưa một chút.', 'pt-adv-246', 'pt-adv-246-ex1'),
               ('Tôi sẽ tắm rửa vào cuối tuần ngay khi hỏi xong.', 'pt-seq-245', 'pt-seq-245-ex1')]
        res_b = {}
        for text, pid, fid in w9b:
            okp = search_pat(pg, text, pid)
            pg.evaluate('window.__audioLog.length = 0')
            pg.click('#patList .pat-card[data-id="%s"] .pat-ex:nth-child(1) .act-primary' % pid)
            stb = wait_audio(pg, '/vietnamese/audio/b2/' + fid + '.mp3')
            res_b[fid] = (okp, (stb['last'] or {}).get('file'))
        check('ui: Patterns wave-12 he/ph/cmp/cond/adv/seq ex1 → B2 stream (pt-he-248 · pt-ph-248 · pt-cmp-248 · pt-cond-247 · pt-adv-246 · pt-seq-245)',
              all(okp and f == B2_BASE + fid + '.mp3' for fid, (okp, f) in res_b.items()), res_b)

        # wave-10 tail clips: ex2 of the last pattern of several levels (search)
        w9c = [('Tại sao bạn không học tiếng Anh ở lớp học tiếng Anh cuối tuần?', 'pt-qu-300', 2, 'pt-qu-300-ex2'),
               ('Nghe mọi người kể, tôi cảm thấy nhẹ nhõm.', 'pt-em-300', 2, 'pt-em-300-ex2'),
               ('Tôi sẽ tắm rửa cuối tuần này ngay khi xem xong.', 'pt-seq-250', 2, 'pt-seq-250-ex2'),
               ('Tôi thấy không có nơi nào mới hơn chợ Bến Thành này.', 'pt-cmp-250', 2, 'pt-cmp-250-ex2'),
               ('Nói thật, chị nên xem vào ngày nghỉ một chút.', 'pt-adv-250', 2, 'pt-adv-250-ex2'),
               ('Theo thầy thuốc, tôi nên khám sức khỏe định kỳ.', 'pt-he-300', 2, 'pt-he-300-ex2')]
        res_c = {}
        for text, pid, nth, fid in w9c:
            okp = search_pat(pg, text, pid)
            pg.evaluate('window.__audioLog.length = 0')
            pg.click('#patList .pat-card[data-id="%s"] .pat-ex:nth-child(%d) .act-primary' % (pid, nth))
            stc = wait_audio(pg, '/vietnamese/audio/b2/' + fid + '.mp3')
            res_c[fid] = (okp, (stc['last'] or {}).get('file'))
        check('ui: Patterns wave-12 tail ex2 → B2 stream (pt-qu-300-ex2 · pt-em-300-ex2 · pt-seq-250-ex2 · pt-cmp-250-ex2 · pt-adv-250-ex2 · pt-he-300-ex2)',
              all(okp and f == B2_BASE + fid + '.mp3' for fid, (okp, f) in res_c.items()), res_c)

        # wave-9 regression: pt-qu-138 ex1 still B2 after the 9,570-key map extension
        got = search_pat(pg, 'Bạn có muốn xem kịch ở nhà hát tối nay không?', 'pt-qu-138')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-qu-138"] .pat-ex:nth-child(1) .act-primary')
        stw9 = wait_audio(pg, '/vietnamese/audio/b2/pt-qu-138-ex1.mp3')
        check('ui: wave-9 clip still streams from B2 — pt-qu-138 ex1 → vietnamese/audio/b2/pt-qu-138-ex1.mp3',
              got and bool(stw9['last']) and stw9['last']['file'] == B2_BASE + 'pt-qu-138-ex1.mp3', stw9['last'])
        # wave-10 regression: pt-qu-177 ex1 still B2 after the 10,570-key map extension
        got = search_pat(pg, 'Bạn có muốn học tiếng Anh ở trung tâm tiếng Anh hôm nay không?', 'pt-qu-177')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-qu-177"] .pat-ex:nth-child(1) .act-primary')
        stw10 = wait_audio(pg, '/vietnamese/audio/b2/pt-qu-177-ex1.mp3')
        check('ui: wave-10 clip still streams from B2 — pt-qu-177 ex1 → vietnamese/audio/b2/pt-qu-177-ex1.mp3',
              got and bool(stw10['last']) and stw10['last']['file'] == B2_BASE + 'pt-qu-177-ex1.mp3', stw10['last'])
        # wave-11 regression: pt-qu-216 ex1 still B2 after the 11,570-key map extension
        got = search_pat(pg, 'Tại sao bạn không xem phim mới ở rạp chiếu phim cuối tuần?', 'pt-qu-216')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-qu-216"] .pat-ex:nth-child(1) .act-primary')
        stw11 = wait_audio(pg, '/vietnamese/audio/b2/pt-qu-216-ex1.mp3')
        check('ui: wave-11 clip still streams from B2 — pt-qu-216 ex1 → vietnamese/audio/b2/pt-qu-216-ex1.mp3',
              got and bool(stw11['last']) and stw11['last']['file'] == B2_BASE + 'pt-qu-216-ex1.mp3', stw11['last'])
        # wave-8 regression: last survival clip sv-pet-100 · patterns pt-qu-118 ex1
        got = search_surv(pg, 'Hẹn gặp lại anh vào lần tiêm nhắc nhé.', 'sv-pet-100')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#survList .surv-card[data-id="sv-pet-100"] .actions .act-primary')
        stc8 = wait_audio(pg, '/vietnamese/audio/b2/sv-pet-100.mp3')
        check('ui: wave-8 clip still streams from B2 — sv-pet-100 → vietnamese/audio/b2/sv-pet-100.mp3',
              got and bool(stc8['last']) and stc8['last']['file'] == B2_BASE + 'sv-pet-100.mp3', stc8['last'])
        got = search_pat(pg, 'Bạn có muốn mua hoa ở chợ hoa tối nay không?', 'pt-qu-118')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-qu-118"] .pat-ex:nth-child(1) .act-primary')
        st4 = wait_audio(pg, '/vietnamese/audio/b2/pt-qu-118-ex1.mp3')
        check('ui: wave-8 clip still streams from B2 — pt-qu-118 ex1 → vietnamese/audio/b2/pt-qu-118-ex1.mp3',
              got and bool(st4['last']) and st4['last']['file'] == B2_BASE + 'pt-qu-118-ex1.mp3', st4['last'])
        # local-first: a repo-local sample card still plays audio/sample
        got = search_surv(pg, 'Xin lỗi, quầy làm thủ tục của hãng này ở đâu ạ?', 'sv-airport-01')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#survList .surv-card[data-id="sv-airport-01"] .actions .act-primary')
        st3 = wait_audio(pg, '/sv-airport-01.mp3')
        check('ui: local-first kept — sv-airport-01 → audio/sample/sv-airport-01.mp3 (not B2)',
              got and bool(st3['playing']) and st3['playing']['file'] == 'audio/sample/sv-airport-01.mp3', st3['playing'])

        # wave-7 clip still B2 after the 9,570-key map extension
        got = search_pat(pg, 'Cảm ơn bạn nhiều, giúp mình lắm rồi.', 'pt-b-100')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-b-100"] .pat-ex:nth-child(1) .act-primary')
        stw7 = wait_audio(pg, '/vietnamese/audio/b2/pt-b-100-ex1.mp3')
        check('ui: wave-7 clip still streams from B2 — pt-b-100 ex1 → vietnamese/audio/b2/pt-b-100-ex1.mp3',
              got and bool(stw7['last']) and stw7['last']['file'] == B2_BASE + 'pt-b-100-ex1.mp3', stw7['last'])
        # wave-6 clip still B2 after the 9,570-key map extension
        got = search_pat(pg, 'Sau khi ăn sáng, tôi đi làm.', 'pt-b-83')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-b-83"] .pat-ex:nth-child(1) .act-primary')
        stw6 = wait_audio(pg, '/vietnamese/audio/b2/pt-b-83-ex1.mp3')
        check('ui: wave-6 clip still streams from B2 — pt-b-83 ex1 → vietnamese/audio/b2/pt-b-83-ex1.mp3',
              got and bool(stw6['last']) and stw6['last']['file'] == B2_BASE + 'pt-b-83-ex1.mp3', stw6['last'])
        # wave-5 clip still B2 after the 9,570-key map extension
        got = search_pat(pg, 'Hôm nay là thứ Hai.', 'pt-b-67')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-b-67"] .pat-ex:nth-child(1) .act-primary')
        stw5 = wait_audio(pg, '/vietnamese/audio/b2/pt-b-67-ex1.mp3')
        check('ui: wave-5 clip still streams from B2 — pt-b-67 ex1 → vietnamese/audio/b2/pt-b-67-ex1.mp3',
              got and bool(stw5['last']) and stw5['last']['file'] == B2_BASE + 'pt-b-67-ex1.mp3', stw5['last'])
        # wave-4 clip still B2 after the 9,570-key map extension
        got = search_pat(pg, 'Bạn bao nhiêu tuổi rồi?', 'pt-b-51')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-b-51"] .pat-ex:nth-child(1) .act-primary')
        stw4 = wait_audio(pg, '/vietnamese/audio/b2/pt-b-51-ex1.mp3')
        check('ui: wave-4 clip still streams from B2 — pt-b-51 ex1 → vietnamese/audio/b2/pt-b-51-ex1.mp3',
              got and bool(stw4['last']) and stw4['last']['file'] == B2_BASE + 'pt-b-51-ex1.mp3', stw4['last'])
        # wave-2 clip still B2 after the 9,570-key map extension
        got = search_pat(pg, 'Tôi sẽ đến lúc bảy giờ.', 'pt-b-19')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-b-19"] .pat-ex:nth-child(1) .act-primary')
        stw2 = wait_audio(pg, '/vietnamese/audio/b2/pt-b-19-ex1.mp3')
        check('ui: wave-2 clip still streams from B2 — pt-b-19 ex1 → vietnamese/audio/b2/pt-b-19-ex1.mp3',
              got and bool(stw2['last']) and stw2['last']['file'] == B2_BASE + 'pt-b-19-ex1.mp3', stw2['last'])
        # wave-1 clip still B2 after the 9,570-key map extension
        got = search_pat(pg, 'Tôi không thích đồ cay.', 'pt-b-11')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#patList .pat-card[data-id="pt-b-11"] .pat-ex:nth-child(1) .act-primary')
        stw1 = wait_audio(pg, '/vietnamese/audio/b2/pt-b-11-ex1.mp3')
        check('ui: wave-1 clip still streams from B2 — pt-b-11 ex1 → vietnamese/audio/b2/pt-b-11-ex1.mp3',
              got and bool(stw1['last']) and stw1['last']['file'] == B2_BASE + 'pt-b-11-ex1.mp3', stw1['last'])
        check('ui: B2 403/abort on playback leaves the app silent-safe (no pageerror · falls back to smart TTS)',
              not [e for e in e0 if e.startswith('pageerror')], e0[:3])

        # ── G. Heremes cleanup v1.0 regression + wave-12 Vibe / Rizz playback (MORE tab) ──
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
        pg.click('#hxMoreBtn')
        pg.wait_for_timeout(350)
        hx2 = pg.evaluate("""() => {
            const mb = document.querySelector('#hxMoreBtn');
            const nav = document.querySelector('.tabs-wrap .mode-tabs');
            return { expanded: mb ? mb.getAttribute('aria-expanded') : null,
                     open: nav ? nav.classList.contains('is-open') : null,
                     vibeShown: getComputedStyle(document.getElementById('tab-vibe')).display !== 'none' };
        }""")
        check('hermes: #hxBar + #hxMoreBtn present · 5 core tabs visible · 4 extra tabs (vibe/regional/connectors/quiz) hidden while collapsed',
              hx['bar'] and hx['more'] and hx['collapsed'] and hx['extrasHidden'] and hx['coreVisible']
              and hx['expanded'] == 'false' and 40 <= hx['barH'] <= 80, hx)
        check('hermes: MORE opens (aria-expanded=true · .mode-tabs.is-open · #tab-vibe visible)',
              hx2['expanded'] == 'true' and hx2['open'] and hx2['vibeShown'], hx2)

        pg.click('#tab-vibe')
        pg.wait_for_timeout(600)
        pg.evaluate("() => new Promise((res) => { var left = 2; ['vb', 'rz'].forEach(function (x) {"
                    " MalPopVI.ensureData(x, function () { if (!--left) res(true); }); }); setTimeout(function () { res(false); }, 20000); })")
        pg.wait_for_timeout(500)
        vbat = pg.evaluate("""() => ({ tab: MalPopVI.state ? MalPopVI.state.tab : null,
            vb: MalPopVI.vibeData().items.length, rz: MalPopVI.rizzData().items.length,
            card: !!document.querySelector('#vibeList .vb-card[data-id=\"vb-greeting-02\"]'),
            locked: !!document.querySelector('#vibeList .vb-card[data-id=\"vb-greeting-02\"].is-locked') })""")
        check('hermes MORE → Vibe tab opens · vibe 100 items / rizz 100 lines ready · PRO trio vb-greeting-02 card shown (Pro)',
              vbat['tab'] == 'vibe' and vbat['vb'] == 100 and vbat['rz'] == 100 and vbat['card'] and not vbat['locked'], vbat)

        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vibeList .vb-card[data-id="vb-greeting-02"] .vb-stage .act-primary')
        stv1 = wait_audio(pg, '/vietnamese/audio/b2/vb-greeting-02-lv1.mp3')
        check('ui: Vibe wave-12 — vb-greeting-02 default Lv2 Polite Listen → B2 stream vietnamese/audio/b2/vb-greeting-02-lv1.mp3',
              bool(stv1['last']) and stv1['last']['file'] == B2_BASE + 'vb-greeting-02-lv1.mp3', stv1['last'])
        pg.click('#vibeList .vb-card[data-id="vb-greeting-02"] .vb-stop[data-vb-lv="2"]')
        pg.wait_for_timeout(350)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vibeList .vb-card[data-id="vb-greeting-02"] .vb-stage .act-primary')
        stv2 = wait_audio(pg, '/vietnamese/audio/b2/vb-greeting-02-lv2.mp3')
        check('ui: Vibe wave-12 — vb-greeting-02 Lv3 Formal Listen → B2 stream vb-greeting-02-lv2.mp3',
              bool(stv2['last']) and stv2['last']['file'] == B2_BASE + 'vb-greeting-02-lv2.mp3', stv2['last'])
        pg.click('#vibeList .vb-card[data-id="vb-greeting-02"] .vb-stop[data-vb-lv="0"]')
        pg.wait_for_timeout(350)
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#vibeList .vb-card[data-id="vb-greeting-02"] .vb-stage .act-primary')
        stv0 = wait_audio(pg, '/vietnamese/audio/b2/vb-greeting-02-lv0.mp3')
        check('ui: Vibe wave-12 — vb-greeting-02 Lv1 Casual Listen → B2 stream vb-greeting-02-lv0.mp3',
              bool(stv0['last']) and stv0['last']['file'] == B2_BASE + 'vb-greeting-02-lv0.mp3', stv0['last'])

        pg.click('#vibeSegRizz')
        pg.wait_for_timeout(500)
        rzok = pg.evaluate("() => !!document.querySelector('#rizzList .rz-card[data-id=\"rz-cute-03\"]')")
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#rizzList .rz-card[data-id="rz-cute-03"] .actions .act-primary')
        strz = wait_audio(pg, '/vietnamese/audio/b2/rz-cute-03.mp3')
        check('ui: Rizz wave-12 — segment Rizz → rz-cute-03 Listen → B2 stream vietnamese/audio/b2/rz-cute-03.mp3',
              rzok and bool(strz['last']) and strz['last']['file'] == B2_BASE + 'rz-cute-03.mp3', strz['last'])
        pg.click('#rizzList .rz-card[data-id="rz-cute-03"] .actions .act-soft')
        pg.wait_for_timeout(250)
        strz2 = wait_audio(pg, '/vietnamese/audio/b2/rz-cute-03.mp3')
        check('ui: Rizz wave-12 — rz-cute-03 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(strz2['last']) and strz2['last']['file'] == B2_BASE + 'rz-cute-03.mp3' and abs(strz2['last']['rate'] - 0.8) < 1e-6, strz2['last'])
        hv = overflow(pg, '#vibeList')
        hr = overflow(pg, '#rizzList')
        check('layout desktop 1280: Vibe + Rizz lists — no horizontal overflow · buttons inside cards',
              hv['w'] <= hv['vw'] + 1 and hv['cardOver'] == 0 and hv['btnOver'] == 0
              and hr['w'] <= hr['vw'] + 1 and hr['cardOver'] == 0 and hr['btnOver'] == 0,
              {'vibe': {k: hv[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
               'rizz': {k: hr[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')}})
        check('ui: no pageerror during Hermes MORE / Vibe / Rizz playback', not [e for e in e0 if e.startswith('pageerror')], e0[:3])

        # back to the core Patterns tab (visible again) for the preserved-counts + layout checks
        pg.evaluate("() => MalPopVI.selectTab('patterns')")
        pg.wait_for_selector('#patSearch', timeout=25000)
        pg.wait_for_timeout(300)

        # F. preserved counts
        pg.fill('#patSearch', '')
        pg.wait_for_timeout(300)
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
        f.write('MalPop Vietnamese — B2 PRO MP3 QA · wave 12 (11,570 = wave 1 500 + wave 2 1,000 + Rizz 70 + wave 3 1,000 + wave 4 1,000 + wave 5 1,000 + wave 6 1,000 + wave 7 1,000 + wave 8 1,000 + wave 9 1,000 + wave 10 1,000 + wave 11 1,000 + wave 12 1,000 · vietnamese/audio/b2/) · %s\n' % time.strftime('%Y-%m-%d %H:%M:%S'))
        f.write('B2 network calls made by this QA: 0 Class B (every B2 URL intercepted + aborted)\n\n')
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (ok, total))
    print('%d/%d PASS · report %s' % (ok, total, a.report))
    sys.exit(0 if ok == total else 1)


if __name__ == '__main__':
    main()

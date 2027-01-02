/* ═════════════════════════════════════════════════════════════
   MalPop Hermes Cleanup v1.0 — MalPop Vietnamese (vi.malpop.com, 2026-12-31)
   · 1) Daily 3-Min Quest(#questBar) + Passport Stamp(#stampMount) → one slim bar (#hxBar)
        original DOM/IDs/listeners stay untouched and are hidden with CSS only → app.js / stamp.js unchanged · 0 errors
        · date · streak · 3 mission dots (localStorage malpop_vi_quest_v2) · 3D MalPop-i wax seal button
        · seal tap: before today's stamp → MalPopStamp.stampToday('hx-seal')
                    after today's stamp  → MalPopStamp.shareCard()
   · 2) Mode tabs 9 → core 5 + More ▾ (remaining 4, smooth expand · aria-expanded)
   · 3) small-print cleanup lives in hermes.css
   ═════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var CORE = ['pron', 'vocab', 'patterns', 'survival', 'textbook'];
  var LS_QUEST = 'malpop_vi_quest_v2';
  var LS_STREAK = '';
  var STREAK_FIELD = '';
  var SEAL_IMG = 'assets/malpop-3d-handflag-vietnamese-256.webp';
  /* 🌐 2027-01-02 — HX bar follows the UI language (was English-only on every locale) */
  var HX_T = {"en": {"more": "More", "less": "Less", "bar": "Today · 3-min course · Passport", "stamp": "Stamp today’s passport", "ticket": "Save today’s passport ticket", "l3": "Listen 3× ", "s1": "Bookmark or review 1 ", "q1": "Finish 1 quiz ", "d": "d", "wd": ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]}, "ko": {"more": "더보기", "less": "접기", "bar": "오늘 · 3분 코스 · 여권", "stamp": "오늘의 여권에 도장 찍기", "ticket": "오늘의 여권 티켓 저장", "l3": "3번 듣기 ", "s1": "북마크 또는 복습 1회 ", "q1": "퀴즈 1회 ", "d": "일", "wd": ["일", "월", "화", "수", "목", "금", "토"]}, "ja": {"more": "もっと見る", "less": "閉じる", "bar": "今日 · 3分コース · パスポート", "stamp": "今日のパスポートにスタンプを押す", "ticket": "今日のパスポートチケットを保存", "l3": "3回聴く ", "s1": "ブックマークまたは復習 1回 ", "q1": "クイズを1問 ", "d": "日", "wd": ["日", "月", "火", "水", "木", "金", "土"]}, "zh": {"more": "更多", "less": "收起", "bar": "今天 · 3 分钟课程 · 护照", "stamp": "为今天的护照盖章", "ticket": "保存今天的护照票", "l3": "听 3 遍 ", "s1": "收藏或复习 1 次 ", "q1": "完成 1 道测验 ", "d": "天", "wd": ["日", "一", "二", "三", "四", "五", "六"]}, "es": {"more": "Más", "less": "Menos", "bar": "Hoy · curso de 3 min · Pasaporte", "stamp": "Sella el pasaporte de hoy", "ticket": "Guardar el sello del pasaporte de hoy", "l3": "Escuchar 3 veces ", "s1": "Guardar o repasar 1 ", "q1": "Completar 1 quiz ", "d": "d", "wd": ["DOM", "LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB"]}, "vi": {"more": "Thêm", "less": "Thu gọn", "bar": "Hôm nay · khóa 3 phút · Hộ chiếu", "stamp": "Đóng dấu hộ chiếu hôm nay", "ticket": "Lưu tem hộ chiếu hôm nay", "l3": "Nghe 3 lần ", "s1": "Đánh dấu hoặc ôn 1 thẻ ", "q1": "Hoàn thành 1 bài kiểm tra ", "d": " ngày", "wd": ["CN", "T2", "T3", "T4", "T5", "T6", "T7"]}, "th": {"more": "เพิ่มเติม", "less": "ย่อ", "bar": "วันนี้ · คอร์ส 3 นาที · หนังสือเดินทาง", "stamp": "ประทับตราหนังสือเดินทางวันนี้", "ticket": "บันทึกตั๋วหนังสือเดินทางวันนี้", "l3": "ฟัง 3 ครั้ง ", "s1": "บันทึกหรือทบทวน 1 ครั้ง ", "q1": "ทำแบบทดสอบ 1 ข้อ ", "d": " วัน", "wd": ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"]}, "fr": {"more": "Plus", "less": "Moins", "bar": "Aujourd’hui · cours de 3 min · Passeport", "stamp": "Tamponner le passeport du jour", "ticket": "Enregistrer le tampon du jour", "l3": "Écouter 3 fois ", "s1": "Enregistrer ou réviser 1 ", "q1": "Terminer 1 quiz ", "d": "j", "wd": ["DIM", "LUN", "MAR", "MER", "JEU", "VEN", "SAM"]}, "de": {"more": "Mehr", "less": "Weniger", "bar": "Heute · 3-Min-Kurs · Pass", "stamp": "Heutigen Pass stempeln", "ticket": "Heutige Pass-Marke speichern", "l3": "3× anhören ", "s1": "1× merken oder wiederholen ", "q1": "1 Quiz abschließen ", "d": " T", "wd": ["SO", "MO", "DI", "MI", "DO", "FR", "SA"]}, "id": {"more": "Lainnya", "less": "Tutup", "bar": "Hari ini · kursus 3 mnt · Paspor", "stamp": "Stempel paspor hari ini", "ticket": "Simpan tiket paspor hari ini", "l3": "Dengar 3× ", "s1": "Simpan atau ulas 1 ", "q1": "Selesaikan 1 kuis ", "d": " hr", "wd": ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"]}, "pt": {"more": "Mais", "less": "Menos", "bar": "Hoje · curso de 3 min · Passaporte", "stamp": "Carimbar o passaporte de hoje", "ticket": "Salvar o carimbo do passaporte de hoje", "l3": "Ouvir 3× ", "s1": "Salvar ou revisar 1 ", "q1": "Concluir 1 quiz ", "d": " d", "wd": ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"]}};
  function hxLang() {
    var l = '';
    try {
      for (var k in window) {
        if (!/^(MalPop|__malpop)/.test(k)) continue;
        var o = window[k];
        if (o && typeof o === 'object' && o.state && typeof o.state.lang === 'string') { l = o.state.lang; break; }
      }
    } catch (e) {}
    if (!l) { try { l = String(document.documentElement.lang || ''); } catch (e) {} }
    l = String(l).toLowerCase().split('-')[0];
    return HX_T[l] ? l : 'en';
  }
  function TT() { return HX_T[hxLang()] || HX_T.en; }
  function ttStreak(n) { return '🔥 ' + n + TT().d; }
  var bar, seal, elMd, elWd, elStreak, elCount, dots = [], lastState = '';

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function todayStr() { var d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function readJson(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }

  function build() {
    var anchor = document.getElementById('questBar');
    if (!anchor || !anchor.parentNode) return false;
    var sec = document.createElement('section');
    sec.className = 'hx-bar';
    sec.id = 'hxBar';
    sec.setAttribute('aria-label', TT().bar);
    sec.innerHTML =
      '<span class="hx-date"><b id="hxDateMd"></b><i id="hxDateWd"></i></span>' +
      '<span class="hx-rule" aria-hidden="true"></span>' +
      '<span class="hx-streak" id="hxStreak"></span>' +
      '<span class="hx-gap" aria-hidden="true"></span>' +
      '<span class="hx-dots" id="hxDots" role="img" aria-label=""></span>' +
      '<span class="hx-count" id="hxCount" aria-hidden="true"></span>' +
      '<button type="button" class="hx-seal" id="hxSeal">' +
        '<img src="' + SEAL_IMG + '" alt="" width="28" height="28">' +
      '</button>';
    anchor.parentNode.insertBefore(sec, anchor);
    bar = sec;
    elMd = sec.querySelector('#hxDateMd');
    elWd = sec.querySelector('#hxDateWd');
    elStreak = sec.querySelector('#hxStreak');
    elCount = sec.querySelector('#hxCount');
    seal = sec.querySelector('#hxSeal');
    var box = sec.querySelector('#hxDots');
    ['listen', 'save', 'quiz'].forEach(function (k) {
      var d = document.createElement('i');
      d.className = 'hx-dot';
      d.setAttribute('data-k', k);
      box.appendChild(d);
      dots.push(d);
    });
    seal.addEventListener('click', onSeal);
    return true;
  }

  function onSeal() {
    var S = window.MalPopStamp;
    if (!S) return;
    var done = false;
    try { done = S.hasToday(); } catch (e) { done = false; }
    if (!done) {
      var ok = false;
      try { ok = S.stampToday('hx-seal'); } catch (e) { ok = false; }
      if (ok) {
        seal.classList.remove('is-fresh');
        /* eslint-disable no-unused-expressions */
        void seal.offsetWidth;
        seal.classList.add('is-fresh');
      }
    } else {
      try { S.shareCard(); } catch (e) {}
    }
    sync(true);
  }

  function questState() {
    var q = readJson(LS_QUEST) || {};
    var streak = Math.max(0, Number(q.streak) || 0);
    if (LS_STREAK) {
      var s = readJson(LS_STREAK) || {};
      streak = Math.max(0, Number(s[STREAK_FIELD]) || 0);
    }
    return { date: q.date, listen: q.listen, save: q.save, quiz: q.quiz, streak: streak };
  }

  function sync(force) {
    if (!bar) return;
    var now = new Date();
    var today = todayStr();
    var q = questState();
    var same = q.date === today;
    var listen = same ? Math.max(0, Number(q.listen) || 0) : 0;
    var save = same && Number(q.save) ? 1 : 0;
    var quiz = same && Number(q.quiz) ? 1 : 0;
    var streak = q.streak;
    var dayN = streak > 0 ? streak : 1;

    var dL = listen >= 3, dR = save >= 1, dQ = quiz >= 1;
    var done = (dL ? 1 : 0) + (dR ? 1 : 0) + (dQ ? 1 : 0);
    var S = window.MalPopStamp;
    var stamped = false;
    try { stamped = !!(S && S.hasToday()); } catch (e) { stamped = false; }

    var sig = [today, done, dayN, stamped, listen, hxLang()].join('|');
    if (!force && sig === lastState) return;
    lastState = sig;

    elMd.textContent = (now.getMonth() + 1) + '·' + now.getDate();
    elWd.textContent = TT().wd[now.getDay()];
    elStreak.textContent = ttStreak(dayN);
    elStreak.classList.toggle('zero', streak === 0);
    dots[0].classList.toggle('is-on', dL);
    dots[1].classList.toggle('is-on', dR);
    dots[2].classList.toggle('is-on', dQ);
    dots[0].setAttribute('aria-label', TT().l3 + listen + '/3');
    dots[1].setAttribute('aria-label', TT().s1 + (save ? '1/1' : '0/1'));
    dots[2].setAttribute('aria-label', TT().q1 + (quiz ? '1/1' : '0/1'));
    elCount.textContent = done + '/3';
    bar.classList.toggle('is-done', stamped);
    var al = stamped ? TT().ticket : TT().stamp;
    seal.setAttribute('aria-label', al);
    seal.setAttribute('title', al);
    seal.setAttribute('aria-pressed', stamped ? 'true' : 'false');
    var mb = document.getElementById('hxMoreBtn');
    if (mb) { var mt = mb.querySelector('.hx-more-t'); var mw = mb.classList.contains('is-open') ? TT().less : TT().more; if (mt && mt.textContent !== mw) mt.textContent = mw; }
  }

  function setupTabs() {
    var nav = document.querySelector('.tabs-wrap .mode-tabs');
    if (!nav) return;
    var extra = [].slice.call(nav.querySelectorAll('.mode-tab')).filter(function (t) {
      return CORE.indexOf(t.getAttribute('data-tab')) < 0;
    });
    if (!extra.length) return;
    extra.forEach(function (t) { t.classList.add('hx-x'); });
    nav.classList.add('is-collapsed');

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'hxMoreBtn';
    btn.className = 'hx-more-btn';
    btn.setAttribute('aria-expanded', 'false');
    if (nav.id) btn.setAttribute('aria-controls', nav.id);
    btn.innerHTML = '<span class="hx-more-t">' + TT().more + '</span><span class="hx-more-c" aria-hidden="true">▾</span><span class="hx-more-n">' + extra.length + '</span>';
    nav.parentNode.appendChild(btn);

    btn.addEventListener('click', function () {
      var open = !nav.classList.contains('is-open');
      var wrapEl = nav.parentNode;
      var from = wrapEl.getBoundingClientRect().height;
      var reduce = false;
      try { reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
      nav.classList.toggle('is-open', open);
      nav.classList.toggle('is-collapsed', !open);
      btn.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.querySelector('.hx-more-t').textContent = open ? TT().less : TT().more;
      if (open) {
        extra.forEach(function (t, i) { t.style.animationDelay = Math.min(i * 16, 160) + 'ms'; });
      } else {
        var act = nav.querySelector('.mode-tab.is-active');
        if (act && act.classList.contains('hx-x')) {
          var first = nav.querySelector('.mode-tab:not(.hx-x)');
          if (first) first.click();
        }
      }
      /* smooth expand/collapse: animate the real tab-grid height */
      var to = wrapEl.getBoundingClientRect().height;
      if (!reduce && wrapEl.animate && Math.abs(to - from) > 1) {
        wrapEl.style.overflow = 'hidden';
        var a = wrapEl.animate([{ height: from + 'px' }, { height: to + 'px' }],
          { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' });
        a.onfinish = function () { wrapEl.style.overflow = ''; };
        a.oncancel = function () { wrapEl.style.overflow = ''; };
      }
      /* scroll-tabs.js re-measures .tabs-wrap height on resize */
      try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    });
  }

  function init() {
    if (!build()) return;
    setupTabs();
    sync(true);
    try {
      if (window.MalPopStamp && window.MalPopStamp.on) window.MalPopStamp.on('malpop:stamp', function () { sync(true); });
    } catch (e) {}
    try {
      if (window.MutationObserver) {
        new MutationObserver(function () { sync(false); }).observe(document.getElementById('questBar'), { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
      }
    } catch (e) {}
    window.setInterval(function () { sync(false); }, 600);
    document.addEventListener('visibilitychange', function () { sync(true); });
    window.__malpopHermes = { refresh: function () { sync(true); }, render: sync };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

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
  var WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var LS_QUEST = 'malpop_vi_quest_v2';
  var LS_STREAK = '';
  var STREAK_FIELD = '';
  var SEAL_IMG = 'assets/malpop-3d-handflag-vietnamese-256.webp';
  var T = {
    more: 'More', less: 'Less',
    bar: 'Today · 3-min course · Passport',
    stamp: 'Stamp today’s passport',
    ticket: 'Save today’s passport ticket',
    l3: 'Listen 3× ', s1: 'Bookmark or review 1 ', q1: 'Finish 1 quiz ',
    streak: function (n) { return '🔥 ' + n + 'd'; }
  };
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
    sec.setAttribute('aria-label', T.bar);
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

    var sig = [today, done, dayN, stamped, listen].join('|');
    if (!force && sig === lastState) return;
    lastState = sig;

    elMd.textContent = (now.getMonth() + 1) + '·' + now.getDate();
    elWd.textContent = WD[now.getDay()];
    elStreak.textContent = T.streak(dayN);
    elStreak.classList.toggle('zero', streak === 0);
    dots[0].classList.toggle('is-on', dL);
    dots[1].classList.toggle('is-on', dR);
    dots[2].classList.toggle('is-on', dQ);
    dots[0].setAttribute('aria-label', T.l3 + listen + '/3');
    dots[1].setAttribute('aria-label', T.s1 + (save ? '1/1' : '0/1'));
    dots[2].setAttribute('aria-label', T.q1 + (quiz ? '1/1' : '0/1'));
    elCount.textContent = done + '/3';
    bar.classList.toggle('is-done', stamped);
    var al = stamped ? T.ticket : T.stamp;
    seal.setAttribute('aria-label', al);
    seal.setAttribute('title', al);
    seal.setAttribute('aria-pressed', stamped ? 'true' : 'false');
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
    btn.innerHTML = '<span class="hx-more-t">' + T.more + '</span><span class="hx-more-c" aria-hidden="true">▾</span><span class="hx-more-n">' + extra.length + '</span>';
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
      btn.querySelector('.hx-more-t').textContent = open ? T.less : T.more;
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

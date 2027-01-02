/* MalPop — mobile scroll UX (phone < 900px) · 2026-12-31 readability → 2027-01-02 wave 2 (same as kr b684f39)
   The tall multi-row tab grid used to stay pinned at the top of the phone screen while scrolling
   (176–329px = 21–39% of an 844px screen), so the sentence being read sat behind it.
   Step 1 (2026-12-31): the full grid stays in the page flow and scrolls away; once it passes the top of the
   viewport a slim single-row, swipeable tab strip sticks there and keeps the active tab centred.
   Step 2 (2027-01-02):
     · the strip is slimmer (54px → 44px)
     · scrolling DOWN 4px+ slides it away (translateY(-100%) · opacity 0 · pointer-events none) → 0px: 100% card
     · scrolling UP 4px+ brings it straight back; near the top the full grid returns in place (no jump)
     · a small round ↑ "back to top" button floats bottom-right once scrollY > 400 (smooth scroll · sits above the
       hands-free mini player when it is open · mobile only — desktop ≥900px untouched)
     · chip rails (.lang-switch · .pills) drop the right-edge fade once they reach the end (.rail-end)
   A spacer keeps the flow height identical, so switching never shifts the page.
   Tab clicks still go through the existing document-level .mode-tab delegation (app.js) — nothing is rebound. */
(function () {
  'use strict';
  var wrap = document.querySelector('.tabs-wrap');
  if (!wrap || !window.matchMedia) return;
  var mq = window.matchMedia('(max-width: 899px)');
  var reduce = false;
  try { reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { /* ignore */ }
  var spacer = null, wrapTop = 0, wrapH = 0, on = false, away = false, ticking = false, lastY = 0, anchorY = 0;

  function scrollTop() { return window.pageYOffset || document.documentElement.scrollTop || 0; }
  function measure() {
    var r = wrap.getBoundingClientRect();
    wrapTop = r.top + scrollTop();
    wrapH = r.height;
  }
  function centerActive(smooth) {
    var a = wrap.querySelector('.mode-tab.is-active');
    var b = wrap.querySelector('.mode-tabs');
    if (!a || !b) return;
    var target = a.offsetLeft - (b.clientWidth - a.offsetWidth) / 2;
    if (target < 0) target = 0;
    if (b.scrollTo) { try { b.scrollTo({ left: target, top: 0, behavior: smooth ? 'smooth' : 'auto' }); return; } catch (e) { /* older engine */ } }
    b.scrollLeft = target;
  }
  function setAway(v) {
    if (v === away) return;
    away = v;
    wrap.classList.toggle('is-away', v);
  }
  function setCompact(v, fromDown) {
    if (v === on) return;
    on = v;
    if (v) {
      if (!spacer) {
        spacer = document.createElement('div');
        spacer.className = 'tabs-spacer';
        spacer.setAttribute('aria-hidden', 'true');
        wrap.parentNode.insertBefore(spacer, wrap);
      }
      spacer.style.height = Math.round(wrapH) + 'px';
      spacer.hidden = false;
      wrap.classList.add('is-compact');
      centerActive(false);
      /* reading down: the strip waits off-screen until the reader scrolls back up (never flashes) */
      setAway(!!fromDown);
    } else {
      wrap.classList.remove('is-compact');
      setAway(false);
      if (spacer) spacer.hidden = true;
    }
  }

  /* ── ↑ back to top (mobile) ── */
  var toTop = null;
  var TT = { en: 'Back to top', ko: '맨 위로', ja: '一番上へ', zh: '回到顶部', es: 'Volver arriba', vi: 'Lên đầu trang', th: 'กลับขึ้นด้านบน', de: 'Nach oben', id: 'Kembali ke atas', pt: 'Voltar ao topo' };
  function ttLabel() { return TT[document.documentElement.lang] || TT.en; }
  function hfOpen() {
    var hf = document.getElementById('hfBar');
    return !!(hf && !hf.hidden);
  }
  function applyToTopLabel() {
    if (!toTop) return;
    var lab = ttLabel();
    if (toTop.getAttribute('aria-label') !== lab) { toTop.setAttribute('aria-label', lab); toTop.title = lab; }
  }
  function ensureToTop() {
    if (toTop) return;
    toTop = document.createElement('button');
    toTop.type = 'button';
    toTop.id = 'toTop';
    toTop.className = 'to-top';
    toTop.innerHTML = '<span aria-hidden="true">↑</span>';
    applyToTopLabel();
    toTop.classList.toggle('is-hf', hfOpen());
    toTop.addEventListener('click', function (e) {
      if (e && e.stopPropagation) e.stopPropagation();
      try { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); } catch (err) { window.scrollTo(0, 0); }
    });
    document.body.appendChild(toTop);
  }
  function syncToTop(y) {
    var show = mq.matches && y > 400;
    if (show) ensureToTop();
    if (!toTop) return;
    toTop.classList.toggle('show', show);
    toTop.classList.toggle('is-hf', hfOpen());
    applyToTopLabel();
  }

  /* ── chip rails: the right-edge fade only shows while there are more chips to the right ── */
  function railState(rail) {
    var max = rail.scrollWidth - rail.clientWidth;
    rail.classList.toggle('rail-end', max <= 1 || rail.scrollLeft >= max - 2);
  }
  function updateRails() {
    var list = document.querySelectorAll('.pills, .lang-switch');
    for (var i = 0; i < list.length; i++) railState(list[i]);
  }
  (function bindRails() {
    var list = document.querySelectorAll('.pills, .lang-switch');
    for (var i = 0; i < list.length; i++) {
      list[i].addEventListener('scroll', function () { railState(this); }, { passive: true });
    }
  })();

  function update() {
    ticking = false;
    var y = scrollTop();
    if (!mq.matches) {
      if (on) { setCompact(false); anchorY = y; }
      syncToTop(y);
      lastY = y;
      return;
    }
    if (!on) {
      measure();
      /* only once the full grid has scrolled completely out of view — so no blank gap ever shows under the bar */
      if (y >= wrapTop + wrapH - 1) { setCompact(true, y > lastY); anchorY = y; }
      else anchorY = y;
    } else if (y < wrapTop + wrapH - 1) {
      setCompact(false);
      anchorY = y;
    }
    if (on) {
      if (y <= 4) { if (away) setAway(false); anchorY = y; }
      else if (!away && (y - anchorY) >= 4 && y > 120) { setAway(true); anchorY = y; }   /* down 4px+ → away */
      else if (away && (anchorY - y) >= 4) { setAway(false); anchorY = y; }              /* up 4px+ → back */
      else if ((!away && y < anchorY) || (away && y > anchorY)) anchorY = y;             /* anchor follows the moving side */
      updateRails();
    }
    syncToTop(y);
    lastY = y;
  }
  function onScroll() {
    if (ticking) return;
    ticking = true;
    if (window.requestAnimationFrame) window.requestAnimationFrame(update); else setTimeout(update, 16);
  }

  /* keep the tapped tab in view inside the compact strip */
  wrap.addEventListener('click', function (e) {
    if (!e.target || !e.target.closest) return;
    if (!e.target.closest('.mode-tab')) return;
    if (on) setTimeout(function () { centerActive(true); }, 0);
    setTimeout(updateRails, 60);
    setTimeout(updateRails, 320);
  });
  /* language chip tap (app.js re-renders the rails in the new UI language) */
  var ls = document.getElementById('langSwitch');
  if (ls) ls.addEventListener('click', function () { setTimeout(updateRails, 60); setTimeout(updateRails, 320); });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('orientationchange', onScroll);
  window.addEventListener('load', onScroll);
  if (mq.addEventListener) mq.addEventListener('change', onScroll);
  else if (mq.addListener) mq.addListener(onScroll);

  /* <html lang> is rewritten by app.js on every UI-language switch · hands-free bar open/close */
  try {
    if (window.MutationObserver) {
      new MutationObserver(applyToTopLabel).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
      var hf = document.getElementById('hfBar');
      if (hf) new MutationObserver(function () { if (toTop) toTop.classList.toggle('is-hf', hfOpen()); }).observe(hf, { attributes: true, attributeFilter: ['hidden'] });
    }
  } catch (e) { /* ignore */ }

  lastY = scrollTop();
  anchorY = lastY;
  update();
})();

/* PAGE LOAD = EVERYTHING FADES IN ONE AFTER ANOTHER, ONCE (owner, 2026-12-09 08:35: "oldal betöltés – legyen fade in minden
   egymás után, egyszer"): on the first load of a visit the header items, then every piece of the page that is on the screen
   fades in ROW BY ROW FROM THE TOP DOWN (owner 11:50: "egyszerre… ne jobbról balra, hanem fentről le"): everything on one line
   comes at the same moment, dropping in from slightly above; the next row 90 ms later; the bottom menu last.
   index.html hides header / page / footer / bottom menu from the first paint (html.yh-i-h / yh-i-a) so nothing flashes first.
   Content below the screen is left to the scroll reveal. Only once per page load – later pages and clicks use the normal fade.
   Off for "reduce motion" and /admin. */
(() => {
  const H = document.documentElement;
  const off = () => H.classList.remove('yh-i-h', 'yh-i-a');
  if (!H.classList.contains('yh-i-a')) return;
  const STEP = 90, MAXD = 2200;
  const T0 = performance.now();
  let next = 0, done = false;
  window.__yhIntro = true;
  const SPLIT = '#app>*, .wrap, #blocks, #res, .hero, .block, .svc, .svc-g, .svc-row, .tgb, .cat-tiles, .row4, .grid, .row-scroll, .crow, ' +
    '#chipBox, .chipbox, .page, .ab, .ab-grid, .hdr-r';
  const st = document.createElement('style');
  st.textContent = '@keyframes yhDrop{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:none}}' +
    '.yh-dn{animation:yhDrop .5s cubic-bezier(.2,.7,.2,1) both;animation-delay:var(--yh-d,0ms)}';
  document.head.appendChild(st);
  // one ROW = one moment: everything on the same line comes together, the rows follow each other from the top down
  const playRow = (row) => {
    const now = performance.now() - T0;
    next = Math.max(next, now);
    const d = Math.round(Math.min(next - now, MAXD)) + 'ms';
    next += STEP;
    row.forEach(el => {
      el.style.setProperty('--yh-d', d);
      el.classList.remove('yh-dn'); void el.offsetWidth; el.classList.add('yh-dn');
      el.addEventListener('animationend', () => el.classList.remove('yh-dn'), { once: true });
    });
  };
  const play = el => playRow([el]);
  const collect = (el, out) => {
    if (el.nodeType !== 1 || /^(SCRIPT|STYLE|LINK|META|TEMPLATE|BR|OPTION|SELECT)$/.test(el.tagName) || el.hidden) return;
    if (el.classList.contains('ssr') || el.classList.contains('yh-sr') || (el.closest && el.closest('.leaflet-container'))) return;
    const r = el.getBoundingClientRect();
    if (r.height < 2 && r.width < 2 && getComputedStyle(el).display !== 'contents') return;
    if (r.top >= innerHeight * .92 || r.left >= innerWidth || r.bottom < 0) return;      // off screen – scroll reveal / nothing
    if (el.matches(SPLIT) && el.children.length) { for (const c of el.children) collect(c, out); return; }
    out.push(el);
  };
  const run = list => {
    const out = []; list.forEach(el => collect(el, out));
    const rows = [];
    out.map(el => [el, el.getBoundingClientRect().top]).sort((a, b) => a[1] - b[1]).forEach(([el, top]) => {
      const r = rows[rows.length - 1];
      if (r && top - r.top < 24) r.els.push(el); else rows.push({ top, els: [el] });
    });
    rows.forEach(r => playRow(r.els));
  };

  const start = () => {
    if (document.body.classList.contains('adm-mode')) { off(); window.__yhIntro = false; return; }
    run([...document.querySelectorAll('.hdr-in>*')]);
    H.classList.remove('yh-i-h');
    const app = document.getElementById('app');
    let first = true, endT = 0;
    const finish = () => { if (done) return; done = true; window.__yhIntro = false; mo.disconnect(); off(); };
    const mo = new MutationObserver(ms => {
      if (document.body.classList.contains('adm-mode')) return finish();
      const added = [];
      for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1 && !n.classList.contains('ssr')) added.push(n);
      if (!added.length) return;
      // pieces still waiting for their turn: only the outermost new nodes count
      run(added.filter(n => !added.some(o => o !== n && o.contains(n))));
      if (first) {
        first = false;
        H.classList.remove('yh-i-a');
        const bn = document.querySelector('.bnav'); if (bn) play(bn);
        clearTimeout(endT); endT = setTimeout(finish, Math.min(next - (performance.now() - T0), MAXD) + 500);
      }
    });
    if (app) mo.observe(app, { childList: true, subtree: true });
    setTimeout(() => { if (first) { first = false; finish(); } }, 3000);   // the app never drew – show everything
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();

/* Fade-in for all new content (owner, 2026-11-24: "minden új tartalom fade in effekttel töltődjön – mobilon is, tabon is").
   Watches #app (every page / route change, cards, results, dashboard tabs) and the listing popup's details pane.
   Every element that gets added fades in; siblings added together come one after another (small stagger);
   photos fade in once they have loaded. Leaflet map internals are left alone. Off for "reduce motion". */
(() => {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const STILL = '.hero, #chipBox, .chipbox, .deal-tabs, .cat-tiles, #sbox, .more-panel';
  const SKIP = /^(SCRIPT|STYLE|LINK|META|TEMPLATE|BR|OPTION)$/;
  const isMap = el => (el.className && typeof el.className === 'string' && el.className.indexOf('leaflet') > -1) ||
    (el.closest && el.closest('.leaflet-container'));

  function img(el) {
    if (el.complete && el.naturalWidth) return;
    el.classList.add('yh-img');
    const done = () => el.classList.add('ld');
    el.addEventListener('load', done, { once: true });
    el.addEventListener('error', done, { once: true });
    setTimeout(done, 4000); // never leave a photo invisible
  }

  function fade(list) {
    let i = 0;
    for (const el of list) {
      if (el.nodeType !== 1 || SKIP.test(el.tagName) || isMap(el)) continue;
      if (el.classList && el.classList.contains('ssr')) continue;
      if (el.closest && el.closest('[data-nofade]')) { if (el.querySelectorAll) el.querySelectorAll('img').forEach(img); continue; }   // results swap: one fade on the whole list (app.js viewSearch)   // the server's hidden first HTML (for Google) never fades in – the app replaces it
      // the search area (title, category rows, search card, the two filter rows, filters panel) never fades – only the
      // listings do (owner, 2026-11-24 20:49); a whole page that holds it fades piece by piece around it
      if (el.closest && el.closest(STILL)) continue;
      if (el.querySelector && el.querySelector(STILL)) { fade(el.children); continue; }
      if (el.tagName === 'IMG') { img(el); continue; }
      el.style.setProperty('--yh-d', Math.min(i++, 8) * 40 + 'ms');
      el.classList.remove('yh-in'); void el.offsetWidth; el.classList.add('yh-in');
      el.addEventListener('animationend', () => el.classList.remove('yh-in'), { once: true });
      el.querySelectorAll('img').forEach(img);
      // cards inside a newly rendered page come in one after another
      el.querySelectorAll('.row4 > *, .grid > *, .row-scroll > *').forEach((c, k) => {
        c.style.setProperty('--yh-d', 120 + Math.min(k, 8) * 50 + 'ms');
        c.classList.add('yh-in');
        c.addEventListener('animationend', () => c.classList.remove('yh-in'), { once: true });
      });
    }
  }

  const watch = root => new MutationObserver(ms => {
    const added = [];
    for (const m of ms) for (const n of m.addedNodes) added.push(n);
    if (added.length && !window.__yhIntro) fade(added);
  }).observe(root, { childList: true, subtree: true });

  const start = () => {
    const app = document.getElementById('app');
    if (app) { watch(app); fade(app.children); }
    // popup details pane is created later by popup.js
    let popWatched = false;
    const findPop = () => {
      const p = !popWatched && document.querySelector('.apm-scroll');
      if (p) { popWatched = true; watch(p); bodyObs.disconnect(); }
    };
    const bodyObs = new MutationObserver(findPop);
    bodyObs.observe(document.body, { childList: true });
    findPop();
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();

/* Scroll reveal (owner, 2026-11-24: "az összes tartalom ahogy lefelé görgetek fade in"): content that starts below
   the screen stays hidden until it scrolls into view, then fades up; cards in one row come one after another.
   Content already on screen is left to the load fade above. Off for "reduce motion". */
(() => {
  if ((window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || !('IntersectionObserver' in window)) return;
  const st = document.createElement('style');
  st.textContent = '.yh-sr{opacity:0;transform:translateY(26px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1);transition-delay:var(--yh-sd,0ms)}.yh-sr.yh-sv{opacity:1;transform:none}';
  document.head.appendChild(st);
  // "minden tartalom" (owner, 2026-11-24 17:38): cards, headings, panels, About/How/FAQ blocks, partner and project
  // sections and the footer columns + bottom row – each piece on its own, so rows come one after another
  const SEL = ['.bh', '.row4>*', '.grid>*', '.row-scroll>*', '.mp-grid>*', '.panel', '.cta', '.exp', '.mine', '.page>*', '.empty',
    '.block-more', '.ab>*:not(.ab-grid)', '.ab-grid>*', '.pp-sec>*', '.pp-full>*', '.prj-main>*', '.prj-side>*', '.crumbs',
    '#app h2', '.yft-g>*', '.yft-b>*'].join(',');
  const reveal = el => {
    if (el.classList.contains('yh-sv')) return;
    io.unobserve(el); el.classList.add('yh-sv');
    setTimeout(() => { el.classList.remove('yh-sr', 'yh-sv'); el.style.removeProperty('--yh-sd'); }, 1300);
  };
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) reveal(e.target); }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  // backup for browsers where the observer is late: check on every scroll / resize
  const check = () => { const vh = innerHeight; document.querySelectorAll('.yh-sr:not(.yh-sv)').forEach(el => { if (el.getBoundingClientRect().top < vh * 0.95) reveal(el); }); };
  addEventListener('scroll', check, { passive: true }); addEventListener('resize', check);
  const seen = new WeakSet();
  const scan = () => {
    const vh = innerHeight, rows = new Map();
    document.querySelectorAll(SEL).forEach(el => {
      if (seen.has(el) || el.closest('.leaflet-container') || (el.parentElement && el.parentElement.closest('.yh-sr'))) return;
      const r = el.getBoundingClientRect();
      if (!r.height) return;
      seen.add(el);
      if (r.top < vh * 0.92) return;
      const p = el.parentElement, k = rows.get(p) || 0; rows.set(p, k + 1);
      el.style.setProperty('--yh-sd', Math.min(k, 6) * 80 + 'ms');
      el.classList.add('yh-sr'); io.observe(el);
    });
  };
  let q = 0;
  const later = () => { if (!q) q = requestAnimationFrame(() => { q = 0; scan(); }); };
  const start = () => { scan(); new MutationObserver(later).observe(document.body, { childList: true, subtree: true }); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();

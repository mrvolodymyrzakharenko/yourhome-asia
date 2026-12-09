// Search-card lists on phones/tablets (owner, 2026-11-24: "a disztrikt ne nyíljon meg teljes ablakra… a képernyő 25%-a
// látszódjon a tetejétől, aljától, jobbról, balról"): instead of the phone's full-screen picker, every select of the search
// card (District, Property type, Budget) opens our own small list in the middle of the screen – 25% of the screen stays free
// on every side (owner, later: a little bigger – 20% / 16% – with an X at the very top to close it), rounded, soft shadow, picked one red. The real <select> keeps the value (change event fired).
(function () {
  var mq = window.matchMedia('(max-width:900px)');
  var box = null, cur = null;
  function close() { if (box) { box.classList.remove('in'); var b = box; setTimeout(function () { b.remove(); }, 180); box = null; cur = null; } }
  // BUDGET BOX (owner, 2026-12-09 10:30: "sáv, amiben tud gépelni, és alatta csúszka… $0 – 50 millió… úgy nyíljon meg, mint a város"):
  // a select with data-range (search-card Budget) opens a box with a typed amount and a slider 0 … data-rmax of its first option.
  // The slider is cubic so small amounts stay easy to pick; Done writes the value into the select (own option if needed).
  function nice(v) { if (v <= 0) return 0; var m = Math.pow(10, Math.max(1, Math.floor(Math.log10(v)) - 1)); return Math.round(v / m) * m; }
  function fmt(v) { return '$' + Math.round(v).toLocaleString('en-US'); }
  function openRange(sel) {
    var rmax = +(sel.options[0] && sel.options[0].getAttribute('data-rmax')) || 50000000;
    var v0 = +sel.value || 0, anyTxt = (sel.options[0] && sel.options[0].textContent) || 'Any';
    var lab = (sel.getAttribute('data-maxlab') || sel.getAttribute('aria-label') || '').replace(/</g, '&lt;');
    box = document.createElement('div'); box.className = 'ypk ypk-rg';
    box.innerHTML = '<div class="ypk-bg"></div><div class="ypk-w" role="dialog" aria-label="' + lab.replace(/"/g, '&quot;') + '"><div class="ypk-h"><span>' + lab + '</span><button type="button" class="ypk-x" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>' +
      '<div class="yrg"><label class="yrg-in"><span>$</span><input type="text" inputmode="numeric" autocomplete="off" placeholder="' + anyTxt.replace(/"/g, '&quot;') + '"></label>' +
      '<input class="yrg-sl" type="range" min="0" max="1000" step="1" aria-label="' + lab.replace(/"/g, '&quot;') + '"><div class="yrg-sc"><span>$0</span><span>' + fmt(rmax) + '</span></div>' +
      '<div class="yrg-b"><button type="button" class="yrg-any">' + anyTxt.replace(/</g, '&lt;') + '</button><button type="button" class="yrg-ok">' + (sel.getAttribute('data-done') || 'Done').replace(/</g, '&lt;') + '</button></div></div></div>';
    document.body.appendChild(box);
    var inp = box.querySelector('.yrg-in input'), sl = box.querySelector('.yrg-sl'), val = v0;
    var toPos = function (v) { return Math.round(1000 * Math.cbrt(Math.min(v, rmax) / rmax)); }, toVal = function (p) { return nice(rmax * Math.pow(p / 1000, 3)); };
    var paint = function () { sl.style.setProperty('--p', (sl.value / 10) + '%'); };
    var show = function () { inp.value = val ? Math.round(val).toLocaleString('en-US') : ''; sl.value = toPos(val); paint(); };
    show();
    sl.addEventListener('input', function () { val = toVal(+sl.value); inp.value = val ? Math.round(val).toLocaleString('en-US') : ''; paint(); });
    inp.addEventListener('input', function () { var d = inp.value.replace(/[^0-9]/g, ''); val = d ? Math.min(+d, 999999999) : 0; sl.value = toPos(val); paint(); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); box.querySelector('.yrg-ok').click(); } });
    var set = function (v) {
      if (!v) { sel.value = ''; } else { var o = null; for (var k = 0; k < sel.options.length; k++) if (+sel.options[k].value === v) o = sel.options[k];
        if (!o) { [].slice.call(sel.querySelectorAll('option[data-own]')).forEach(function (x) { x.remove(); }); o = document.createElement('option'); o.value = String(v); o.setAttribute('data-own', ''); o.textContent = '≤ ' + fmt(v); sel.insertBefore(o, sel.options[1] || null); }
        sel.value = String(v); }
      sel.dispatchEvent(new Event('change', { bubbles: true })); sel.dispatchEvent(new Event('input', { bubbles: true }));
    };
    requestAnimationFrame(function () { box && box.classList.add('in'); });
    box.addEventListener('click', function (e) {
      if (e.target.closest('.yrg-ok')) { set(Math.round(val)); return close(); }
      if (e.target.closest('.yrg-any')) { set(0); return close(); }
      if (e.target.classList.contains('ypk-bg') || e.target.closest('.ypk-x')) close();
    });
  }
  function open(sel) {
    close(); cur = sel;
    if (sel.hasAttribute('data-range')) return openRange(sel);
    box = document.createElement('div'); box.className = 'ypk' + (sel.hasAttribute('data-all') ? ' ypk-all' : '');
    var lab = sel.getAttribute('aria-label') || '';
    if (!lab) { var lw = sel.closest('.f') || sel.closest('label') || (sel.id && document.querySelector('label[for="' + sel.id + '"]')); var ln = lw ? (lw.querySelector('label') || lw) : null; var fc = ln && ln.firstChild; lab = ((fc && fc.textContent) || (ln && ln.textContent) || '').replace(/^\W+/, '').trim().slice(0, 40); }
    var h = '<div class="ypk-bg"></div><div class="ypk-w" role="listbox" aria-label="' + lab.replace(/"/g, '&quot;') + '"><div class="ypk-h"><span>' + lab.replace(/</g, '&lt;') + '</span><button type="button" class="ypk-x" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div class="ypk-l">';
    var lastG = null;
    for (var i = 0; i < sel.options.length; i++) {
      var o = sel.options[i]; if (o.hidden) continue;
      // Property type list: no "Any" row (owner, 2026-11-27 08:24: "az any oda nem kell") – tapping the picked type again clears it
      if (sel.hasAttribute('data-all') && o.value === '') continue;
      // option groups (Property type, owner 2026-11-26): the group name centred with a thin line under it, its items below
      var g = o.parentNode && o.parentNode.tagName === 'OPTGROUP' ? o.parentNode : null;
      if (g && g !== lastG) h += '<div class="ypk-g" role="presentation">' + (g.label || '').replace(/</g, '&lt;') + '</div>';
      lastG = g;
      if (o.hasAttribute('data-sep')) h += '<i class="ypk-sep" aria-hidden="true"></i>';
      h += '<button type="button" data-i="' + i + '"' + (o.disabled ? ' disabled' : '') + ' class="' + (i === sel.selectedIndex ? 'on' : '') + '">' + o.textContent.replace(/</g, '&lt;') + '</button>';
    }
    box.innerHTML = h + '</div></div>';
    document.body.appendChild(box);
    requestAnimationFrame(function () { box && box.classList.add('in'); var on = box && box.querySelector('.on'); if (on) on.scrollIntoView({ block: 'center' }); });
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-i]');
      if (b) { var s = cur; var ix = +b.dataset.i; if (s.hasAttribute('data-all') && ix === s.selectedIndex) { for (var k = 0; k < s.options.length; k++) if (s.options[k].value === '') { ix = k; break; } } s.selectedIndex = ix; s.dispatchEvent(new Event('change', { bubbles: true })); s.dispatchEvent(new Event('input', { bubbles: true })); }
      if (b || e.target.classList.contains('ypk-bg') || e.target.closest('.ypk-x')) close();
    });
  }
  // also the More filters selects on EVERY screen (owner, 2026-11-24 17:28: the native list was ugly – "szép, gömbölyű, szélesebb")
  // EVERY list of the search area opens our rounded list on every screen – search card, More filters, Newest (owner, 2026-11-24 17:28: "legyen egységesen szép")
  // EVERY <select> ON THE WHOLE SITE (owner, 2026-11-25 11:23, screenshot of the phone's full-screen list in the post form:
  // "sose nézzen ki így a választási menü… legyen olyan, mint a fő oldalon, picibe"): post form, dashboard, partner form, header
  // language / currency, agent profile – all open this small list. Only <select multiple> / size>1 / data-native keep the native one.
  function hit(e) { if (!e.target.closest) return null; var s = e.target.closest('select'); return s && !s.disabled && !s.multiple && !(s.size > 1) && !s.hasAttribute('data-native') ? s : null; }
  document.addEventListener('mousedown', function (e) { if (hit(e)) e.preventDefault(); }, true);
  document.addEventListener('touchstart', function (e) { if (hit(e)) e.preventDefault(); }, { capture: true, passive: false });
  document.addEventListener('touchend', function (e) { var s = hit(e); if (s) { e.preventDefault(); open(s); } }, { capture: true, passive: false });
  document.addEventListener('click', function (e) { var s = hit(e); if (s) { e.preventDefault(); open(s); } }, true);
  window.yhPickOpen = open;   // app.js opens the full type list from the category strip's "More" tile
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  window.addEventListener('hashchange', close); window.addEventListener('popstate', close);
})();

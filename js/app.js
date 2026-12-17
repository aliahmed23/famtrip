/* Renders the site from data/*.js. Content lives in the data files, not here. */
(function () {
  'use strict';

  var STORE_KEY = 'retreat-groceries-v1';
  var MEAL_ORDER = [['breakfast', 'Breakfast'], ['lunch', 'Lunch'], ['dinner', 'Dinner'], ['dessert', 'Dessert & treats']];
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function parseDate(iso) {
    var p = iso.split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }
  function dateParts(iso) {
    var d = parseDate(iso);
    return { mon: MONTHS[d.getMonth()], day: d.getDate(), weekday: WEEKDAYS[d.getDay()] };
  }
  function $(sel) { return document.querySelector(sel); }
  // Titles: keep hyphenated words like "A-frame" from wrapping at the hyphen.
  function title(s) { return esc(s).replace(/-/g, '\u2011'); }

  /* ---------- Tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function showTab(id, focus) {
    var found = tabs.some(function (t) { return t.dataset.tab === id; });
    if (!found) id = tabs[0].dataset.tab;
    tabs.forEach(function (t) {
      var on = t.dataset.tab === id;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    document.querySelectorAll('.panel').forEach(function (p) { p.hidden = p.id !== id; });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () {
      showTab(t.dataset.tab);
      if (history.replaceState) history.replaceState(null, '', '#' + t.dataset.tab);
    });
    t.addEventListener('keydown', function (e) {
      var dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!dir) return;
      e.preventDefault();
      tabs[(i + dir + tabs.length) % tabs.length].click();
      tabs.forEach(function (x) { if (x.classList.contains('active')) x.focus(); });
    });
  });
  // In-page links like <a href="#itinerary"> or "#food/dec-27" switch tabs and scroll.
  function routeFromHash() {
    var h = location.hash.replace('#', '');
    var parts = h.split('/');
    showTab(parts[0] || 'trip');
    if (parts[1]) {
      var el = document.getElementById(parts[1]);
      if (el) setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
    }
  }
  window.addEventListener('hashchange', routeFromHash);
  // Re-run routing when a link points at the hash we're already on (no hashchange fires).
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a && a.getAttribute('href') === location.hash) routeFromHash();
  });

  /* ---------- Trip tab: family evenings ---------- */
  function renderEvenings() {
    var el = $('#evenings');
    if (!el) return;
    el.innerHTML = window.ITINERARY.days.filter(function (d) { return d.main; }).map(function (d) {
      var p = dateParts(d.date);
      return '<a class="evening" href="#itinerary/day-' + esc(d.date) + '">' +
        '<span class="evening-icon">' + icon(d.main.icon) + '</span>' +
        '<span class="evening-date">' + esc(p.weekday) + ' · ' + p.mon + ' ' + p.day + '</span>' +
        '<span class="evening-title">' + esc(d.main.title) + '</span></a>';
    }).join('');
  }

  /* ---------- Sun times ---------- */
  var SUN_TZ = (window.PLACES && window.PLACES.timeZone) || 'America/Detroit';
  function place(id) { return window.PLACES && window.PLACES.places[id]; }
  function sunFor(id, ymd) { var pl = place(id); return pl && window.SunTimes ? window.SunTimes.compute(ymd, pl.lat, pl.lon) : null; }
  function hm(date) { return window.SunTimes.format(date, SUN_TZ); }
  function sunBlock(d) {
    var rows = (d.sun || []).map(function (id) {
      var pl = place(id), t = sunFor(id, d.date);
      if (!t) return '';
      return '<div class="sun-place"><div class="sun-name">' + esc(pl.name) + '</div><dl class="sun-grid">' +
        '<div>' + icon('sunrise') + '<dt>Sunrise</dt><dd>' + hm(t.sunrise) + '</dd></div>' +
        '<div>' + icon('sun') + '<dt>Highest</dt><dd>' + hm(t.noon) + '</dd></div>' +
        '<div>' + icon('sunset') + '<dt>Sunset</dt><dd>' + hm(t.sunset) + '</dd></div>' +
        '</dl></div>';
    }).join('');
    return rows ? '<div class="sun-times">' + rows + '</div>' : '';
  }

  /* Run fn now and at the start of every minute; stop when it returns false. */
  function everyMinute(fn) {
    var timer;
    function run() {
      clearTimeout(timer);
      if (fn() !== false) timer = setTimeout(run, 60000 - Date.now() % 60000 + 50);
    }
    // Phones pause timers in the background; refresh when the page is shown again.
    document.addEventListener('visibilitychange', function () { if (!document.hidden) run(); });
    run();
  }

  /* Header: the sun right now at one place (Northport by default). */
  function startSunNow() {
    var box = document.getElementById('sun-now');
    var id = window.PLACES && window.PLACES.headerSun, pl = place(id);
    if (!box || !pl || !window.SunTimes) return;
    function dur(ms) {
      var m = Math.max(0, Math.round(ms / 60000)), h = Math.floor(m / 60);
      return h ? h + 'h ' + (m % 60) + 'm' : (m % 60) + 'm';
    }
    everyMinute(function () {
      var now = Date.now(), ymd = window.SunTimes.todayIn(SUN_TZ, new Date(now)), t = sunFor(id, ymd);
      var status, f; // f: 0..1 across the daytime arc, or null at night
      if (now < t.sunrise) { status = 'Before sunrise · rises in ' + dur(t.sunrise - now); f = null; }
      else if (now < t.sunset) { status = 'Sun up · sets in ' + dur(t.sunset - now); f = (now - t.sunrise) / (t.sunset - t.sunrise); }
      else { status = 'After sunset · rises ' + hm(sunFor(id, window.SunTimes.addDays(ymd, 1)).sunrise); f = null; }
      // Mini sun arc: horizon line, dashed path, sun dot (below the horizon at night).
      var x = f === null ? (now < t.sunrise ? 6 : 50) : 28 - 22 * Math.cos(Math.PI * f);
      var y = f === null ? 25 : 22 - 17 * Math.sin(Math.PI * f);
      box.querySelector('.sun-arc').innerHTML =
        '<path d="M6 22A22 17 0 0 1 50 22" fill="none" stroke="#a9b5ab" stroke-width="1.2" stroke-dasharray="2 3"/>' +
        '<path d="M2 22H54" stroke="#65746a" stroke-width="1.2"/>' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.5" fill="#b8733f"' + (f === null ? ' opacity=".35"' : '') + '/>';
      box.querySelector('.sun-now-status').textContent = status;
      box.querySelector('.sun-now-times').innerHTML =
        '<span>' + icon('sunrise') + hm(t.sunrise) + '</span><span>' + icon('sun') + hm(t.noon) + '</span><span>' + icon('sunset') + hm(t.sunset) + '</span>';
      box.querySelector('.sun-now-label').textContent = pl.name + ' now';
      box.setAttribute('aria-label', pl.name + ' now: ' + status + '. Sunrise ' + hm(t.sunrise) + ', sun highest ' + hm(t.noon) + ', sunset ' + hm(t.sunset) + '.');
      box.hidden = false;
    });
  }

  /* ---------- Itinerary ---------- */
  function renderItinerary() {
    var data = window.ITINERARY;
    $('#itinerary-intro').textContent = data.intro || '';
    $('#days').innerHTML = data.days.map(function (d) {
      var p = dateParts(d.date);
      var acts = d.activities.map(function (a) {
        return '<li>' + icon(a.icon) + '<span>' + esc(a.text) +
          (a.time ? ' <span class="pill time">' + esc(a.time) + '</span>' : '') +
          (a.optional ? ' <span class="pill">optional</span>' : '') + '</span></li>';
      }).join('');
      var main = '';
      if (d.main) {
        var list = d.main.list || d.main.prompts || [];
        main = '<div class="main-activity">' +
          '<div class="main-head">' + icon(d.main.icon, 'icon-lg') +
          '<div><div class="eyebrow">Main family activity' + (d.main.when ? ' · ' + esc(d.main.when) : '') + '</div>' +
          '<h4>' + title(d.main.title) + '</h4></div></div>' +
          (d.main.description ? '<p>' + esc(d.main.description) + '</p>' : '') +
          (list.length
            ? '<div class="main-list"><div class="main-list-title">' + esc(d.main.listTitle || 'Conversation starters') + '</div><ul>' +
              list.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ul></div>'
            : '') +
          '</div>';
      } else if (d.anchor) {
        main = '<div class="anchor">' + icon('snow') + '<span><b>Today’s anchor:</b> ' + esc(d.anchor) + '</span></div>';
      }
      return '<article class="card day' + (d.main ? ' featured' : '') + '" id="day-' + esc(d.date) + '">' +
        '<div class="date-block"><span>' + p.mon + '</span><strong>' + p.day + '</strong><span>' + p.weekday.slice(0, 3) + '</span></div>' +
        '<div class="day-body">' +
        '<h3>' + title(d.title) + '</h3>' +
        '<p class="theme">' + esc(d.theme) + '</p>' +
        '<ol class="activities">' + acts + '</ol>' +
        main +
        sunBlock(d) +
        (d.stay ? '<p class="stay">' + icon('pin') + 'Tonight: ' + esc(d.stay) + '</p>' : '') +
        '</div></article>';
    }).join('');
  }

  /* ---------- Food ---------- */
  function roleLine(m) {
    if (m.eatingOut) return m.place ? '<span class="place">' + icon('pin') + esc(m.place) + '</span>' : '';
    function who(v) { return !v || v === 'TBD' ? '<span class="tbd">TBD</span>' : esc(v); }
    return '<span class="roles"><span>Cook: ' + who(m.cookingLead) + '</span><span>Cleanup: ' + who(m.cleanup) + '</span></span>';
  }
  function renderMeals() {
    var data = window.MEALS;
    $('#food-intro').textContent = data.intro || '';
    $('#meals').innerHTML = data.days.map(function (d) {
      var p = dateParts(d.date);
      var rows = MEAL_ORDER.filter(function (k) { return d.meals[k[0]]; }).map(function (k) {
        var m = d.meals[k[0]];
        return '<div class="meal' + (k[0] === 'dessert' ? ' treat' : '') + '">' +
          '<div class="meal-label">' + k[1] + '</div>' +
          '<div class="meal-dish">' + esc(m.dish) + '</div>' + roleLine(m) + '</div>';
      }).join('');
      return '<article class="card meal-card' + (d.evening ? ' featured' : '') + '" id="meals-' + esc(d.date) + '">' +
        (d.photo ? '<div class="photo-wrap"><img src="' + esc(d.photo) + '" alt="' + esc(d.photoAlt || '') + '" decoding="async" width="900" height="600">' +
          (d.treatPhoto ? '<img class="treat-photo" src="' + esc(d.treatPhoto) + '" alt="' + esc(d.treatPhotoAlt || '') + '" decoding="async" width="200" height="200">' : '') +
          (d.evening ? '<a class="badge" href="#itinerary/day-' + esc(d.date) + '">' + esc(d.evening) + '</a>' : '') + '</div>' : '') +
        '<div class="meal-body"><div class="date">' + p.weekday.toUpperCase() + ' · ' + p.mon.toUpperCase() + ' ' + p.day + '</div>' +
        '<h3>' + title(d.where) + '</h3>' + rows + '</div></article>';
    }).join('');
  }

  /* ---------- Groceries ---------- */
  function loadChecked() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveChecked(state) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* private mode: progress just won't persist */ }
  }
  var checked = loadChecked();

  function allItems() {
    return window.GROCERIES.categories.reduce(function (a, c) { return a.concat(c.items); }, []);
  }
  function updateProgress() {
    var items = allItems();
    var done = items.filter(function (i) { return checked[i.id]; }).length;
    var pct = items.length ? Math.round(done / items.length * 100) : 0;
    $('#progress-text').textContent = done + ' of ' + items.length + ' items';
    $('#progress-pct').textContent = pct + '%';
    $('#progress-bar').style.width = pct + '%';
    $('#progress').setAttribute('aria-valuenow', pct);
    window.GROCERIES.categories.forEach(function (c) {
      var n = c.items.filter(function (i) { return checked[i.id]; }).length;
      var el = document.getElementById('count-' + c.id);
      if (el) el.textContent = n + '/' + c.items.length;
    });
  }
  function renderGroceries() {
    var g = window.GROCERIES;
    $('#grocery-meta').textContent = [g.shopping, g.note].filter(Boolean).join(' · ');
    $('#grocery-groups').innerHTML = g.categories.map(function (c) {
      return '<section class="group"><h4>' + esc(c.name) + ' <span class="count" id="count-' + esc(c.id) + '"></span></h4><ul>' +
        c.items.map(function (i) {
          return '<li><label class="item"><input type="checkbox" data-id="' + esc(i.id) + '"' + (checked[i.id] ? ' checked' : '') + '>' +
            '<span class="box">' + icon('check') + '</span>' +
            '<span class="item-text"><span class="item-name">' + esc(i.name) + '</span>' +
            '<span class="item-for">' + esc(i.for || '') + (i.check ? ' · <em>check cabin first</em>' : '') + '</span></span>' +
            '<span class="qty">' + esc(i.qty) + '</span></label></li>';
        }).join('') + '</ul></section>';
    }).join('');
    $('#grocery-groups').addEventListener('change', function (e) {
      var id = e.target.dataset && e.target.dataset.id;
      if (!id) return;
      if (e.target.checked) checked[id] = true; else delete checked[id];
      saveChecked(checked);
      updateProgress();
    });
    updateProgress();
  }

  function groceryText() {
    var g = window.GROCERIES;
    var lines = ['Ahmed Family Winter Retreat · Grocery list', g.shopping || '', ''];
    g.categories.forEach(function (c) {
      lines.push(c.name.toUpperCase());
      c.items.forEach(function (i) {
        lines.push((checked[i.id] ? '[x] ' : '[ ] ') + i.name + ' — ' + i.qty + (i.check ? ' (check cabin first)' : ''));
      });
      lines.push('');
    });
    return lines.join('\n').trim();
  }
  function flash(msg) {
    var s = $('#grocery-status');
    s.textContent = msg;
    clearTimeout(flash.t);
    flash.t = setTimeout(function () { s.textContent = ''; }, 2500);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { /* fall through */ }
      document.body.removeChild(ta);
      ok ? resolve() : reject();
    });
  }
  $('#copy-list').addEventListener('click', function () {
    var text = groceryText();
    copyText(text).then(function () { flash('Copied to clipboard'); }, function () { window.prompt('Copy the grocery list:', text); });
  });
  $('#reset-list').addEventListener('click', function () {
    if (!window.confirm('Uncheck every grocery item on this device?')) return;
    checked = {};
    saveChecked(checked);
    document.querySelectorAll('#grocery-groups input').forEach(function (b) { b.checked = false; });
    updateProgress();
    flash('List reset');
  });

  if (window.RouteSchematic && window.ROUTE) window.RouteSchematic(document.getElementById('route'), window.ROUTE);
  /* ---------- Header countdown (days, hours, minutes; no seconds) ---------- */
  function startCountdown() {
    var cfg = window.ITINERARY && window.ITINERARY.countdown;
    var box = document.getElementById('countdown');
    if (!cfg || !box) return;
    var departs = new Date(cfg.departs).getTime();
    var timeEl = document.getElementById('countdown-time'), labelEl = document.getElementById('countdown-label');
    function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
    function tick() {
      var now = Date.now();
      if (isNaN(departs) || now >= departs) { box.hidden = true; return false; }
      box.hidden = false;
      var mins = Math.floor((departs - now) / 60000);
      var d = Math.floor(mins / 1440), h = Math.floor(mins % 1440 / 60), m = mins % 60;
      var parts = (d ? [[d, 'd']] : []).concat([[h, 'h'], [m, 'm']]);
      timeEl.innerHTML = parts.map(function (p) { return '<span class="num">' + p[0] + '</span><span class="unit">' + p[1] + '</span>'; }).join('');
      labelEl.textContent = cfg.label || '';
      box.setAttribute('role', 'timer');
      box.setAttribute('aria-label', (d ? plural(d, 'day') + ', ' : '') + plural(h, 'hour') + ', ' + plural(m, 'minute') + ' ' + (cfg.label || ''));
      return true;
    }
    everyMinute(tick);
  }

  startCountdown();
  startSunNow();
  renderEvenings();
  renderItinerary();
  renderMeals();
  renderGroceries();
  routeFromHash();
})();

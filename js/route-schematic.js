/*
 * RouteSchematic — a vertical, distance-scaled route diagram.
 *
 *   var r = RouteSchematic(containerEl, window.ROUTE, { pxPerMile: 3.2 });
 *   r.layout();   // re-measure (also runs automatically on resize)
 *
 * Markers sit at cumulative-mileage positions. Labels are real HTML (so they
 * wrap at any width and are read by screen readers); if they would overlap,
 * they are nudged apart with a least-squares fit and joined to their
 * markers by leader lines. Lines, markers and shading are an SVG layer.
 */
(function () {
  'use strict';

  var SVGNS = 'http://www.w3.org/2000/svg';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtMiles(m) {
    return (Math.round(m * 10) / 10).toLocaleString('en-US') + ' mi';
  }
  function fmtTime(min, long) {
    var h = Math.floor(min / 60), m = min % 60;
    if (long) return (h ? h + ' hr ' : '') + (m ? m + ' min' : '');
    return (h ? h + 'h ' : '') + (m < 10 && h ? '0' : '') + m + 'm';
  }
  function svg(tag, attrs, parent) {
    var el = document.createElementNS(SVGNS, tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  }

  /* Pool-adjacent-violators: least-squares fit of a non-decreasing sequence. */
  function isotonic(values) {
    var blocks = [];
    values.forEach(function (v) {
      blocks.push({ sum: v, n: 1 });
      while (blocks.length > 1) {
        var b = blocks[blocks.length - 1], a = blocks[blocks.length - 2];
        if (a.sum / a.n <= b.sum / b.n) break;
        a.sum += b.sum; a.n += b.n; blocks.pop();
      }
    });
    var out = [];
    blocks.forEach(function (b) { for (var i = 0; i < b.n; i++) out.push(b.sum / b.n); });
    return out;
  }

  /* Totals for the summary metrics. */
  function summarize(data) {
    return data.stops.reduce(function (t, s) {
      t.miles += s.miles || 0;
      t.minutes += s.minutes || 0;
      if (s.charging && s.charging.fast) t.fast += 1;
      return t;
    }, { miles: 0, minutes: 0, fast: 0 });
  }

  function RouteSchematic(root, data, opts) {
    opts = opts || {};
    var ppm = opts.pxPerMile || 3.2;   // vertical pixels per mile
    var topPad = 46, gap = 14, R = 11;
    var journeys = {};
    data.journeys.forEach(function (j) { journeys[j.id] = j; });
    var stops = data.stops;
    var cum = 0;
    var miles = stops.map(function (s) { cum += s.miles || 0; return cum; });
    var totals = summarize(data);

    /* ----- Static markup ----- */
    var describe = stops.map(function (s, i) {
      return (i + 1) + '. ' + s.name + (i ? ', ' + s.miles + ' miles and ' + fmtTime(s.minutes, true) + ' from ' + stops[i - 1].name : ', start');
    }).join('; ');

    root.classList.add('route');
    root.innerHTML =
      '<ul class="route-legend">' +
        data.journeys.map(function (j) {
          return '<li><span class="swatch" style="background:' + esc(j.color) + '"></span>' + esc(j.label) + '</li>';
        }).join('') +
        '<li><span class="swatch dot"></span>Overnight stay</li>' +
      '</ul>' +
      '<figure class="route-figure" aria-labelledby="route-desc">' +
        '<p id="route-desc" class="sr-only">Route schematic, ' + Math.round(totals.miles) + ' miles in ' + stops.length +
          ' stops, spaced by driving distance: ' + esc(describe) + '.</p>' +
        '<div class="route-canvas">' +
          '<svg class="route-svg" aria-hidden="true" focusable="false"></svg>' +
          '<ol class="route-stops">' +
            stops.map(function (s, i) {
              var j = journeys[s.journey] || data.journeys[0];
              var icons = (s.icon ? icon(s.icon) : '') + (s.charging ? '<span title="' + esc(s.charging.label) + '">' + icon('bolt', 'bolt') + '</span>' : '');
              return '<li class="route-stop" style="--c:' + esc(j.color) + '">' +
                (i ? '<div class="route-leg">' + fmtMiles(s.miles) + ' · ' + fmtTime(s.minutes, true) + '</div>' : '') +
                (s.date ? '<div class="route-date">' + esc(s.date) + '</div>' : '') +
                '<h4 class="route-name"><span class="sr-only">Stop ' + (i + 1) + ': </span>' + esc(s.name) +
                  (icons ? ' <span class="route-icons">' + icons + '</span>' : '') + '</h4>' +
                (s.subtitle ? '<div class="route-sub">' + esc(s.subtitle) + '</div>' : '') +
                '<ul class="route-details">' + (s.details || []).map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul>' +
                '</li>';
            }).join('') +
          '</ol>' +
        '</div>' +
      '</figure>' +
      '<dl class="route-metrics">' +
        '<div><dt>Total route</dt><dd>' + Math.round(totals.miles) + ' <small>miles</small></dd></div>' +
        '<div><dt>Driving time</dt><dd>' + fmtTime(totals.minutes) + '</dd></div>' +
        '<div><dt>Fast charging stops</dt><dd>' + totals.fast + '</dd></div>' +
      '</dl>' +
      (data.mapsUrl ? '<a class="route-maps" href="' + esc(data.mapsUrl) + '" target="_blank" rel="noopener">' + icon('pin') + 'Open route in Google Maps <span aria-hidden="true">↗</span></a>' : '') +
      '<p class="route-foot">' + esc(data.footnote || '') + (data.returnNote ? '<br>' + esc(data.returnNote) : '') + '</p>';

    var canvas = root.querySelector('.route-canvas');
    var svgEl = root.querySelector('.route-svg');
    var labels = Array.prototype.slice.call(root.querySelectorAll('.route-stop'));

    /* ----- Layout (runs on load and on every resize) ----- */
    function layout() {
      var W = canvas.clientWidth;
      if (!W) return; // hidden tab: ResizeObserver will call again when shown
      var narrow = W < 360;
      var lineX = narrow ? 38 : 58;
      var labelX = lineX + R + (narrow ? 20 : 30);
      var markerY = miles.map(function (m) { return topPad + m * ppm; });

      // Measure labels at their final width.
      var heights = [], anchor = [];
      labels.forEach(function (el) {
        el.style.left = labelX + 'px';
        heights.push(el.offsetHeight);
        var name = el.querySelector('.route-name');
        anchor.push(name.offsetTop + name.offsetHeight / 2);
      });

      // Ideal: each name centred on its marker. Fit non-overlapping positions.
      var offset = [], acc = 0;
      heights.forEach(function (h) { offset.push(acc); acc += h + gap; });
      var fit = isotonic(markerY.map(function (y, i) { return y - anchor[i] - offset[i]; }));
      var top = fit.map(function (z, i) { return z + offset[i]; });
      for (var i = 0; i < top.length; i++) {          // keep inside the top edge
        var min = i ? top[i - 1] + heights[i - 1] + gap : 4;
        if (top[i] < min) top[i] = min;
      }
      labels.forEach(function (el, i) { el.style.top = top[i] + 'px'; });

      var lastY = markerY[markerY.length - 1];
      var scaleLen = (data.scaleMiles || 50) * ppm;
      var scaleTop = lastY + 44;
      var labelsBottom = top[top.length - 1] + heights[heights.length - 1];
      var H = Math.ceil(Math.max(labelsBottom, scaleTop + scaleLen + 10) + 24);
      canvas.style.height = H + 'px';

      // Draw.
      svgEl.setAttribute('width', W);
      svgEl.setAttribute('height', H);
      svgEl.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      while (svgEl.firstChild) svgEl.removeChild(svgEl.firstChild);

      // Travel-day shading: each journey spans from its first departure to its last arrival.
      var bands = [];
      stops.forEach(function (s, i) {
        if (!i) return;
        var b = bands[bands.length - 1];
        if (!b || b.id !== s.journey) bands.push(b = { id: s.journey, from: markerY[i - 1] });
        b.to = markerY[i];
      });
      bands.forEach(function (b, k) {
        var y0 = k ? b.from : 0, y1 = k === bands.length - 1 ? H : b.to;
        svg('rect', { x: 0, y: y0, width: W, height: y1 - y0, fill: journeys[b.id].tint }, svgEl);
      });

      // Route line, one segment per leg, coloured by journey.
      stops.forEach(function (s, i) {
        if (!i) return;
        svg('line', { x1: lineX, y1: markerY[i - 1], x2: lineX, y2: markerY[i], stroke: journeys[s.journey].color, 'stroke-width': 4, 'stroke-linecap': 'round' }, svgEl);
        // Distance written along the line where the leg is long enough.
        var txt = fmtMiles(s.miles) + ' · ' + fmtTime(s.minutes, true);
        var len = markerY[i] - markerY[i - 1];
        if (len > txt.length * 6.5 + 60) {
          var cy = (markerY[i] + markerY[i - 1]) / 2;
          var t = svg('text', { x: lineX - 16, y: cy, 'text-anchor': 'middle', transform: 'rotate(-90 ' + (lineX - 16) + ' ' + cy + ')', class: 'route-svg-leg' }, svgEl);
          t.textContent = txt;
        }
      });

      // Leader lines from each marker to its label's name.
      labels.forEach(function (el, i) {
        var my = markerY[i], ly = top[i] + anchor[i], x0 = lineX + R + 3, x1 = labelX - 6;
        var d = Math.abs(ly - my) < 2
          ? 'M' + x0 + ' ' + my + 'H' + x1
          : 'M' + x0 + ' ' + my + 'H' + (x0 + 5) + 'L' + (x1 - 6) + ' ' + ly + 'H' + x1;
        svg('path', { d: d, fill: 'none', stroke: '#a9b5ab', 'stroke-width': 1 }, svgEl);
      });

      // Numbered markers.
      stops.forEach(function (s, i) {
        var c = journeys[s.journey].color;
        svg('circle', { cx: lineX, cy: markerY[i], r: R, fill: s.stay ? c : '#fffdf7', stroke: c, 'stroke-width': 2 }, svgEl);
        var n = svg('text', { x: lineX, y: markerY[i] + 4, 'text-anchor': 'middle', class: 'route-svg-num', fill: s.stay ? '#fffdf7' : c }, svgEl);
        n.textContent = i + 1;
      });

      // Scale bar.
      var sx = lineX, s0 = scaleTop, s1 = scaleTop + scaleLen;
      svg('path', { d: 'M' + (sx - 5) + ' ' + s0 + 'H' + (sx + 5) + 'M' + sx + ' ' + s0 + 'V' + s1 + 'M' + (sx - 5) + ' ' + s1 + 'H' + (sx + 5), stroke: '#65746a', 'stroke-width': 1.2, fill: 'none' }, svgEl);
      var sl = svg('text', { x: sx - 14, y: (s0 + s1) / 2, 'text-anchor': 'middle', transform: 'rotate(-90 ' + (sx - 14) + ' ' + ((s0 + s1) / 2) + ')', class: 'route-svg-leg' }, svgEl);
      sl.textContent = (data.scaleMiles || 50) + ' miles';
    }

    var frame;
    function schedule() { cancelAnimationFrame(frame); frame = requestAnimationFrame(layout); }
    if (window.ResizeObserver) new ResizeObserver(schedule).observe(canvas);
    else window.addEventListener('resize', schedule);
    layout();

    return { layout: layout, totals: totals };
  }

  RouteSchematic.summarize = summarize;
  window.RouteSchematic = RouteSchematic;
})();

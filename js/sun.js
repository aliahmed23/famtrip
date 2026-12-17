/*
 * SunTimes — sunrise, solar noon (sun at its highest) and sunset for any
 * date and place, using the NOAA solar calculator equations (Meeus).
 * Accurate to about a minute at Michigan latitudes. No network needed.
 *
 *   SunTimes.compute("2026-12-28", 45.13, -85.62)
 *     → { sunrise: Date, noon: Date, sunset: Date, altitude: degrees at noon }
 *   SunTimes.format(date, "America/Detroit")  → "5:07 PM"
 *   SunTimes.todayIn("America/Detroit")       → "2026-12-14"
 */
(function () {
  'use strict';
  var rad = Math.PI / 180, deg = 180 / Math.PI;

  // Solar declination and equation of time for a Julian day.
  function solar(jd) {
    var T = (jd - 2451545) / 36525;
    var L0 = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360;
    var M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
    var e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
    var C = Math.sin(M * rad) * (1.914602 - T * (0.004817 + 0.000014 * T)) +
            Math.sin(2 * M * rad) * (0.019993 - 0.000101 * T) + Math.sin(3 * M * rad) * 0.000289;
    var omega = 125.04 - 1934.136 * T;
    var lambda = L0 + C - 0.00569 - 0.00478 * Math.sin(omega * rad);
    var eps0 = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60;
    var eps = eps0 + 0.00256 * Math.cos(omega * rad);
    var decl = Math.asin(Math.sin(eps * rad) * Math.sin(lambda * rad)) * deg;
    var y = Math.pow(Math.tan(eps * rad / 2), 2);
    var eqTime = 4 * deg * (y * Math.sin(2 * L0 * rad) - 2 * e * Math.sin(M * rad) +
      4 * e * y * Math.sin(M * rad) * Math.cos(2 * L0 * rad) -
      0.5 * y * y * Math.sin(4 * L0 * rad) - 1.25 * e * e * Math.sin(2 * M * rad));
    return { decl: decl, eqTime: eqTime };
  }

  function compute(ymd, lat, lon) {
    var p = ymd.split('-').map(Number);
    var midnightUTC = Date.UTC(p[0], p[1] - 1, p[2]);
    var jd0 = midnightUTC / 86400000 + 2440587.5;
    // Refine noon once using the sun's position at (approximate) noon.
    var noonMin = 720 - 4 * lon - solar(jd0 + 0.5 - lon / 360).eqTime;
    var s = solar(jd0 + noonMin / 1440);
    noonMin = 720 - 4 * lon - s.eqTime;
    var cosH = Math.cos(90.833 * rad) / (Math.cos(lat * rad) * Math.cos(s.decl * rad)) -
               Math.tan(lat * rad) * Math.tan(s.decl * rad);
    var H = Math.acos(Math.max(-1, Math.min(1, cosH))) * deg;
    function at(min) { return new Date(midnightUTC + Math.round(min) * 60000); }
    return {
      sunrise: at(noonMin - 4 * H),
      noon: at(noonMin),
      sunset: at(noonMin + 4 * H),
      altitude: Math.round(90 - Math.abs(lat - s.decl))
    };
  }

  var fmtCache = {};
  function format(date, tz) {
    var f = fmtCache[tz] || (fmtCache[tz] = new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' }));
    return f.format(date);
  }
  function todayIn(tz, now) {
    var parts = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now || new Date());
    var get = function (t) { return parts.filter(function (x) { return x.type === t; })[0].value; };
    return get('year') + '-' + get('month') + '-' + get('day');
  }
  function addDays(ymd, n) {
    var p = ymd.split('-').map(Number), d = new Date(Date.UTC(p[0], p[1] - 1, p[2] + n));
    return d.toISOString().slice(0, 10);
  }

  window.SunTimes = { compute: compute, format: format, todayIn: todayIn, addDays: addDays };
})();

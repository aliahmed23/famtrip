/* Snowfall over the header. Decorative only: ignores taps, pauses when scrolled
   out of view, and stays off for visitors who prefer reduced motion. */
(function () {
  var canvas = document.getElementById('snow'), header = document.querySelector('header');
  var ctx = canvas && canvas.getContext && canvas.getContext('2d');
  if (!ctx || !header) return;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var flakes = [], w = 0, h = 0, frame = 0, last = 0, visible = true;

  // Pre-drawn soft flakes: frosty blue over the cream page, white over the picture.
  function sprite(rgb) {
    var c = document.createElement('canvas');
    c.width = c.height = 32;
    var s = c.getContext('2d'), g = s.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, 'rgba(' + rgb + ',1)');
    g.addColorStop(0.5, 'rgba(' + rgb + ',.9)');
    g.addColorStop(1, 'rgba(' + rgb + ',0)');
    s.fillStyle = g;
    s.fillRect(0, 0, 32, 32);
    return c;
  }
  var blue = sprite('158,190,201'), white = sprite('255,255,255');
  var scene = header.querySelector('.scene'), pic = { l: 0, r: 0, t: 0, b: 0 };

  function flake() {
    var depth = Math.random(); // 0 = far (small, slow, faint), 1 = near
    return {
      x: Math.random() * w, y: Math.random() * h,
      r: 2 + depth * 3.5, speed: 22 + depth * 38, alpha: 0.5 + depth * 0.45,
      sway: 6 + Math.random() * 14, phase: Math.random() * 6.28, rate: 0.4 + Math.random() * 0.7
    };
  }

  function resize() {
    var nw = document.documentElement.clientWidth, nh = header.offsetHeight;
    if (scene) {
      var p = scene.getBoundingClientRect(), top = header.getBoundingClientRect().top;
      pic = { l: p.left, r: p.right, t: p.top - top, b: p.bottom - top };
    }
    if (nw === w && nh === h) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    flakes.forEach(function (f) { f.x *= nw / w; });
    w = nw; h = nh;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var count = Math.min(150, Math.round(w * h / 6500));
    while (flakes.length < count) flakes.push(flake());
    flakes.length = count;
  }

  function draw(now) {
    var dt = Math.min((now - last) / 1000, 0.05); // no jump after a pause
    last = now;
    ctx.clearRect(0, 0, w, h);
    flakes.forEach(function (f) {
      f.y += f.speed * dt;
      f.phase += f.rate * dt;
      if (f.y > h + f.r) { f.y = -f.r; f.x = Math.random() * w; }
      ctx.globalAlpha = f.alpha;
      var x = f.x + Math.sin(f.phase) * f.sway;
      var overPic = x > pic.l && x < pic.r && f.y > pic.t && f.y < pic.b;
      ctx.drawImage(overPic ? white : blue, x - f.r, f.y - f.r, f.r * 2, f.r * 2);
    });
    frame = requestAnimationFrame(draw);
  }

  function update() {
    cancelAnimationFrame(frame);
    if (visible && !reduced.matches) { last = performance.now(); frame = requestAnimationFrame(draw); }
    else ctx.clearRect(0, 0, w, h);
  }

  resize();
  window.addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(header); // image load, countdown ending
  if (window.IntersectionObserver) new IntersectionObserver(function (entries) {
    visible = entries[entries.length - 1].isIntersecting; update();
  }).observe(header);
  if (reduced.addEventListener) reduced.addEventListener('change', update);
  update();
})();

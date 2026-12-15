/* ADMINCLIENT — Weihnachts Schneefall-Effekt */
(function () {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (document.getElementById("snow-canvas")) return;

  var canvas = document.createElement("canvas");
  canvas.id = "snow-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  var ctx = canvas.getContext ? canvas.getContext("2d") : null;
  if (!ctx) return;

  var flakes = [];
  var COUNT = Math.min(90, Math.max(40, Math.floor(window.innerWidth / 16)));
  var W = 0;
  var H = 0;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function spawn() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: 1 + Math.random() * 2.6,
      speed: 0.4 + Math.random() * 1.2,
      drift: Math.random() * 0.6 - 0.3,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.35 + Math.random() * 0.5
    };
  }

  resize();
  for (var i = 0; i < COUNT; i++) flakes.push(spawn());

  window.addEventListener("resize", resize);

  var frame = 0;
  function tick() {
    frame++;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.speed;
      f.x += f.drift + Math.sin((frame / 60) + f.phase) * 0.3;
      if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
      if (f.x > W + 4) f.x = -4;
      if (f.x < -4) f.x = W + 4;
      ctx.globalAlpha = f.opacity;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

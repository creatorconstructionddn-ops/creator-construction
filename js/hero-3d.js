/**
 * Hero — animated construction blueprint / isometric wireframe (canvas)
 */
(function () {
  "use strict";

  const canvas = document.getElementById("heroBuildCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let t = 0;
  let rafId = 0;

  const GOLD = "rgba(212, 168, 83, ";
  const BLUE = "rgba(100, 180, 255, ";

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width;
    h = rect.height;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function iso(x, y, z) {
    const scale = Math.min(w, h) * 0.001;
    const cx = w * 0.58;
    const cy = h * 0.58;
    return {
      x: cx + (x - z) * scale * 48,
      y: cy + (x + z) * scale * 24 - y * scale * 40,
    };
  }

  function drawGrid() {
    const cols = 14;
    const rows = 10;
    ctx.lineWidth = 1;

    for (let i = 0; i <= cols; i++) {
      const a = iso(i * 2 - cols, 0, 0);
      const b = iso(i * 2 - cols, 0, rows * 2);
      ctx.strokeStyle = GOLD + "0.22)";
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    for (let j = 0; j <= rows; j++) {
      const a = iso(0, 0, j * 2);
      const b = iso(cols * 2, 0, j * 2);
      ctx.strokeStyle = BLUE + "0.18)";
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
  }

  function drawBuilding(bx, bz, bw, bd, bh, phase) {
    const pulse = 0.85 + Math.sin(t * 1.2 + phase) * 0.08;
    const hAnim = bh * pulse;
    const corners = [
      iso(bx, 0, bz),
      iso(bx + bw, 0, bz),
      iso(bx + bw, 0, bz + bd),
      iso(bx, 0, bz + bd),
    ];
    const tops = corners.map((c) => ({ x: c.x, y: c.y - hAnim * 28 }));

    ctx.strokeStyle = GOLD + "0.55)";
    ctx.fillStyle = GOLD + "0.06)";

    ctx.beginPath();
    ctx.moveTo(corners[0].x, corners[0].y);
    corners.forEach((c, i) => {
      if (i > 0) ctx.lineTo(c.x, c.y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      ctx.beginPath();
      ctx.moveTo(corners[i].x, corners[i].y);
      ctx.lineTo(tops[i].x, tops[i].y);
      ctx.lineTo(tops[j].x, tops[j].y);
      ctx.lineTo(corners[j].x, corners[j].y);
      ctx.closePath();
      ctx.fillStyle = GOLD + (0.04 + i * 0.02) + ")";
      ctx.fill();
      ctx.stroke();
    }

    ctx.beginPath();
    tops.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.fillStyle = GOLD + "0.14)";
    ctx.fill();
    ctx.stroke();

    const floors = Math.floor(hAnim / 2);
    for (let f = 1; f < floors; f++) {
      const yOff = f * 28 * (hAnim / bh);
      ctx.strokeStyle = GOLD + "0.2)";
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        const p1 = {
          x: corners[i].x + (tops[i].x - corners[i].x) * (yOff / (hAnim * 28)),
          y: corners[i].y + (tops[i].y - corners[i].y) * (yOff / (hAnim * 28)),
        };
        const p2 = {
          x: corners[j].x + (tops[j].x - corners[j].x) * (yOff / (hAnim * 28)),
          y: corners[j].y + (tops[j].y - corners[j].y) * (yOff / (hAnim * 28)),
        };
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
      }
      ctx.stroke();
    }
  }

  function drawCrane() {
    const base = iso(2, 0, 3);
    const mastTop = { x: base.x, y: base.y - h * 0.22 };
    const swing = Math.sin(t * 0.7) * 0.35;
    const armLen = w * 0.18;
    const armEnd = {
      x: mastTop.x + Math.cos(swing) * armLen,
      y: mastTop.y + Math.sin(swing) * armLen * 0.15,
    };
    const hookY = armEnd.y + 40 + Math.sin(t * 1.5) * 12;

    ctx.strokeStyle = GOLD + "0.7)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(base.x, base.y);
    ctx.lineTo(mastTop.x, mastTop.y);
    ctx.stroke();

    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(mastTop.x, mastTop.y);
    ctx.lineTo(armEnd.x, armEnd.y);
    ctx.stroke();

    ctx.lineWidth = 1;
    ctx.strokeStyle = BLUE + "0.5)";
    ctx.beginPath();
    ctx.moveTo(armEnd.x, armEnd.y);
    ctx.lineTo(armEnd.x, hookY);
    ctx.stroke();

    ctx.fillStyle = GOLD + "0.9)";
    ctx.beginPath();
    ctx.arc(armEnd.x, hookY, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  function draw() {
    if (document.hidden) {
      rafId = requestAnimationFrame(draw);
      return;
    }

    t += 0.016;
    ctx.clearRect(0, 0, w, h);

    drawGrid();
    drawBuilding(3, 1, 3.5, 3.5, 7, 0);
    drawBuilding(8, 3, 3, 3, 5.5, 1.2);
    drawBuilding(12, 0, 2.5, 3, 6, 2.4);
    drawBuilding(15, 5, 2, 2, 4, 3.6);
    drawCrane();

    for (let i = 0; i < 8; i++) {
      const px = 5 + i * 1.8;
      const pz = 8 + (i % 3) * 1.2;
      const p = iso(px, 0, pz);
      ctx.fillStyle = GOLD + (0.15 + Math.sin(t * 2 + i) * 0.1) + ")";
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2 + Math.sin(t + i), 0, Math.PI * 2);
      ctx.fill();
    }

    const scanY = (Math.sin(t * 0.5) * 0.5 + 0.5) * h;
    const grad = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
    grad.addColorStop(0, "transparent");
    grad.addColorStop(0.5, BLUE + "0.08)");
    grad.addColorStop(1, "transparent");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    rafId = requestAnimationFrame(draw);
  }

  function start() {
    resize();
    cancelAnimationFrame(rafId);
    draw();
  }

  window.addEventListener("resize", resize, { passive: true });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    resize();
    t = 0;
    drawGrid();
    drawBuilding(4, 2, 3, 3, 6, 0);
    drawBuilding(9, 4, 2.5, 2.5, 4.5, 1.2);
    drawCrane();
    return;
  }

  start();
})();

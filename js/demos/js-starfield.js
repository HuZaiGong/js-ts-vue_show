/* JS Demo: Starfield Connect — spatial grid for O(n) neighbor detection */
;(() => {
  const { register, rand, TAU } = DemoEngine;
  const stars = [];
  let cw, ch;
  const N = 80, CELL = 130;
  let grid = new Map();

  class Star {
    constructor(w, h) {
      this.x = rand(0, w); this.y = rand(0, h);
      this.vx = rand(-30, 30); this.vy = rand(-30, 30);
      this.r = rand(1.5, 3);
    }
    update(dt, w, h) {
      this.x += this.vx * dt; this.y += this.vy * dt;
      if (this.x < 0) this.x = w; if (this.x > w) this.x = 0;
      if (this.y < 0) this.y = h; if (this.y > h) this.y = 0;
    }
  }

  function buildGrid() {
    grid.clear();
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i], cx = (s.x / CELL) | 0, cy = (s.y / CELL) | 0;
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          const key = (cx + dx) * 10000 + (cy + dy);
          let cell = grid.get(key);
          if (!cell) { cell = []; grid.set(key, cell); }
          cell.push(i);
        }
      }
    }
  }

  register('starfield', {
    title: 'JavaScript — 星空连线',
    desc: '漂浮的星星在靠近时自动连线，距离越近线越亮',
    code: '<span class="c-js">const</span> dist = Math.hypot(a.x - b.x, a.y - b.y)',
    init(c, w, h) { cw = w; ch = h; stars.length = 0; for (let i = 0; i < N; i++) stars.push(new Star(w, h)); },
    update(dt, c) {
      for (const s of stars) s.update(dt, cw, ch);
      buildGrid();
      const drawn = new Set();
      for (let i = 0; i < stars.length; i++) {
        const cx = (stars[i].x / CELL) | 0, cy = (stars[i].y / CELL) | 0;
        const neighbors = grid.get(cx * 10000 + cy) || [];
        for (let n = 0; n < neighbors.length; n++) {
          const j = neighbors[n];
          if (j <= i) continue;
          const key = i * 1000 + j;
          if (drawn.has(key)) continue;
          drawn.add(key);
          const dx = stars[i].x - stars[j].x, dy = stars[i].y - stars[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            c.globalAlpha = (1 - d / 120) * .5; c.strokeStyle = '#74b9ff'; c.lineWidth = 1;
            c.beginPath(); c.moveTo(stars[i].x, stars[i].y); c.lineTo(stars[j].x, stars[j].y); c.stroke();
          }
        }
      }
      c.globalAlpha = .9; c.fillStyle = '#fff';
      for (const s of stars) { c.beginPath(); c.arc(s.x, s.y, s.r, 0, TAU); c.fill(); }
      c.globalAlpha = 1;
    }
  });
})();

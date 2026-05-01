/* JS Demo: Bouncing Balls — physics-based gravity & collision */
;(() => {
  const { register, rand, pick, TAU } = DemoEngine;
  const balls = [];
  let cw, ch;
  const COLORS = ['#f0db4f','#ff6b6b','#4ecdc4','#a29bfe','#fd79a8','#74b9ff'];

  class Ball {
    constructor(w, h) {
      this.x = rand(20, w - 20); this.y = rand(20, h / 2);
      this.vx = rand(-200, 200); this.vy = rand(-100, 100);
      this.r = rand(10, 25); this.c = pick(COLORS);
    }
    update(dt, w, h) {
      this.vy += 500 * dt;
      this.x += this.vx * dt; this.y += this.vy * dt;
      if (this.x < this.r) { this.x = this.r; this.vx *= -.85; }
      if (this.x > w - this.r) { this.x = w - this.r; this.vx *= -.85; }
      if (this.y < this.r) { this.y = this.r; this.vy *= -.85; }
      if (this.y > h - this.r) { this.y = h - this.r; this.vy *= -.85; }
    }
  }

  register('bouncing', {
    title: 'JavaScript — 弹性小球',
    desc: '物理引擎模拟重力与碰撞，小球自由弹跳',
    code: '<span class="c-js">if</span> (ball.y &gt; h - r) ball.vy *= <span class="c-js">-0.85</span>',
    init(c, w, h) { cw = w; ch = h; balls.length = 0; for (let i = 0; i < 12; i++) balls.push(new Ball(w, h)); },
    update(dt, c) {
      for (const b of balls) b.update(dt, cw, ch);
      c.shadowColor = 'rgba(0,0,0,.3)'; c.shadowBlur = 15; c.globalAlpha = .5;
      for (const b of balls) { c.fillStyle = b.c; c.beginPath(); c.arc(b.x, b.y, b.r, 0, TAU); c.fill(); }
      c.shadowBlur = 0; c.globalAlpha = 1;
    }
  });
})();

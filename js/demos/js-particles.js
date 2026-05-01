/* JS Demo: Particle Burst — click to create particles */
;(() => {
  const { register, rand, pick, TAU, swapRemove, demoArea } = DemoEngine;
  const parts = [], ripples = [];
  const COLORS = ['#f0db4f','#ff6b6b','#4ecdc4','#ffe66d','#a29bfe','#fd79a8','#00cec9','#74b9ff'];

  class P {
    constructor(x, y) {
      const a = rand(0, TAU), s = rand(80, 280);
      this.x = x; this.y = y;
      this.vx = Math.cos(a) * s; this.vy = Math.sin(a) * s;
      this.life = 1; this.decay = rand(1.2, 2.5);
      this.sz = rand(2, 6); this.c = pick(COLORS);
    }
    update(dt) {
      this.x += this.vx * dt; this.y += this.vy * dt;
      this.vx *= .96; this.vy *= .96; this.vy += 60 * dt;
      this.life -= this.decay * dt;
    }
  }

  register('particles', {
    title: 'JavaScript — 粒子爆炸',
    desc: '点击画布触发粒子效果，体验 JS 事件驱动与动态渲染',
    code: '<span class="c-js">const</span> burst = particles.<span class="c-js">map</span>(p =&gt; p.update(dt))',
    init(c, w, h) {
      parts.length = 0; ripples.length = 0;
      const handler = e => {
        const r = demoArea.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        ripples.push({ x, y, r: 0, life: 1, mr: rand(50, 80) });
        for (let i = 0; i < 28 && parts.length < 300; i++) parts.push(new P(x, y));
      };
      demoArea.addEventListener('click', handler);
      return () => demoArea.removeEventListener('click', handler);
    },
    update(dt, c) {
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]; p.update(dt);
        if (p.life <= 0) { swapRemove(parts, i); continue; }
        c.globalAlpha = p.life; c.fillStyle = p.c;
        c.beginPath(); c.arc(p.x, p.y, p.sz * p.life, 0, TAU); c.fill();
      }
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += rp.mr * 3 * dt; rp.life -= 2.5 * dt;
        if (rp.life <= 0) { swapRemove(ripples, i); continue; }
        c.globalAlpha = rp.life * .4; c.strokeStyle = '#f0db4f'; c.lineWidth = 1.5;
        c.beginPath(); c.arc(rp.x, rp.y, rp.r, 0, TAU); c.stroke();
      }
      c.globalAlpha = 1;
    }
  });
})();

/* Vue Demo: Reactive Signals — dependency tracking & signal propagation */
;(() => {
  const { register, rand, lerp, TAU } = DemoEngine;
  let signals = [], connections = [], pulse = 0;
  const FONT_SM = '500 10px "SF Mono",monospace';
  const FONT_LG = '700 12px "SF Mono",monospace';

  class Signal {
    constructor(x, y, label) {
      this.x = x; this.y = y; this.label = label;
      this.val = rand(0, 1); this.target = this.val;
      this.radius = 28; this.phase = rand(0, TAU);
    }
    update(dt) {
      if (Math.random() < .02) this.target = rand(0, 1);
      this.val = lerp(this.val, this.target, dt * 4);
      this.phase += dt * 2;
    }
    draw(c) {
      const pr = this.radius + Math.sin(this.phase) * 3, v = this.val;
      c.globalAlpha = .08 + v * .15; c.fillStyle = '#42b883';
      c.beginPath(); c.arc(this.x, this.y, pr + 10, 0, TAU); c.fill();
      c.globalAlpha = .15 + v * .25;
      c.beginPath(); c.arc(this.x, this.y, pr, 0, TAU); c.fill();
      c.globalAlpha = .3 + v * .4; c.strokeStyle = '#42b883'; c.lineWidth = 1.5;
      c.beginPath(); c.arc(this.x, this.y, pr, 0, TAU); c.stroke();
      c.globalAlpha = .8; c.lineWidth = 3;
      c.beginPath(); c.arc(this.x, this.y, pr - 4, -Math.PI / 2, -Math.PI / 2 + TAU * v); c.stroke();
      c.fillStyle = '#42b883'; c.textAlign = 'center';
      c.globalAlpha = .7; c.font = FONT_SM;
      c.fillText(this.label, this.x, this.y - 4);
      c.font = FONT_LG;
      c.fillText((v * 100 | 0) + '%', this.x, this.y + 12);
      c.textAlign = 'start';
    }
  }

  register('reactive', {
    title: 'Vue — 响应式信号传播',
    desc: '源信号变化时自动触发依赖更新，展示 Vue 响应式核心机制',
    code: '<span class="c-vue">watchEffect</span>(() =&gt; { dep.<span class="c-vue">value</span> = source.val * 2 })',
    init(c, w, h) {
      signals = []; connections = []; pulse = 0;
      const labels = ['ref(A)', 'ref(B)', 'computed', 'watch', 'effect', 'ref(C)', 'getter'];
      for (let i = 0; i < 7; i++) {
        const angle = TAU * i / 7 - Math.PI / 2;
        signals.push(new Signal(w / 2 + Math.cos(angle) * w * .3, h / 2 + Math.sin(angle) * h * .35 + 10, labels[i]));
      }
      connections = [[0, 2], [1, 2], [2, 3], [2, 4], [3, 5], [4, 6], [0, 4], [1, 6]];
    },
    update(dt, c) {
      c.strokeStyle = '#42b883'; c.lineWidth = 1; c.setLineDash([4, 4]);
      for (let i = 0; i < connections.length; i++) {
        const [a, b] = connections[i], sa = signals[a], sb = signals[b];
        const flow = sa.val * .5 + sb.val * .5;
        c.globalAlpha = .1 + flow * .15;
        c.beginPath(); c.moveTo(sa.x, sa.y); c.lineTo(sb.x, sb.y); c.stroke();
        const t = (pulse * .3 + a * .3 + b * .2) % 1;
        c.globalAlpha = .5 * flow; c.fillStyle = '#42b883';
        c.beginPath(); c.arc(lerp(sa.x, sb.x, t), lerp(sa.y, sb.y, t), 2.5, 0, TAU); c.fill();
      }
      c.setLineDash([]);
      pulse += dt;
      for (let i = 0; i < signals.length; i++) signals[i].draw(c);
      c.globalAlpha = 1;
    }
  });
})();

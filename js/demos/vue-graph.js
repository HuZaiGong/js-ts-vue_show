/* Vue Demo: Component Dependency Graph — hover nodes to see data flow */
;(() => {
  const { register, rand, lerp, TAU, demoArea } = DemoEngine;
  const NODES = [
    { id: 'app', l: '<App />', nx: .12, ny: .12 }, { id: 'store', l: 'Pinia Store', nx: .12, ny: .5 },
    { id: 'header', l: '<Header />', nx: .42, ny: .18 }, { id: 'sidebar', l: '<Sidebar />', nx: .42, ny: .52 },
    { id: 'content', l: '<Content />', nx: .72, ny: .25 }, { id: 'modal', l: '<Modal />', nx: .72, ny: .65 },
    { id: 'composable', l: 'useData()', nx: .12, ny: .82 },
  ];
  const EDGES = [['app','header'],['app','sidebar'],['app','content'],['store','app'],['store','content'],['store','modal'],['sidebar','content'],['composable','store'],['content','modal']];
  let pos = [], posMap = new Map(), dots = [], edgePairs = [], hoverId = null;
  const FONT = '500 11px "SF Mono",monospace';

  class Dot {
    constructor(fx, fy, tx, ty) {
      this.fx = fx; this.fy = fy; this.tx = tx; this.ty = ty;
      this.t = 0; this.spd = rand(.3, .7); this.delay = rand(0, 2); this.el = -this.delay;
    }
    update(dt) { this.el += dt; if (this.el < 0) return; this.t += this.spd * dt; if (this.t > 1) this.t -= 1; }
    draw(c) {
      if (this.el < 0) return;
      const x = lerp(this.fx, this.tx, this.t), y = lerp(this.fy, this.ty, this.t);
      const a = this.t < .1 ? this.t / .1 : this.t > .85 ? (1 - this.t) / .15 : 1;
      c.globalAlpha = a * .7; c.fillStyle = '#42b883'; c.shadowColor = '#42b883'; c.shadowBlur = 8;
      c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.shadowBlur = 0;
    }
  }

  register('graph', {
    title: 'Vue — 响应式组件图',
    desc: '悬停节点查看数据流向，体验响应式依赖追踪',
    code: '<span class="c-vue">&lt;script setup&gt;</span> <span class="c-ts">const</span> store = <span class="c-vue">useStore</span>()',
    init(c, w, h) {
      pos = []; posMap.clear(); dots = []; edgePairs = []; hoverId = null;
      const px = 50, py = 30, aw = w - px * 2, ah = h - py * 2;
      for (const n of NODES) {
        const p = { ...n, x: px + n.nx * aw, y: py + n.ny * ah };
        pos.push(p); posMap.set(n.id, p);
      }
      for (const [a, b] of EDGES) {
        const fa = posMap.get(a), ta = posMap.get(b);
        if (fa && ta) { edgePairs.push({ fa, ta }); dots.push(new Dot(fa.x, fa.y, ta.x, ta.y)); }
      }
      const moveHandler = e => {
        const r = demoArea.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
        hoverId = null;
        for (const n of pos) { if (Math.abs(mx - n.x) < 44 && Math.abs(my - n.y) < 16) { hoverId = n.id; break; } }
      };
      const leaveHandler = () => { hoverId = null; };
      demoArea.addEventListener('mousemove', moveHandler);
      demoArea.addEventListener('mouseleave', leaveHandler);
      return () => { demoArea.removeEventListener('mousemove', moveHandler); demoArea.removeEventListener('mouseleave', leaveHandler); };
    },
    update(dt, c) {
      c.strokeStyle = '#42b883';
      c.setLineDash([5, 4]);
      for (const { fa, ta } of edgePairs) {
        if (hoverId === fa.id || hoverId === ta.id) continue;
        c.globalAlpha = .1; c.lineWidth = 1;
        c.beginPath(); c.moveTo(fa.x, fa.y); c.lineTo(ta.x, ta.y); c.stroke();
      }
      c.setLineDash([]);
      for (const { fa, ta } of edgePairs) {
        if (!(hoverId === fa.id || hoverId === ta.id)) continue;
        c.globalAlpha = .35; c.lineWidth = 2;
        c.beginPath(); c.moveTo(fa.x, fa.y); c.lineTo(ta.x, ta.y); c.stroke();
      }
      c.font = FONT; c.textBaseline = 'middle';
      for (const n of pos) {
        const isH = hoverId === n.id;
        let isC = false;
        if (hoverId) {
          for (const { fa, ta } of edgePairs) {
            if ((fa.id === hoverId && ta.id === n.id) || (ta.id === hoverId && fa.id === n.id)) { isC = true; break; }
          }
        }
        c.globalAlpha = !hoverId ? 1 : (isH || isC) ? 1 : .25;
        if (isH) { c.shadowColor = '#42b883'; c.shadowBlur = 20; }
        c.fillStyle = isH ? 'rgba(66,184,131,.15)' : 'rgba(66,184,131,.06)';
        c.strokeStyle = isH ? 'rgba(66,184,131,.5)' : 'rgba(66,184,131,.18)';
        c.lineWidth = 1;
        const bw = 88, bh = 28, bx = n.x - bw / 2, by = n.y - bh / 2, r = 8;
        c.beginPath(); c.moveTo(bx + r, by); c.lineTo(bx + bw - r, by); c.quadraticCurveTo(bx + bw, by, bx + bw, by + r); c.lineTo(bx + bw, by + bh - r); c.quadraticCurveTo(bx + bw, by + bh, bx + bw - r, by + bh); c.lineTo(bx + r, by + bh); c.quadraticCurveTo(bx, by + bh, bx, by + bh - r); c.lineTo(bx, by + r); c.quadraticCurveTo(bx, by, bx + r, by); c.closePath(); c.fill(); c.stroke(); c.shadowBlur = 0;
        c.globalAlpha = !hoverId ? .8 : (isH || isC) ? .9 : .2;
        c.fillStyle = '#42b883'; c.textAlign = 'center';
        c.fillText(n.l, n.x, n.y);
      }
      c.textAlign = 'start';
      for (const d of dots) { d.update(dt); d.draw(c); }
      c.globalAlpha = 1;
    }
  });
})();

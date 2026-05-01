/* JS Demo: Sine Waves — multi-layer sine wave overlay */
;(() => {
  const { register } = DemoEngine;
  let t = 0;
  const WAVES = Object.freeze([
    Object.freeze({ f: .015, a: 40, s: 2,    color: '#f0db4f', al: .5 }),
    Object.freeze({ f: .02,  a: 30, s: -1.5, color: '#4ecdc4', al: .4 }),
    Object.freeze({ f: .025, a: 25, s: 3,    color: '#a29bfe', al: .35 }),
    Object.freeze({ f: .01,  a: 50, s: 1,    color: '#ff6b6b', al: .3 }),
  ]);

  register('wave', {
    title: 'JavaScript — 正弦波纹',
    desc: '多层正弦波叠加产生流动的波纹效果',
    code: '<span class="c-js">const</span> y = Math.sin(x * freq + <span class="c-js">time</span>) * amp',
    init() { t = 0; },
    update(dt, c, w, h) {
      t += dt;
      const halfH = h * .5, step = 4;
      for (const wv of WAVES) {
        c.globalAlpha = wv.al; c.strokeStyle = wv.color; c.lineWidth = 2;
        c.beginPath();
        for (let x = 0; x <= w; x += step) {
          const y = halfH + Math.sin(x * wv.f + t * wv.s) * wv.a
                    + Math.sin(x * wv.f * 2 + t * wv.s * .7) * wv.a * .3;
          x === 0 ? c.moveTo(x, y) : c.lineTo(x, y);
        }
        c.stroke();
      }
      c.globalAlpha = 1;
    }
  });
})();

/* JS Demo: Fractal Tree — recursive branching tree with wind */
;(() => {
  const { register, rand, TAU, hsl } = DemoEngine;
  let t = 0, wind = 0;

  function branch(c, x, y, len, angle, depth, maxD) {
    if (depth > maxD || len < 3) return;
    const sway = Math.sin(t * 1.5 + depth * .4) * wind * (depth * .3);
    const endX = x + Math.cos(angle + sway) * len;
    const endY = y + Math.sin(angle + sway) * len;
    const progress = depth / maxD;
    const hue = 120 + progress * 60; // green → yellow-green
    const alpha = .3 + (1 - progress) * .5;
    const width = Math.max(1, (maxD - depth) * 1.2);

    c.globalAlpha = alpha;
    c.strokeStyle = hsl(hue, 60, 40 + progress * 30);
    c.lineWidth = width;
    c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y); c.lineTo(endX, endY); c.stroke();

    const nextLen = len * (.65 + Math.sin(t * .5 + depth) * .08);
    const spread = .45 + Math.sin(t * .3) * .12;
    branch(c, endX, endY, nextLen, angle - spread, depth + 1, maxD);
    branch(c, endX, endY, nextLen, angle + spread, depth + 1, maxD);
    if (depth < 3 && Math.random() > .7) {
      branch(c, endX, endY, nextLen * .7, angle + rand(-.5, .5), depth + 1, maxD);
    }
  }

  register('fractal', {
    title: 'JavaScript — 分形树',
    desc: '递归算法生成树形结构，随风摇曳展示分形之美',
    code: '<span class="c-js">function</span> branch(len, depth) { branch(len * .7, depth + <span class="c-js">1</span>) }',
    init() { t = 0; },
    update(dt, c, w, h) {
      t += dt;
      wind = Math.sin(t * .4) * .6 + Math.sin(t * .7) * .3;
      const trunkLen = Math.min(w, h) * .18;
      branch(c, w / 2, h * .88, trunkLen, -Math.PI / 2, 0, 10);
      c.globalAlpha = 1; c.lineCap = 'butt';
    }
  });
})();
